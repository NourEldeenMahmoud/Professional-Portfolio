"use client";

import { useEffect, useRef } from "react";
import { BOX, DOT, outline } from "./word";

const REACH = 3.4; // how far a shadow is thrown, as a multiple of its distance
const IDLE = 2600; // ms before the light goes back to its place on the ن

/** The word نور lit by its own dot. The dot follows the pointer. */
export function HeroLight() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const handle = handleRef.current!;
    const hero = canvas.parentElement!;
    const box = hero.querySelector<HTMLElement>("[data-word]")!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const shapes = outline();
    const css = getComputedStyle(document.documentElement);
    const color = (name: string) => css.getPropertyValue(name).trim();
    const ink = color("--ink");
    const sun = color("--sun");
    const shade = color("--sun-shade");

    let width = 0;
    let height = 0;
    let polygons: number[][][] = [];
    let home = { x: 0, y: 0 };
    let radius = 0;
    const light = { x: 0, y: 0, vx: 0, vy: 0 };
    let target: { x: number; y: number } | null = null;
    let started = false;
    let visible = true;
    let frame = 0;
    let idle: ReturnType<typeof setTimeout> | undefined;

    const measure = () => {
      const outer = hero.getBoundingClientRect();
      const inner = box.getBoundingClientRect();
      const scale = inner.width / BOX.w;
      const ox = inner.left - outer.left;
      const oy = inner.top - outer.top - BOX.y * scale;
      width = outer.width;
      height = outer.height;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      polygons = shapes.map((shape) =>
        shape.map(([x, y]) => [ox + x * scale, oy + y * scale]),
      );
      home = { x: ox + DOT.x * scale, y: oy + DOT.y * scale };
      radius = DOT.r * scale;
      if (!started) {
        started = true;
        light.x = still.matches ? home.x : width * 0.5;
        light.y = still.matches ? home.y : -radius * 2;
      } else if (!target) {
        light.x = home.x;
        light.y = home.y;
      }
      wake();
    };

    /** Adds a polygon wound the same way every time, so overlaps never cancel. */
    const add = (path: Path2D, points: number[][]) => {
      let area = 0;
      points.forEach(([x, y], i) => {
        const [nx, ny] = points[(i + 1) % points.length]!;
        area += x! * ny! - nx! * y!;
      });
      const ordered = area < 0 ? [...points].reverse() : points;
      ordered.forEach(([x, y], i) =>
        i ? path.lineTo(x!, y!) : path.moveTo(x!, y!),
      );
      path.closePath();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const shadow = new Path2D();
      const far = ([x, y]: number[]) => [
        light.x + (x! - light.x) * REACH,
        light.y + (y! - light.y) * REACH,
      ];
      for (const polygon of polygons) {
        const thrown = polygon.map(far);
        add(shadow, thrown);
        polygon.forEach((point, i) => {
          const j = (i + 1) % polygon.length;
          add(shadow, [point, polygon[j]!, thrown[j]!, thrown[i]!]);
        });
      }
      const fade = ctx.createRadialGradient(
        light.x,
        light.y,
        radius,
        light.x,
        light.y,
        Math.max(width, height) * 0.95,
      );
      fade.addColorStop(0, shade);
      fade.addColorStop(1, sun);
      ctx.fillStyle = fade;
      ctx.fill(shadow);

      const letters = new Path2D();
      for (const polygon of polygons) add(letters, polygon);
      ctx.fillStyle = ink;
      ctx.fill(letters);

      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(light.x, light.y, radius, 0, Math.PI * 2);
      ctx.fill();
      handle.style.transform = `translate(${light.x}px, ${light.y}px)`;
    };

    const step = () => {
      frame = 0;
      // Scrolling carries the light down, so the letters rise past it and
      // their shadows swing over before it settles at the top of the window.
      const goal = target ?? {
        x: home.x,
        y: home.y + (still.matches ? 0 : scrollY),
      };
      const pull = target ? 0.05 : 0.035;
      const drag = target ? 0.72 : 0.8;
      light.vx = (light.vx + (goal.x - light.x) * pull) * drag;
      light.vy = (light.vy + (goal.y - light.y) * pull) * drag;
      light.x += light.vx;
      light.y += light.vy;
      const moving =
        Math.hypot(light.vx, light.vy) > 0.04 ||
        Math.hypot(goal.x - light.x, goal.y - light.y) > 0.4;
      if (!moving) Object.assign(light, goal, { vx: 0, vy: 0 });
      draw();
      if (moving && visible) frame = requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    const aim = (event: PointerEvent) => {
      const outer = hero.getBoundingClientRect();
      target = {
        x: event.clientX - outer.left,
        y: event.clientY - outer.top,
      };
      clearTimeout(idle);
      idle = setTimeout(release, IDLE);
      wake();
    };
    const release = () => {
      target = null;
      wake();
    };
    const onMove = (event: PointerEvent) => {
      const dragging = handle.hasPointerCapture(event.pointerId);
      if (dragging || (event.pointerType === "mouse" && !still.matches))
        aim(event);
    };
    const onDown = (event: PointerEvent) => {
      handle.setPointerCapture(event.pointerId);
      aim(event);
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") release();
    };

    const resize = new ResizeObserver(measure);
    resize.observe(hero);
    const seen = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) wake();
    });
    seen.observe(hero);
    const onScroll = () => {
      target = null;
      if (visible) wake();
    };
    addEventListener("scroll", onScroll, { passive: true });
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    handle.addEventListener("pointerdown", onDown);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      resize.disconnect();
      seen.disconnect();
      removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      handle.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden />
      <div ref={handleRef} className="hero-handle" aria-hidden />
    </>
  );
}
