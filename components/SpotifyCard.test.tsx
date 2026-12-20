import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import SpotifyCard from "./SpotifyCard";

afterEach(() => vi.useRealTimers());

it("loads only on demand and keeps a direct link when the frame loads or closes", () => {
  const { container } = render(<SpotifyCard id="abc" title="Enchanted" artist="Taylor Swift" />);
  expect(container.querySelector("iframe")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /Load player/ }));
  const frame = screen.getByTitle("Spotify player for Enchanted by Taylor Swift");
  expect(frame).toHaveAttribute("src", "https://open.spotify.com/embed/track/abc");
  expect(screen.getByRole("status")).toHaveTextContent("Loading");
  expect(frame).not.toBeVisible();
  fireEvent.load(frame);
  expect(frame).toBeVisible();
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
  fireEvent.click(screen.getByRole("button", { name: /Close player/ }));
  expect(container.querySelector("iframe")).toBeNull();
  expect(screen.getByRole("link")).toHaveAttribute("href", "https://open.spotify.com/track/abc");
});

it("allows a retry after a timeout or frame error", () => {
  vi.useFakeTimers();
  const { container } = render(<SpotifyCard id="abc" title="Enchanted" artist="Taylor Swift" />);
  fireEvent.click(screen.getByRole("button"));
  act(() => vi.advanceTimersByTime(45000));
  expect(screen.getByRole("status")).toHaveTextContent("unavailable");
  fireEvent.click(screen.getByRole("button"));
  fireEvent.error(container.querySelector("iframe")!);
  expect(screen.getByRole("status")).toHaveTextContent("unavailable");
  expect(screen.getByRole("link")).toBeVisible();
});
