import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import ExperienceAwards from "./ExperienceAwards";

it("keeps professional experience and awards in separate dated lists", () => {
  const { container } = render(<ExperienceAwards />);
  expect(container.querySelector("#experience")).toBeInTheDocument();
  const [experience, awards] = screen.getAllByRole("list");
  expect(within(experience).getAllByRole("listitem")).toHaveLength(3);
  expect(within(experience).getByText(/E-Solusindo/)).toBeVisible();
  expect(within(awards).getAllByRole("listitem")).toHaveLength(6);
  expect(within(awards).getByText(/First place, Jember/)).toBeVisible();
  expect(awards.textContent).not.toContain("\u2014");
});
