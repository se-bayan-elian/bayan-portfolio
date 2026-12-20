"use client";

import { m, useReducedMotion, type TargetAndTransition, type Transition } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const BEZO_AVATAR_SRC = "/images/bezo-avatar.png";
const BEZO_BLINK_SRC = "/images/bezo-avatar-blink.png";
const BEZO_LAUGH_SRC = "/images/bezo-avatar-laugh.png";

/** idle: breathes and blinks · thinking: tilts its head while a reply loads · talking: bobs as a reply lands · wave: greeting hop · laugh: happy eyes + giggle (chat opened) */
export type BezoMood = "idle" | "thinking" | "talking" | "wave" | "laugh";

const moodMotion: Record<BezoMood, { animate: TargetAndTransition; transition: Transition }> = {
  idle: {
    animate: { y: [0, -1.5, 0], rotate: [0, -1.5, 0] },
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
  },
  thinking: {
    animate: { rotate: [0, -9, -9, 6, 6, 0], y: [0, -1, -1, 0, 0, 0] },
    transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
  },
  talking: {
    animate: { y: [0, -2, 0, -1.5, 0], scaleY: [1, 0.96, 1, 0.97, 1], scaleX: [1, 1.03, 1, 1.02, 1] },
    transition: { duration: 0.55, repeat: Infinity, ease: "easeInOut" },
  },
  laugh: {
    animate: { y: [0, -3, 0, -3, 0, -2, 0], rotate: [0, -5, 5, -5, 5, -2, 0], scale: [1, 1.06, 1.02, 1.06, 1.02, 1.03, 1] },
    transition: { duration: 1.2, ease: "easeInOut" },
  },
  wave: {
    animate: { y: [0, -6, 0, -3, 0], rotate: [0, -8, 8, -4, 0] },
    transition: { duration: 1.1, ease: "easeOut" },
  },
};

type Props = {
  /** Rendered size in px. */
  size: number;
  mood?: BezoMood;
  /** Skip the idle sway (e.g. inside a button that already bounces); blink and reactions still play. */
  still?: boolean;
  className?: string;
};

/** Bezo's animated face: blinks at random intervals and reacts to the chat state. */
export function BezoAvatar({ size, mood = "idle", still = false, className }: Props) {
  const reduced = useReducedMotion();
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let timer: ReturnType<typeof setTimeout>;
    const blinkOnce = (then: () => void) => {
      setBlinking(true);
      timer = setTimeout(() => {
        setBlinking(false);
        then();
      }, 140);
    };
    const schedule = () => {
      timer = setTimeout(
        () => {
          // Occasionally a quick double blink, like a real person.
          const double = Math.random() < 0.25;
          blinkOnce(() => {
            if (double) timer = setTimeout(() => blinkOnce(schedule), 180);
            else schedule();
          });
        },
        2400 + Math.random() * 3600,
      );
    };
    schedule();
    return () => clearTimeout(timer);
  }, [reduced]);

  const motion = reduced || (still && mood === "idle") ? undefined : moodMotion[mood];

  return (
    <m.span
      key={mood}
      className={cn("relative inline-block shrink-0 rounded-full", className)}
      style={{ width: size, height: size, transformOrigin: "50% 90%" }}
      animate={motion?.animate}
      transition={motion?.transition}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static sprite, two frames */}
      <img src={BEZO_AVATAR_SRC} alt="" width={size} height={size} className="absolute inset-0 h-full w-full rounded-full" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={BEZO_BLINK_SRC}
        alt=""
        width={size}
        height={size}
        className={cn("absolute inset-0 h-full w-full rounded-full", blinking && mood !== "laugh" ? "opacity-100" : "opacity-0")}
        draggable={false}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={BEZO_LAUGH_SRC}
        alt=""
        width={size}
        height={size}
        className={cn("absolute inset-0 h-full w-full rounded-full", mood === "laugh" ? "opacity-100" : "opacity-0")}
        draggable={false}
      />
    </m.span>
  );
}
