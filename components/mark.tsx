import { BOX, DOT, WORD } from "./word";

export function Mark() {
  return (
    <svg
      viewBox={`${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}`}
      aria-hidden
      className="mark"
    >
      <path d={WORD} fill="currentColor" />
      <circle cx={DOT.x} cy={DOT.y} r={DOT.r} fill="var(--dot, currentColor)" />
    </svg>
  );
}
