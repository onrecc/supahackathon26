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
// Vercel's free plan allows 100 deployments a day, so deploy at most once per
// interval; changes made in between go out together at the next slot.
const MIN_INTERVAL_MS = +(process.env.MIN_INTERVAL_MIN || 15) * 60_000;
let lastDeployAt = 0;
let slotTimer = null;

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
  const wait = lastDeployAt + MIN_INTERVAL_MS - Date.now();
  if (wait > 0) {
    if (!slotTimer) {
      log(`next deploy slot in ${Math.ceil(wait / 60_000)} min`);
      slotTimer = setTimeout(() => { slotTimer = null; deploy(); }, wait);
    }
    return;
  }
  running = true;
  pending = false;
  // Local build first: broken work-in-progress never gets uploaded.
  const build = await run("pnpm", ["run", "build"]);
  if (build.code !== 0) {
    log(`✗ local build failed, not deploying\n${tail(build.out)}`);
  } else {
    log("build ok, deploying…");
    lastDeployAt = Date.now();
    const dep = await run("vercel", ["deploy", "--prod", "--yes"]);
    if (/api-deployments-free-per-day/.test(dep.out)) {
      log("✗ Vercel daily deploy limit reached, stopping the watcher");
      process.exit(2);
    }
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
