import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import MoonViewer from "./MoonViewer";
import { createMoon } from "./moonScene";

vi.mock("./moonScene", () => ({ createMoon: vi.fn() }));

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

describe("Moon viewer", () => {
  it("starts paused for reduced motion, supports keyboard rotation and cleans up on exit", async () => {
    mockBrowser(true);
    const scene = { play: vi.fn(), rotate: vi.fn(), setWide: vi.fn() };
    vi.mocked(createMoon).mockResolvedValue(scene);
    const { unmount } = render(<MoonViewer />);
    const button = await screen.findByRole("button", { name: "Rotate moon" });
    expect(scene.play).toHaveBeenCalledWith(false);
    fireEvent.keyDown(button, { key: "ArrowLeft" });
    expect(scene.rotate).toHaveBeenCalledWith(-1);
    fireEvent.click(screen.getByRole("button", { name: "Play moon rotation" }));
    expect(scene.play).toHaveBeenLastCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Pause moon rotation" }));
    expect(scene.play).toHaveBeenLastCalledWith(false);
    fireEvent.click(screen.getByRole("button", { name: "Next camera view" }));
    expect(scene.setWide).toHaveBeenCalledWith(true);
    expect(screen.getByText("Wide orbit")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hide text" }));
    expect(screen.getByRole("button", { name: "Show text" })).toBeInTheDocument();
    unmount();
    expect(vi.mocked(createMoon).mock.calls[0][1].aborted).toBe(true);
  });

  it("keeps the static moon and hides controls when loading fails", async () => {
    mockBrowser(false);
    vi.mocked(createMoon).mockRejectedValue(new Error("Unavailable model"));
    const { container } = render(<MoonViewer />);
    await waitFor(() => expect(vi.mocked(createMoon).mock.calls[0]?.[1].aborted).toBe(true));
    expect(container.querySelector(".moon")).toHaveAttribute("data-ready", "false");
    expect(screen.queryByRole("button")).toBeNull();
  });
});
