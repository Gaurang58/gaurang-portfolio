import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/portfolio";

vi.mock("next/link", () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("ProjectCard", () => {
  it("renders a project with its stable case-study route", () => {
    const project = projects[0];
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /read case study/i })).toHaveAttribute(
      "href",
      `/projects/${project.slug}`,
    );
    expect(screen.getByText("Docker")).toBeInTheDocument();
  });
});
