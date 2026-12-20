import { render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import AboutBio from "./AboutBio";
import Navbar from "./Navbar";

vi.mock("next/navigation", () => ({ usePathname: () => "/about" }));

it("keeps the About portrait and links available without animation APIs", () => {
  render(<AboutBio />);
  const hero = within(screen.getByRole("region", { name: "Muhammad Alif Sya’bani" }));
  expect(hero.getByRole("img")).toHaveAttribute("src", "/about/alif.webp");
  expect(hero.getByRole("link", { name: "AI résumé builder" })).toHaveAttribute("href", "/projects#resume-builder");
  expect(hero.getByRole("link", { name: "Email" })).toHaveAttribute("href", expect.stringMatching(/^mailto:/));
});

it("marks the active About page and keeps the monogram linked to Home", () => {
  render(<Navbar />);
  expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
  expect(screen.getAllByRole("link", { name: "Home" })[0]).toHaveAttribute("href", "/");
});
