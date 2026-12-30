/**
 * The word نور set in Alexandria Black, as outlines in font units (y down).
 * The dot of the ن is left out: it is the light, and it moves.
 */
export const WORD =
  "M1220 -537L1413 -537L1413 0L907 0L907 -225L1220 -225Z M461 297L461 72L626 72Q700 72 726.5 53Q753 34 753 2L753 -501L946 -501L946 2Q946 92 906.5 158.5Q867 225 795 261Q723 297 626 297Z M720 0Q627 0 558.5 -37.5Q490 -75 452.5 -138Q415 -201 415 -276Q415 -337 438.5 -388Q462 -439 504 -477Q546 -515 601.5 -536Q657 -557 720 -557Q782 -557 841 -539Q900 -521 946 -501L869 -302Q784 -355 720 -355Q685 -355 660 -342.5Q635 -330 621.5 -311.5Q608 -293 608 -275Q608 -259 620 -242Q632 -225 657 -213.5Q682 -202 720 -202L912 -202L912 0Z M0 82Q53 79 81.5 69Q110 59 121 42Q132 25 132 1L132 -537L325 -537L325 1Q325 86 289.5 150Q254 214 189.5 251.5Q125 289 36 295Z";
export const DOT = { x: 1317, y: -743, r: 104 };
export const BOX = { x: 0, y: -847, w: 1421, h: 1144 };

type Point = [number, number];

/** Flattens the outline into closed polygons so shadows can be projected. */
export function outline(): Point[][] {
  const shapes: Point[][] = [];
  let shape: Point[] = [];
  for (const [, command, args] of WORD.matchAll(/([MLQZ])([^MLQZ]*)/g)) {
    const n = (args ?? "").trim().split(/\s+/).map(Number);
    if (command === "M") {
      shape = [[n[0]!, n[1]!]];
      shapes.push(shape);
    } else if (command === "L") {
      shape.push([n[0]!, n[1]!]);
    } else if (command === "Q") {
      const [x, y] = shape.at(-1)!;
      for (let i = 1; i <= 8; i++) {
        const t = i / 8;
        const u = 1 - t;
        shape.push([
          u * u * x + 2 * u * t * n[0]! + t * t * n[2]!,
          u * u * y + 2 * u * t * n[1]! + t * t * n[3]!,
        ]);
      }
    }
  }
  return shapes;
}
