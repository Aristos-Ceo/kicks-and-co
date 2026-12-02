'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { seedState, iso, type DemoState } from '@/lib/admin-demo';

const KEY = 'outform-admin-demo-v1';
type Ctx = { state: DemoState; update: (fn: (s: DemoState) => DemoState, activity?: string) => void; reset: () => void; toast: (message: string) => void; toastMessage: string };
const StoreContext = createContext<Ctx | null>(null);

export function useDemo() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider');
  return ctx;
}

/** Browser-local demonstration state (localStorage). Nothing here is sent to a server. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(() => seedState());
  const [toastMessage, setToast] = useState('');
  const loaded = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...seedState(), ...(JSON.parse(raw) as Partial<DemoState>) });
    } catch { /* corrupted or unavailable storage: keep seeded data */ }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
  }, [state]);

  const toast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(''), 2600);
  }, []);

  const update = useCallback((fn: (s: DemoState) => DemoState, activity?: string) => {
    setState((prev) => {
      const next = fn(prev);
      return activity ? { ...next, activity: [{ id: `a${Date.now()}`, text: activity, at: iso(0, new Date().getUTCHours()) }, ...next.activity].slice(0, 12) } : next;
    });
  }, []);

  const reset = useCallback(() => { setState(seedState()); try { localStorage.removeItem(KEY); } catch { /* ignore */ } toast('Demo data reset'); }, [toast]);

  return <StoreContext.Provider value={{ state, update, reset, toast, toastMessage }}>{children}</StoreContext.Provider>;
}
