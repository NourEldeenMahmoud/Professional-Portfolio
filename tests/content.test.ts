import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { hasDemo } from "~/components/demos";
import { outline } from "~/components/word";
import { copy, links } from "~/content/copy";
import { allProjects, findProject, ofKind } from "~/content/projects";

const inPublic = (path: string) =>
  existsSync(join(process.cwd(), "public", path));

/** Every leaf of a value, so that both languages can be compared. */
const leaves = (value: unknown): unknown[] =>
  value && typeof value === "object"
    ? Object.values(value).flatMap(leaves)
    : [value];

describe("projects", () => {
  it("have unique slugs that resolve", () => {
    expect(new Set(allProjects.map((p) => p.slug)).size).toBe(
      allProjects.length,
    );
    for (const project of allProjects)
      expect(findProject(project.slug)).toBe(project);
    expect(findProject("nothing")).toBeUndefined();
  });

  it("each sit in exactly one section", () => {
    expect([
      ...ofKind("web"),
      ...ofKind("games"),
      ...ofKind("desktop"),
    ]).toEqual(allProjects);
  });

  it("have every picture and clip on disk", () => {
    const files = [
      ...allProjects.flatMap(({ shots }) =>
        shots.flatMap(({ src, clip }) => (clip ? [src, clip] : [src])),
      ),
      ...ofKind("games").flatMap(({ figure }) => [
        figure!.still,
        figure!.sheet,
      ]),
    ];
    for (const file of files) expect(inPublic(file), file).toBe(true);
  });

  it("with a demo have the working piece for it", () => {
    for (const { slug, demo } of allProjects)
      expect(hasDemo(slug), slug).toBe(!!demo);
  });

  it("explain every picture after the first", () => {
    for (const { shots, side } of allProjects) {
      expect(shots[side]).toBeDefined();
      for (const shot of shots.slice(1)) {
        expect(shot.cap).toBeDefined();
        expect(shot.text).toBeDefined();
      }
    }
  });

  it("have no empty text in either language", () => {
    for (const project of allProjects)
      for (const text of leaves(project))
        if (typeof text === "string") expect(text.trim()).not.toBe("");
  });
});

describe("copy", () => {
  it("has the same shape in both languages", () => {
    expect(leaves(copy.ar).length).toBe(leaves(copy.en).length);
  });

  it("links to a CV that exists", () => {
    expect(inPublic(links.cv)).toBe(true);
  });
});

describe("the word", () => {
  it("is four closed shapes", () => {
    const shapes = outline();
    expect(shapes).toHaveLength(4);
    for (const shape of shapes) expect(shape.length).toBeGreaterThan(3);
  });
});
