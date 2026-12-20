"use client";

import { useEffect, useRef } from "react";

/** Must match the duration of `.telegram-fab-bounce` in globals.css. */
const BOUNCE_PERIOD_MS = 2250;

/**
 * Locks a floating button's CSS bounce to one shared clock, so every
 * floating button (Telegram, Bezo) moves up and down together no matter
 * when it mounted or re-enabled its animation.
 */
export function useSyncedBounce<T extends HTMLElement>(active: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !active) return;
    el.style.animationDelay = `-${Math.round(performance.now() % BOUNCE_PERIOD_MS)}ms`;
  }, [active]);
  return ref;
}
