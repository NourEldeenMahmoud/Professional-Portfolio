"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Points of the CSS loop (see next-screen) where a change of screen begins. */
const SHOW = 0.43;
const HIDE = 0.91;

/**
 * The desktop apps. With a mouse they change screen on hover; on touch screens
 * they do it by themselves, and a finger makes it happen at once. Holding
 * keeps that screen, and does not open the project on release.
 */
export function Windows({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const off = new AbortController();
    const { signal } = off;
    const timers = new Set<number>();
    for (const el of ref.current!.querySelectorAll<HTMLElement>(".cabinet")) {
      const screen = el.querySelector(".app-screens img + img");
      let timer = 0;
      let pressed = 0;
      const loop = () => screen?.getAnimations()[0];

      el.addEventListener(
        "pointerdown",
        (event) => {
          pressed = event.timeStamp;
          const run = loop();
          if (event.pointerType === "mouse" || !run?.effect) return;
          const { delay = 0, duration } = run.effect.getComputedTiming();
          const length = Number(duration);
          const time = Number(run.currentTime) - delay;
          const at = (time / length) % 1;
          const start = time - at * length + delay;
          const shown = at > 0.5 && at < 0.9;
          run.currentTime = start + (shown ? HIDE : SHOW) * length;
          clearTimeout(timer);
          timers.delete(timer);
          // Stop once the other screen has arrived, until the finger lifts.
          timer = window.setTimeout(() => run.pause(), length * 0.085);
          timers.add(timer);
        },
        { signal },
      );
      const release = () => {
        clearTimeout(timer);
        loop()?.play();
      };
      el.addEventListener("pointerup", release, { signal });
      el.addEventListener("pointercancel", release, { signal });
      el.addEventListener(
        "contextmenu",
        (event) => {
          if ((event as PointerEvent).pointerType !== "mouse")
            event.preventDefault();
        },
        { signal },
      );
      el.addEventListener(
        "click",
        (event) => {
          const touch = (event as PointerEvent).pointerType === "touch";
          if (touch && event.timeStamp - pressed > 400) event.preventDefault();
        },
        { signal },
      );
    }
    return () => {
      off.abort();
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return (
    <div className="windows" ref={ref}>
      {children}
    </div>
  );
}
