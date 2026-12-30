"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (n: number, low: number, high: number) =>
  Math.min(high, Math.max(low, n));

/** Writes a custom property only when it changed, to spare style work. */
const written = new WeakMap<HTMLElement, Record<string, string>>();
const put = (el: HTMLElement, name: string, value: string) => {
  const seen = written.get(el) ?? {};
  if (seen[name] === value) return;
  seen[name] = value;
  written.set(el, seen);
  el.style.setProperty(name, value);
};

/**
 * One light for the whole page: the sun button in the corner. Everything
 * marked data-lit (pictures) or data-cast (big titles) throws its shadow away
 * from it, longer the closer it gets to the top.
 */
export function Sun() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = [
      ...document.querySelectorAll<HTMLElement>("[data-lit],[data-cast]"),
    ].map((el) => ({
      el,
      cast: el.querySelector("polygon"),
      depth: Number(el.dataset.lit || 0),
      // Small screens in a grid keep their shadows off each other.
      size: el.closest(".cabinet") ? 0.5 : 1,
      lift: 0,
      near: false,
      hover: false,
    }));
    const byElement = new Map(items.map((item) => [item.el, item]));
    // Each project settles back as the next one slides over it.
    const bands = still
      ? []
      : [...document.querySelectorAll<HTMLElement>(".stack > .band")];
    const stacked = matchMedia("(min-width: 1000px) and (min-height: 700px)");
    const sun = document.querySelector<HTMLElement>("[data-sun]");
    const hero = document.querySelector(".hero");
    let frame = 0;

    const paint = () => {
      frame = 0;
      const vw = root.clientWidth;
      const vh = innerHeight;
      let busy = false;
      const corner = sun?.getBoundingClientRect();
      const x = corner ? corner.left + corner.width / 2 : 0;
      sun?.classList.toggle("up", !hero || scrollY > vh * 0.6);
      const tops = bands.map((band) => band.getBoundingClientRect().top);
      bands.forEach((band, i) => {
        const next = tops[i + 1];
        const covered =
          stacked.matches && next !== undefined
            ? clamp(1 - next / vh, 0, 1)
            : 0;
        const entering = clamp(tops[i]! / (vh * 0.85), 0, 1);
        put(band, "--covered", covered.toFixed(3));
        put(band, "--entering", (entering ** 2).toFixed(3));
      });

      for (const item of items) {
        const want = item.hover ? 1 : 0;
        item.lift += (want - item.lift) * 0.16;
        if (Math.abs(want - item.lift) > 0.005) busy = true;
        else item.lift = want;
        if (!item.near) continue;
        const { el, cast, depth, lift, size } = item;
        const box = el.getBoundingClientRect();
        const middle = box.top + box.height / 2;
        const risen = still ? 1 : clamp((vh - box.top) / (vh * 0.55), 0, 1);
        const long = risen * (1 + lift * 0.7) * size;
        const reach = Math.min(1, vw / 1100);
        const dx =
          clamp((box.left + box.width / 2 - x) * 0.13, -100, 100) *
          clamp(1.25 - (middle / vh) * 0.6, 0.5, 1.25) *
          long *
          reach;
        const dy = clamp(26 + middle * 0.07, 22, 84) * long * reach;
        if (cast) {
          const w = box.width;
          const h = box.height;
          const points =
            dx >= 0
              ? [
                  [0, 0],
                  [w, 0],
                  [w + dx, dy],
                  [w + dx, h + dy],
                  [dx, h + dy],
                  [0, h],
                ]
              : [
                  [w, 0],
                  [0, 0],
                  [dx, dy],
                  [dx, h + dy],
                  [w + dx, h + dy],
                  [w, h],
                ];
          cast.setAttribute("points", points.join(" "));
          put(el, "--lift", lift.toFixed(3));
          if (depth && !still)
            put(el, "--drift", `${((middle - vh / 2) * depth).toFixed(1)}px`);
        } else {
          put(el, "--dx", `${(dx * 0.045).toFixed(2)}px`);
          put(el, "--dy", `${(dy * 0.05).toFixed(2)}px`);
        }
      }
      if (busy) wake();
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const near = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          byElement.get(entry.target as HTMLElement)!.near =
            entry.isIntersecting;
        wake();
      },
      { rootMargin: "15% 0px" },
    );
    items.forEach((item) => near.observe(item.el));

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            reveal.unobserve(entry.target);
          }
      },
      { rootMargin: "0px" },
    );
    document
      .querySelectorAll("[data-rise]")
      .forEach((el) => reveal.observe(el));
    root.classList.add("moving");

    const enter = (event: Event) => {
      const item = byElement.get(event.currentTarget as HTMLElement)!;
      item.hover = event.type === "pointerenter" && !still;
      wake();
    };
    for (const { el, cast } of items)
      if (cast) {
        el.addEventListener("pointerenter", enter);
        el.addEventListener("pointerleave", enter);
      }
    wake();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);

    return () => {
      cancelAnimationFrame(frame);
      near.disconnect();
      reveal.disconnect();
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
      for (const { el } of items) {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", enter);
      }
    };
  }, [path]);

  return null;
}
