import { describe, expect, it } from "vitest";
import {
  getProfessionalProject,
  professionalProjects,
  professionalProjectSlugs,
} from "~/lib/projects";

describe("professional portfolio project scope", () => {
  it("keeps the seven approved projects in web-first order", () => {
    expect(professionalProjects.map((project) => project.slug)).toEqual(
      professionalProjectSlugs,
    );
    expect(
      professionalProjects
        .slice(0, 4)
        .every((project) => project.category === "web"),
    ).toBe(true);
    expect(
      professionalProjects.every((project) => project.kind !== "game"),
    ).toBe(true);
  });

  it("rejects projects outside the professional catalog", () => {
    expect(getProfessionalProject("royal-run")).toBeUndefined();
    expect(getProfessionalProject("met-summaries")).toBeUndefined();
  });
});
