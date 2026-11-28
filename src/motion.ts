import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

export type SlideDirection = 'forward' | 'back' | 'fade';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Schedules a delayed busy flag so fast local transitions avoid 1-frame loading flashes. */
export function scheduleDelayedFlag(active: boolean, delayMs: number, setShown: (value: boolean) => void): () => void {
  if (!active) {
    setShown(false);
    return () => {};
  }
  const timer = setTimeout(() => setShown(true), delayMs);
  return () => clearTimeout(timer);
}

/**
 * Delays showing a busy/loading flag until `active` persists past `delayMs`,
 * avoiding single-frame loading flashes on fast local IPC transitions while
 * resetting synchronously to `false` as soon as `active` clears.
 */
export function useDelayedFlag(active: boolean, delayMs = 140): boolean {
  const [shown, setShown] = useState(false);
  useEffect(() => scheduleDelayedFlag(active, delayMs, setShown), [active, delayMs]);
  return active && shown;
}

/**
 * Returns `true` briefly (`durationMs`) right after `open` transitions from `true` to `false`
 * so a `pointer-events: none; aria-hidden="true"` visual exit layer can glide/fade out
 * without delaying React unmount, focus restoration, or keyboard/pointer handling.
 */
export function useExitPulse(open: boolean, durationMs = 180): boolean {
  const [exiting, setExiting] = useState(false);
  const previous = useRef(open);
  useEffect(() => {
    const wasOpen = previous.current;
    previous.current = open;
    if (open) {
      setExiting(false);
      return;
    }
    if (!wasOpen || prefersReducedMotion()) return;
    setExiting(true);
    const timer = setTimeout(() => setExiting(false), durationMs);
    return () => clearTimeout(timer);
  }, [open, durationMs]);
  return !open && exiting;
}

type PillRect = { left: number; top: number; width: number; height: number };

const ACTIVE_SELECTOR = '.active, [aria-selected="true"], [aria-pressed="true"]';

function measureActive(container: HTMLElement): PillRect | null {
  const active = container.querySelector<HTMLElement>(ACTIVE_SELECTOR);
  if (!active || !active.offsetWidth || !active.offsetHeight) return null;
  return {
    left: active.offsetLeft,
    top: active.offsetTop,
    width: active.offsetWidth,
    height: active.offsetHeight,
  };
}

/**
 * Drives a transient gliding `.sliding-pill` behind segmented control buttons whenever
 * `activeKey` switches. At rest, `data-sliding` is cleared so the active button retains
 * its native semantic background color and stays pixel-aligned across resizes.
 */
export function useSlidingIndicator(
  containerRef: RefObject<HTMLElement | null>,
  pillRef: RefObject<HTMLSpanElement | null>,
  activeKey: string | number | null | undefined,
): void {
  const previousRect = useRef<PillRect | null>(null);
  const previousKey = useRef<string | number | null | undefined>(undefined);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const sync = () => {
      if (!container.dataset.sliding) {
        previousRect.current = measureActive(container);
      }
    };
    const observer = new ResizeObserver(sync);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const pill = pillRef.current;
    if (!container || !pill) return;

    const nextRect = measureActive(container);
    const fromRect = previousRect.current;
    const keyChanged = previousKey.current !== undefined && previousKey.current !== activeKey;
    previousKey.current = activeKey;
    previousRect.current = nextRect;

    clearTimeout(timerRef.current);

    if (
      !keyChanged ||
      !fromRect ||
      !nextRect ||
      prefersReducedMotion() ||
      (fromRect.left === nextRect.left && fromRect.top === nextRect.top && fromRect.width === nextRect.width)
    ) {
      delete container.dataset.sliding;
      pill.style.opacity = '0';
      return;
    }

    container.dataset.sliding = 'true';
    pill.style.transition = 'none';
    pill.style.opacity = '1';
    pill.style.transform = `translate3d(${fromRect.left}px, ${fromRect.top}px, 0)`;
    pill.style.width = `${fromRect.width}px`;
    pill.style.height = `${fromRect.height}px`;
    void pill.offsetWidth;

    pill.style.transition = '';
    pill.style.transform = `translate3d(${nextRect.left}px, ${nextRect.top}px, 0)`;
    pill.style.width = `${nextRect.width}px`;
    pill.style.height = `${nextRect.height}px`;

    timerRef.current = setTimeout(() => {
      delete container.dataset.sliding;
      pill.style.opacity = '0';
      previousRect.current = measureActive(container);
    }, 260);

    return () => clearTimeout(timerRef.current);
  }, [containerRef, pillRef, activeKey]);
}
