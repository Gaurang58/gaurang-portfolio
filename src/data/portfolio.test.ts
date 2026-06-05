import { describe, expect, it } from "vitest";
import { projectBySlug, projects } from "@/data/portfolio";

describe("portfolio project data", () => {
  it("resolves every configured project slug", () => {
    for (const project of projects) {
      expect(projectBySlug(project.slug)).toEqual(project);
    }
  });

  it("returns undefined for an invalid project slug", () => {
    expect(projectBySlug("not-a-project")).toBeUndefined();
  });
});
