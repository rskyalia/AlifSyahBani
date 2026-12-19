import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Hero from "./Hero";

it("keeps the decorative earth out of the accessibility tree and prioritizes the poster", () => {
  const { container } = render(<Hero />);
  const earth = container.querySelector(".earth");
  expect(earth).toHaveAttribute("aria-hidden", "true");
  expect(earth).not.toHaveAttribute("aria-label");
  expect(container.querySelector(".earth-poster")).toHaveAttribute("fetchpriority", "high");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Alif Sya’bani");
});

it("links the landing page to the introduction, featured app and gallery", () => {
  render(<Hero />);
  expect(screen.getByRole("link", { name: /résumé builder/ })).toHaveAttribute("href", "/projects#resume-builder");
  expect(screen.getByRole("link", { name: "public speaking" })).toHaveAttribute("href", "/gallery");
  expect(screen.getByRole("link", { name: "Scroll to explore" })).toHaveAttribute("href", "#profile");
  expect(screen.getByRole("region", { name: "Hi, I’m Alif." })).toHaveAttribute("id", "profile");
});
