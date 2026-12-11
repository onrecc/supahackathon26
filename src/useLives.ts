import { useEffect, useState } from 'react';
import { supabase, type LifeRow } from './supabase';

/** All lives, kept live via Supabase Realtime. */
export function useLives() {
  const [lives, setLives] = useState<Map<string, LifeRow>>(new Map());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const upsert = (row: LifeRow) =>
      setLives((prev) => {
        const cur = prev.get(row.id);
        // ignore stale echoes of our own optimistic updates
        if (cur && (cur.path.length > row.path.length || (cur.initials && !row.initials) || (cur.finished && !row.finished))) {
          return prev;
        }
        const next = new Map(prev);
        next.set(row.id, row);
        return next;
      });

    const channel = supabase
      .channel('lives-feed')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'lives' }, (payload) => {
        if (payload.eventType === 'DELETE') {
          const old = payload.old as Partial<LifeRow>;
          setLives((prev) => {
            const next = new Map(prev);
            if (old.id) next.delete(old.id);
            return next;
          });
        } else {
          upsert(payload.new as LifeRow);
        }
      })
      .subscribe();

    supabase
      .from('lives')
      .select('*')
      .order('created_at', { ascending: true })
      .limit(5000)
      .then(({ data }) => {
        if (cancelled || !data) return;
        setLives((prev) => {
          const next = new Map<string, LifeRow>();
          for (const r of data as LifeRow[]) next.set(r.id, r);
          // keep realtime rows that may be newer
          for (const [id, r] of prev) {
            const cur = next.get(id);
            if (!cur || cur.updated_at < r.updated_at) next.set(id, r);
          }
          return next;
        });
        setLoaded(true);
      });

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, []);

  /** Optimistic local update for the player's own row. */
  const patchLocal = (row: LifeRow) =>
    setLives((prev) => {
      const next = new Map(prev);
      next.set(row.id, row);
      return next;
    });

  return { lives, loaded, patchLocal };
}

export const LIVE_WINDOW_MS = 3 * 60 * 1000;
export const isLiving = (r: LifeRow, now = Date.now()) =>
  !r.finished && now - new Date(r.updated_at).getTime() < LIVE_WINDOW_MS;
