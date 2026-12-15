"use client";

import { ArrowDown, ChevronLeft, ChevronRight, Eye, EyeOff, Orbit, Pause, Play, Rotate3D } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { createMoon } from "./moonScene";

type Viewer = NonNullable<Awaited<ReturnType<typeof createMoon>>>;

export default function MoonViewer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [viewer, setViewer] = useState<Viewer>();
  const [wide, setWide] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const element = canvas.current;
    if (!element || !window.WebGL2RenderingContext) return;
    const controller = new AbortController();
    const { signal } = controller;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", () => setPaused(motion.matches), { signal });
    element.addEventListener("webglcontextlost", () => {
      controller.abort();
      setViewer(undefined);
    }, { signal });
    import("./moonScene")
      .then(({ createMoon }) => createMoon(element, signal))
      .then((scene) => {
        if (!scene || signal.aborted) return;
        setPaused(motion.matches);
        setViewer(scene);
      })
      .catch(() => {
        // The static render stays visible if WebGL or the network fails.
        controller.abort();
      });
    return () => controller.abort();
  }, []);

  useEffect(() => viewer?.play(!paused), [viewer, paused]);

  function switchCamera() {
    viewer?.setWide(!wide);
    setWide(!wide);
  }

  return (
    <div className="moon-viewer" data-wide={wide} data-hidden={hidden && !!viewer}>
      <div className="moon" data-ready={!!viewer} aria-label="Animated 3D planet decoration" aria-hidden="true">
        <canvas ref={canvas} />
        <span className="orbit-label">AS–01</span>
      </div>
      <div className="shell scene-toolbar">
        {viewer && (
          <div className="moon-controls">
            <button onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play moon rotation" : "Pause moon rotation"}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button onClick={() => setHidden(!hidden)} aria-label={hidden ? "Show text" : "Hide text"}
              title={hidden ? "Show text" : "Hide text"}>
              {hidden ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            <button onClick={() => viewer.rotate(1)} aria-label="Rotate moon"
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  viewer.rotate(e.key === "ArrowLeft" ? -1 : 1);
                }
              }}>
              <Rotate3D size={19} /><span>Drag to rotate</span>
            </button>
          </div>
        )}
        <a className="scroll-link" href="#highlights" aria-label="Scroll to highlights">
          <ArrowDown size={18} />
        </a>
        {viewer && (
          <div className="camera-switch">
            <button aria-label="Previous camera view" onClick={switchCamera}><ChevronLeft size={17} /></button>
            <span aria-live="polite"><Orbit size={17} />{wide ? "Wide orbit" : "Low orbit"}</span>
            <button aria-label="Next camera view" onClick={switchCamera}><ChevronRight size={17} /></button>
          </div>
        )}
      </div>
    </div>
  );
}
