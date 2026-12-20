"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { FaSpotify } from "react-icons/fa6";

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
    const timer = window.setTimeout(() => setState("error"), 45000);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <li className="track">
      <div className="track-row">
        <button type="button" className="track-toggle" aria-expanded={open}
          title={open ? "Close player" : "Load player"}
          aria-label={`${open ? "Close" : "Load"} player for ${title}`}
          onClick={() => setState(open ? "idle" : "loading")}>
          {open ? <X size={18} /> : <Play size={15} fill="currentColor" />}
        </button>
        <div>
          <p className="font-semibold">{title}</p>
          <p className="description-muted text-sm mt-1">{artist}</p>
        </div>
        <a className="track-link" href={`https://open.spotify.com/track/${id}`}
          target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} on Spotify`}>
          <FaSpotify size={19} />
          <span>Spotify <ArrowUpRight size={15} /></span>
        </a>
      </div>
      <p role="status">
        {state === "loading" && "Loading Spotify…"}
        {state === "error" && "Player unavailable. Try again or open the track on Spotify."}
      </p>
      {open && (
        <iframe
          hidden={state === "loading"}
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
