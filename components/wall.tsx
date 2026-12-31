"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Figure } from "~/content/projects";

export type Tile = {
  name: string;
  line: string;
  href: string;
  clip: string;
  ground: string;
  shade: string;
  figure: Figure;
};

/** Each 7x7 sheet is a continuous left-to-right turn. */
const COLS = 7;
const FRAMES = COLS * COLS;
const MIDDLE = (FRAMES - 1) / 2;
const clamp = (n: number, low: number, high: number) =>
  Math.min(high, Math.max(low, n));

/**
 * Each game has a miniature scene rendered from its own models.
 * They all turn to look at the pointer, or turn with the scroll where there is
 * none, and the page's sun throws their shadows. Staying on one, or holding a
 * finger on it, opens a window onto the real game; a tap leads to its page.
 * Touch screens also play the clips by themselves, one game at a time.
 */
export function Wall({ title, tiles }: { title: string; tiles: Tile[] }) {
  const wall = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sun = document.querySelector<HTMLElement>("[data-sun]");

    const items = [...wall.current!.querySelectorAll<HTMLElement>("a")].map(
      (el, i) => ({
        el,
        tile: tiles[i]!,
        canvas: el.querySelector("canvas")!,
        work: document.createElement("canvas"),
        model: el.querySelector("img")!,
        art: el.querySelector<HTMLElement>(".art")!,
        video: el.querySelector("video")!,
        preview: el.querySelector<HTMLElement>(".game-preview")!,
        sheet: null as ImageBitmap | null,
        near: false,
        hover: false,
        held: false,
        timer: 0,
        lift: 0,
        turn: 0,
        drawn: "",
        shadow: "",
        loading: false,
        modelSize: 0,
      }),
    );
    type Item = (typeof items)[number];
    let pointer: number | null = null;
    let frame = 0;
    let previous = 0;

    const draw = (item: Item, box: DOMRect) => {
      const { canvas, work, tile, sheet, art, lift } = item;
      if (!sheet) return;
      const { w, h } = tile.figure;
      const vh = innerHeight;
      const dpr = Math.min(devicePixelRatio, 1.5);
      const W = Math.round(box.width * dpr);
      const H = Math.round(box.height * dpr);
      const room = art.offsetHeight;
      if (!W || !H || !room) return;
      const size =
        Math.min((box.width * 0.88) / w, (room * 0.91) / h, 1.35) * dpr;
      const fw = w * size;
      const fh = h * size;
      const x = (W - fw) / 2;
      const y = (room * dpr - fh) * 0.5;

      // Away from the sun, and longer as the tile comes into view.
      const light = sun?.getBoundingClientRect();
      const dx = box.left + box.width / 2 - (light ? light.left + 32 : 0);
      const dy = Math.max(box.top + room / 2, 0) + vh * 0.25;
      const far = Math.hypot(dx, dy) || 1;
      const risen = clamp((vh - box.top) / (vh * 0.8), 0, 1);
      const long = risen ** 1.5 * Math.hypot(W, H);
      const at = MIDDLE + item.turn * MIDDLE;
      const key = [W, H, room, at, lift, dx / far, dy / far, long]
        .map((n) => n.toFixed(2))
        .join();
      if (key === item.drawn) return;
      item.drawn = key;
      // Keep the hover target aligned with the rendered scene.
      if (item.modelSize !== fw / dpr) {
        item.modelSize = fw / dpr;
        item.model.style.width = fw / dpr + "px";
        item.model.style.height = fh / dpr + "px";
      }

      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      const put = (
        to: CanvasRenderingContext2D,
        index: number,
        up = 0,
        grow = 0,
      ) =>
        to.drawImage(
          sheet,
          (index % COLS) * w,
          Math.floor(index / COLS) * h,
          w,
          h,
          x - (fw * grow) / 2,
          y - fh * grow - up,
          fw * (1 + grow),
          fh * (1 + grow),
        );

      // Only the silhouette needs a sweep. Reuse it between adjacent poses.
      const pose = Math.round(at);
      const shadow = [
        W,
        H,
        room,
        pose,
        Math.round((dx / far) * long),
        Math.round((dy / far) * long),
      ].join();
      if (item.shadow !== shadow) {
        item.shadow = shadow;
        const scale = Math.min(1, 384 / Math.max(W, H));
        const sw = Math.max(1, Math.round(W * scale));
        const sh = Math.max(1, Math.round(H * scale));
        if (work.width !== sw || work.height !== sh) {
          work.width = sw;
          work.height = sh;
        }
        const ink = work.getContext("2d")!;
        ink.globalCompositeOperation = "source-over";
        ink.clearRect(0, 0, sw, sh);
        ink.save();
        ink.scale(sw / W, sh / H);
        put(ink, pose);
        ink.restore();
        const length = long * scale;
        for (let step = 1; step < length; step *= 2) {
          const reach = Math.min(step, length - step);
          ink.drawImage(work, (dx / far) * reach, (dy / far) * reach);
        }
        ink.globalCompositeOperation = "source-in";
        ink.fillStyle = tile.shade;
        ink.fillRect(0, 0, sw, sh);
      }

      // Add premultiplied frames before laying the shadow behind them.
      const to = canvas.getContext("2d")!;
      const left = Math.floor(at);
      const blend = at - left;
      to.clearRect(0, 0, W, H);
      to.save();
      to.globalAlpha = 1 - blend;
      put(to, left, lift * 10 * dpr, lift * 0.03);
      if (blend > 0) {
        to.globalCompositeOperation = "lighter";
        to.globalAlpha = blend;
        put(to, left + 1, lift * 10 * dpr, lift * 0.03);
      }
      to.globalAlpha = 1;
      to.globalCompositeOperation = "destination-over";
      to.drawImage(work, 0, 0, W, H);
      to.restore();
      item.el.classList.add("drawn");
    };

    const paint = (now: number) => {
      const dt = previous ? Math.min(50, now - previous) : 16;
      previous = now;
      const response = 1 - Math.exp(-dt / 48);
      frame = 0;
      let busy = false;
      for (const item of items) {
        if (!item.near || !item.sheet || item.el.classList.contains("playing"))
          continue;
        const box = item.el.getBoundingClientRect();
        if (box.bottom <= 0 || box.top >= innerHeight) continue;
        const middle = box.left + box.width / 2;
        const want =
          pointer === null
            ? clamp(
                1.2 - ((box.top + box.height / 2) / innerHeight) * 2.4,
                -1,
                1,
              )
            : Math.tanh((pointer - middle) / (innerWidth * 0.34));
        item.turn += (want - item.turn) * response;
        if (Math.abs(want - item.turn) > 0.0005) busy = true;
        else item.turn = want;
        const up = item.hover ? 1 : 0;
        item.lift += (up - item.lift) * 0.18;
        if (Math.abs(up - item.lift) > 0.01) busy = true;
        else item.lift = up;
        draw(item, box);
      }
      if (busy) wake();
      else previous = 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const off = new AbortController();
    const { signal } = off;
    // Decode one atlas at a time before it enters the viewport. Keep the
    // lightweight still in place until its bitmap is ready.
    let queue = Promise.resolve();
    const load = async (item: Item) => {
      if (signal.aborted || !item.near || item.sheet) return;
      try {
        const response = await fetch(item.tile.figure.sheet, { signal });
        if (!response.ok) return;
        const bitmap = await createImageBitmap(await response.blob());
        if (signal.aborted) {
          bitmap.close();
          return;
        }
        item.sheet = bitmap;
        wake();
      } catch {
        // A cancelled or unavailable atlas leaves the static image usable.
      }
    };
    const near = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const item = items.find(({ el }) => el === entry.target)!;
          item.near = entry.isIntersecting;
          if (!item.near || item.sheet || item.loading) continue;
          item.loading = true;
          queue = queue
            .then(() => load(item))
            .finally(() => {
              item.loading = false;
            });
        }
        wake();
      },
      { rootMargin: "100% 0px" },
    );

    const open = (item: Item) => {
      item.hover = true;
      wake();
      return item.video
        .play()
        .then(() => {
          if (item.hover && !signal.aborted) item.el.classList.add("playing");
        })
        .catch(() => {});
    };
    const close = (item: Item) => {
      clearTimeout(item.timer);
      item.hover = false;
      item.el.classList.remove("playing");
      // Keep the clip moving until the closing transition finishes.
      const transitions = item.preview.getAnimations();
      void Promise.allSettled(transitions.map((t) => t.finished)).then(() => {
        if (!item.hover) item.video.pause();
      });
      wake();
    };
    // Without a mouse nobody discovers the clips, so the games take turns.
    const saving = (navigator as { connection?: { saveData?: boolean } })
      .connection?.saveData;
    const tours = !still && !saving && matchMedia("(hover: none)").matches;
    let onScreen = false;
    let holding = false;
    let touring: Item | null = null;
    let last = -1;
    let clock = 0;
    const stop = () => {
      clearTimeout(clock);
      if (touring) close(touring);
      touring = null;
    };
    const next = () => {
      stop();
      if (!tours || !onScreen || holding || document.hidden) return;
      const order = items.map((_, i) => (last + 1 + i) % items.length);
      const index = order.find((i) => {
        const box = items[i]!.el.getBoundingClientRect();
        const middle = box.top + box.height / 2;
        return middle > 0 && middle < innerHeight;
      });
      if (index === undefined) {
        clock = window.setTimeout(next, 800);
        return;
      }
      last = index;
      const item = items[index]!;
      touring = item;
      // Give a slow connection a while, then move on.
      clock = window.setTimeout(next, 9000);
      void open(item).then(() => {
        if (touring !== item || item.video.paused) return;
        clearTimeout(clock);
        clock = window.setTimeout(next, 4500);
      });
    };
    const inView = new IntersectionObserver(
      ([entry]) => {
        const now = (entry?.intersectionRatio ?? 0) >= 0.35;
        if (now === onScreen) return;
        onScreen = now;
        if (now) next();
        else stop();
      },
      { threshold: [0, 0.35] },
    );
    if (tours) {
      inView.observe(wall.current!);
      document.addEventListener("visibilitychange", next, { signal });
    }

    for (const item of items) {
      const { el } = item;
      // With motion off the scenes stand still, but a held finger still plays.
      if (!still) near.observe(el);
      el.addEventListener(
        "pointerdown",
        (event) => {
          item.held = false;
          if (event.pointerType === "mouse") return;
          item.video.preload = "auto";
          clearTimeout(item.timer);
          item.timer = window.setTimeout(() => {
            item.held = true;
            holding = true;
            if (touring === item) touring = null;
            stop();
            void open(item);
          }, 220);
        },
        { signal },
      );
      // While holding: no page scroll, no link menu, and no visit on release.
      el.addEventListener(
        "touchmove",
        (event) => item.held && event.cancelable && event.preventDefault(),
        { signal, passive: false },
      );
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
          if (item.held) event.preventDefault();
          item.held = false;
        },
        { signal },
      );
      item.model.addEventListener(
        "pointerenter",
        (event) => !still && event.pointerType === "mouse" && open(item),
        { signal },
      );
      el.addEventListener(
        "pointerleave",
        (event) => {
          clearTimeout(item.timer);
          if (event.pointerType === "mouse") close(item);
          else if (item.held) {
            close(item);
            holding = false;
            if (onScreen) clock = window.setTimeout(next, 1500);
          }
        },
        { signal },
      );
      el.addEventListener(
        "focus",
        () => !still && el.matches(":focus-visible") && open(item),
        { signal },
      );
      el.addEventListener("blur", () => close(item), { signal });
    }
    addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse") return;
        pointer = event.clientX;
        wake();
      },
      { signal, passive: true },
    );
    addEventListener("scroll", wake, { signal, passive: true });
    addEventListener("resize", wake, { signal });

    return () => {
      off.abort();
      near.disconnect();
      inView.disconnect();
      clearTimeout(clock);
      cancelAnimationFrame(frame);
      items.forEach((item) => {
        clearTimeout(item.timer);
        item.sheet?.close();
        item.video.pause();
      });
    };
  }, [tiles]);

  return (
    <section className="games">
      <h2 className="wrap huge" data-cast>
        {title}
      </h2>
      <ul id="games" className="wall" ref={wall}>
        {tiles.map((tile) => (
          <li key={tile.name}>
            <Link
              prefetch={false}
              draggable={false}
              href={tile.href}
              style={
                {
                  "--ground": tile.ground,
                  "--shade": tile.shade,
                } as CSSProperties
              }
            >
              <canvas aria-hidden />
              <span className="art">
                <Image
                  src={tile.figure.still}
                  width={tile.figure.w}
                  height={tile.figure.h}
                  alt=""
                  sizes="(max-width: 700px) 45vw, 30vw"
                />
              </span>
              <span className="game-preview" aria-hidden>
                <video
                  src={tile.clip}
                  aria-hidden
                  preload="none"
                  muted
                  loop
                  playsInline
                />
              </span>
              <strong>
                <bdi>{tile.name}</bdi>
              </strong>
              <span className="tale">{tile.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
