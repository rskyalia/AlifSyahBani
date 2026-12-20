import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import EarthViewer from "./EarthViewer";
import { createEarth } from "./earthScene";

vi.mock("./earthScene", () => ({ createEarth: vi.fn() }));

function mockBrowser(reducedMotion: boolean) {
  vi.stubGlobal("WebGL2RenderingContext", class {});
  vi.stubGlobal("matchMedia", () => ({
    matches: reducedMotion,
    addEventListener: vi.fn(),
  }));
}

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
  vi.unstubAllGlobals();
});

describe("Earth viewer", () => {
  it("starts paused for reduced motion, supports keyboard rotation and cleans up on exit", async () => {
    mockBrowser(true);
    const scene = { play: vi.fn(), rotate: vi.fn(), setWide: vi.fn() };
    vi.mocked(createEarth).mockResolvedValue(scene);
    const { unmount } = render(<EarthViewer />);
    const button = await screen.findByRole("button", { name: "Rotate Earth" });
    await waitFor(() => expect(scene.play).toHaveBeenCalledWith(false));
    fireEvent.keyDown(button, { key: "ArrowLeft" });
    expect(scene.rotate).toHaveBeenCalledWith(-1);
    fireEvent.click(screen.getByRole("button", { name: "Play Earth rotation" }));
    expect(scene.play).toHaveBeenLastCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Pause Earth rotation" }));
    expect(scene.play).toHaveBeenLastCalledWith(false);
    fireEvent.click(screen.getByRole("button", { name: "Next camera view" }));
    expect(scene.setWide).toHaveBeenCalledWith(true);
    expect(screen.getByText("Wide orbit")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hide text" }));
    expect(screen.getByRole("button", { name: "Show text" })).toBeInTheDocument();
    unmount();
    expect(vi.mocked(createEarth).mock.calls[0][1].aborted).toBe(true);
  });

  it("hides the controls and leaves out the static image when loading fails", async () => {
    mockBrowser(false);
    vi.mocked(createEarth).mockRejectedValue(new Error("Unavailable model"));
    const { container } = render(<EarthViewer />);
    await waitFor(() => expect(vi.mocked(createEarth).mock.calls[0]?.[1].aborted).toBe(true));
    expect(container.querySelector(".earth")).toHaveAttribute("data-ready", "false");
    expect(container.querySelector(".earth img")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
