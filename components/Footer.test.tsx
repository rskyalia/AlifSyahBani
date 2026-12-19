import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import Footer from "./Footer";

it("offers contact, resume and model credits without an availability claim", () => {
  render(<Footer />);
  expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", expect.stringMatching(/^mailto:/));
  expect(screen.getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/resume");
  expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/rskyalia");
  expect(screen.getByRole("link", { name: "CC BY 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by/4.0/");
  expect(screen.getByRole("link", { name: "Earth 8K" })).toHaveAttribute("href", expect.stringContaining("sketchfab.com/3d-models/earth-8k-"));
  expect(screen.queryByText(/available for work/i)).toBeNull();
});
