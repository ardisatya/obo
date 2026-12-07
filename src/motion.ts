import { useEffect, useState } from 'react';

export type SlideDirection = 'fade' | 'forward' | 'back';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useDelayedFlag(active: boolean, delayMs: number): boolean {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!active) {
      setShown(false);
      return;
    }
    const timer = setTimeout(() => setShown(true), delayMs);
    return () => clearTimeout(timer);
  }, [active, delayMs]);
  return shown;
}

export function useExitPulse(open: boolean, durationMs: number): boolean {
  const [exiting, setExiting] = useState(false);
  useEffect(() => {
    if (open) {
      setExiting(false);
      return;
    }
    setExiting(true);
    const timer = setTimeout(() => setExiting(false), durationMs);
    return () => clearTimeout(timer);
  }, [open, durationMs]);
  return exiting;
}
