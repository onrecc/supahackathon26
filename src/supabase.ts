import { createClient } from '@supabase/supabase-js';

// Publishable values: safe to ship in the client bundle.
const url = import.meta.env.VITE_SUPABASE_URL ?? 'https://wwktnznujvdyilqfwgoo.supabase.co';
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? 'sb_publishable__jVBhnVmgSUCNPF011LKCA_q8tYV04J';

export const supabase = createClient(url, key);

export interface LifeRow {
  id: string;
  user_id: string;
  path: number[];
  /** picks which written variant of each scene this life sees */
  seed: number;
  ending_id: string | null;
  initials: string | null;
  finished: boolean;
  created_at: string;
  updated_at: string;
}

export async function ensureSession() {
  const { data } = await supabase.auth.getSession();
  if (data.session) return data.session;
  const { data: anon, error } = await supabase.auth.signInAnonymously();
  if (error) throw error;
  return anon.session!;
}
