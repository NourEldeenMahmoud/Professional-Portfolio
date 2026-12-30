"use client";

import { useEffect, useRef } from "react";

/** A silent loop. It plays only while on screen, and never if motion is off. */
export function Clip({
  src,
  poster,
  w,
  h,
  label,
}: {
  src: string;
  poster: string;
  w: number;
  h: number;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={w}
      height={h}
      aria-label={label}
      preload="none"
      muted
      loop
      playsInline
    />
  );
}
