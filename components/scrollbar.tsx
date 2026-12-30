"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const INSET = 8;

/**
 * A scrollbar with no track, so it floats on whatever colour is behind it.
 * Only for mouse users with JavaScript; everyone else keeps the native one.
 */
export function Scrollbar() {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const thumb = ref.current!;
    const root = document.documentElement;
    let size = 0;
    let run = 0; // how far the page scrolls
    let room = 0; // how far the thumb moves
    let grab: { y: number; scroll: number } | null = null;

    const place = () => {
      const top = INSET + (run ? (scrollY / run) * room : 0);
      thumb.style.transform = `translateY(${top}px)`;
    };
    const measure = () => {
      const track = innerHeight - INSET * 2;
      run = root.scrollHeight - innerHeight;
      size = Math.max(56, (innerHeight / root.scrollHeight) * track);
      room = track - size;
      thumb.style.height = `${size}px`;
      thumb.hidden = run <= 0;
      place();
    };
    const down = (event: PointerEvent) => {
      thumb.setPointerCapture(event.pointerId);
      grab = { y: event.clientY, scroll: scrollY };
      event.preventDefault();
    };
    const move = (event: PointerEvent) => {
      if (grab)
        scrollTo({
          top: grab.scroll + ((event.clientY - grab.y) / room) * run,
          behavior: "instant",
        });
    };
    const up = () => (grab = null);

    root.classList.add("own-scrollbar");
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    addEventListener("resize", measure);
    addEventListener("scroll", place, { passive: true });
    thumb.addEventListener("pointerdown", down);
    thumb.addEventListener("pointermove", move);
    thumb.addEventListener("lostpointercapture", up);
    return () => {
      root.classList.remove("own-scrollbar");
      resize.disconnect();
      removeEventListener("resize", measure);
      removeEventListener("scroll", place);
      thumb.removeEventListener("pointerdown", down);
      thumb.removeEventListener("pointermove", move);
      thumb.removeEventListener("lostpointercapture", up);
    };
  }, [path]);

  return <div ref={ref} className="scrollbar" aria-hidden hidden />;
}
