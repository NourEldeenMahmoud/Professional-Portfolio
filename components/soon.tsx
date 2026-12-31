"use client";

import { useEffect, useRef } from "react";

/**
 * The project that is not lit yet. The section is dark, and a round light
 * wanders over it (or follows the pointer) and shows what is being built.
 */
export function Soon({
  name,
  kind,
  soon,
  line,
}: {
  name: string;
  kind: string;
  soon: string;
  line: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    // With motion off the light stops wandering but still follows a hand.
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = false;
    let until = 0; // the pointer or finger leads until this time
    const aim = still ? { x: 0.5, y: 0.46 } : { x: 0.2, y: 0.45 };
    const at = { ...aim };
    const step = (now: number) => {
      const led = now < until;
      if (!led && !still) {
        aim.x = 0.5 + Math.sin(now / 1900) * 0.38;
        aim.y = 0.46 + Math.sin(now / 1300) * 0.12;
      }
      const pull = led ? 0.2 : 0.08;
      at.x += (aim.x - at.x) * pull;
      at.y += (aim.y - at.y) * pull;
      el.style.setProperty("--x", `${(at.x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(at.y * 100).toFixed(2)}%`);
      if (visible) frame = requestAnimationFrame(step);
    };
    const lead = ({
      clientX,
      clientY,
    }: {
      clientX: number;
      clientY: number;
    }) => {
      const box = el.getBoundingClientRect();
      aim.x = (clientX - box.left) / box.width;
      aim.y = (clientY - box.top) / box.height;
      until = performance.now() + 1600;
    };
    // Pointer events stop once a touch scrolls the page; touch events do not.
    const touch = (event: TouchEvent) => {
      const finger = event.touches[0];
      if (finger) lead(finger);
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(step);
    });
    seen.observe(el);
    el.addEventListener("pointermove", lead);
    el.addEventListener("touchstart", touch, { passive: true });
    el.addEventListener("touchmove", touch, { passive: true });
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", lead);
      el.removeEventListener("touchstart", touch);
      el.removeEventListener("touchmove", touch);
    };
  }, []);

  const face = (
    <div className="wrap">
      <p className="lead">{kind}</p>
      <h3 dir="ltr">{name}</h3>
      <div>
        <strong>{soon}</strong>
        <p className="lead">{line}</p>
      </div>
    </div>
  );
  return (
    <section className="soon" ref={ref}>
      <div className="dark">{face}</div>
      <div className="light" aria-hidden inert>
        {face}
      </div>
    </section>
  );
}
