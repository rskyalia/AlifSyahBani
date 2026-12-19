import { render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import AboutPage from "@/app/about/page";
import GalleryPage from "@/app/gallery/page";
import ProjectsPage from "@/app/projects/page";
import ResumePage from "@/app/resume/page";
import Home from "@/app/page";
import RootLayout from "@/app/layout";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
vi.mock("next/font/local", () => ({ default: () => ({ variable: "inter" }) }));

it.each([Home, AboutPage, ProjectsPage, GalleryPage, ResumePage])(
  "renders a single page heading and consistent navigation on %s",
  (Page) => {
    render(<RootLayout><Page /></RootLayout>);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const nav = within(screen.getByRole("navigation"));
    expect(nav.getByText("Projects")).toHaveAttribute("href", "/projects");
    expect(nav.getByText("Gallery")).toHaveAttribute("href", "/gallery");
  }
);

it("shows the résumé builder demo and working repository path at the linked anchor", () => {
  const { container } = render(<ProjectsPage />);
  const project = within(container.querySelector<HTMLElement>("#resume-builder")!);
  expect(project.getByRole("link", { name: /Source code/ })).toHaveAttribute("href", "https://github.com/rskyalia/AlResumeBuilder");
  expect(project.getByRole("link", { name: /Try the/ })).toHaveAttribute("href", "https://alresumebuilder.vercel.app/");
});
