import { render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import AboutPage from "@/app/about/page";
import Navbar from "./Navbar";

vi.mock("next/navigation", () => ({ usePathname: () => "/about" }));

it("shows the seminar photo and profile links on About", () => {
  render(<AboutPage />);
  const hero = within(screen.getByRole("main"));
  const photo = hero.getByRole("img", { name: /moderating a seminar/i });
  expect(decodeURIComponent(photo.getAttribute("src")!)).toContain("/about/fotodiri.jpg");
  expect(hero.getByRole("link", { name: "AI résumé builder" })).toHaveAttribute("href", "/projects#resume-builder");
  expect(hero.getByRole("link", { name: "Model United Nations" })).toHaveAttribute("href", "/gallery");
  expect(hero.getByRole("link", { name: "View résumé" })).toHaveAttribute("href", "/resume");
  expect(hero.getByRole("link", { name: "Email me" })).toHaveAttribute("href", expect.stringMatching(/^mailto:/));
});

it("marks About as active in the shared navigation", () => {
  render(<Navbar />);
  expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
});
