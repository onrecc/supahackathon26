#!/usr/bin/env node
// Watches the project and redeploys to production (fork.saarikko.dev) on every change.
// Usage: node scripts/autopublish.mjs
import { watch } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IGNORE = /^(node_modules|dist|\.vercel|\.git|supabase\/\.temp)(\/|$)|\.DS_Store$|~$|\.swp$/;
const DEBOUNCE_MS = 2500;

let timer = null;
let running = false;
let pending = false;
const log = (...a) => console.log(new Date().toLocaleTimeString(), ...a);

function run(cmd, args) {
  return new Promise((resolve) => {
    const p = spawn(cmd, args, { cwd: root, stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (out += d));
    p.on("close", (code) => resolve({ code, out }));
  });
}

const tail = (s, n = 12) => s.trim().split("\n").slice(-n).join("\n");

async function deploy() {
  if (running) { pending = true; return; }
  running = true;
  pending = false;
  // Local build first: broken work-in-progress never gets uploaded.
  const build = await run("pnpm", ["run", "build"]);
  if (build.code !== 0) {
    log(`✗ local build failed, not deploying\n${tail(build.out)}`);
  } else {
    log("build ok, deploying…");
    const dep = await run("vercel", ["deploy", "--prod", "--yes"]);
    if (dep.code === 0) log("✓ live at https://fork.saarikko.dev");
    else log(`✗ deploy failed (exit ${dep.code})\n${tail(dep.out)}`);
  }
  running = false;
  if (pending) deploy();
}

watch(root, { recursive: true }, (_event, file) => {
  if (!file || IGNORE.test(file.split(path.sep).join("/"))) return;
  clearTimeout(timer);
  timer = setTimeout(() => { log(`change: ${file}`); deploy(); }, DEBOUNCE_MS);
});

log(`watching ${root}`);
deploy();
