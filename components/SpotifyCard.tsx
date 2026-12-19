"use client";

import { useEffect, useRef, useState } from "react";

type Track = { id: string; title: string; artist: string };

export default function SpotifyCard({ id, title, artist }: Track) {
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const frame = useRef<HTMLIFrameElement>(null);
  const open = state === "loading" || state === "ready";

  useEffect(() => {
    const element = frame.current;
    if (!open || !element) return;
    const fail = () => setState("error");
    element.addEventListener("error", fail);
    return () => element.removeEventListener("error", fail);
  }, [open]);

  useEffect(() => {
    if (state !== "loading") return;
    const timer = window.setTimeout(() => setState("error"), 12000);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <li className="track">
      <div className="track-row">
        <div className="mr-auto">
          <p className="text-lg font-bold">{title}</p>
          <p className="description-muted">{artist}</p>
        </div>
        <button type="button" className="text-link" aria-expanded={open}
          aria-label={`${open ? "Close" : "Load"} player for ${title}`}
          onClick={() => setState(open ? "idle" : "loading")}>
          {open ? "Close player" : "Load player"}
        </button>
        <a className="text-link" href={`https://open.spotify.com/track/${id}`}
          target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} on Spotify`}>
          Open on Spotify
        </a>
      </div>
      <p role="status">
        {state === "loading" && "Loading Spotify…"}
        {state === "error" && "Player unavailable. Try again or open the track on Spotify."}
      </p>
      {open && (
        <iframe
          title={`Spotify player for ${title} by ${artist}`}
          src={`https://open.spotify.com/embed/track/${id}`}
          width="100%"
          height="152"
          allow="encrypted-media; fullscreen; picture-in-picture"
          onLoad={() => setState("ready")}
          ref={frame}
          className="rounded-xl mt-3"
        />
      )}
    </li>
  );
}
