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
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let visible = false;
    let until = 0; // the pointer leads until this time
    const aim = { x: 0.2, y: 0.45 };
    const at = { ...aim };
    const step = (now: number) => {
      if (now > until) {
        aim.x = 0.5 + Math.sin(now / 1900) * 0.38;
        aim.y = 0.46 + Math.sin(now / 1300) * 0.12;
      }
      at.x += (aim.x - at.x) * 0.08;
      at.y += (aim.y - at.y) * 0.08;
      el.style.setProperty("--x", `${(at.x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(at.y * 100).toFixed(2)}%`);
      if (visible) frame = requestAnimationFrame(step);
    };
    const lead = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      aim.x = (event.clientX - box.left) / box.width;
      aim.y = (event.clientY - box.top) / box.height;
      until = performance.now() + 1600;
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(step);
    });
    seen.observe(el);
    el.addEventListener("pointermove", lead);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", lead);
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
