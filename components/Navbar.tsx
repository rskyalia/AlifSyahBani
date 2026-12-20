"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const pages = [
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Gallery", "/gallery"],
  ["Resume", "/resume"],
];

export default function Navbar() {
  const pathname = usePathname();
  const about = pathname === "/about";
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header" data-about={about || undefined}>
      <nav className="navbar" aria-label="Main">
        <Link className="nav-home" href="/" aria-label="Home" aria-current={pathname === "/" ? "page" : undefined}
          onClick={() => setOpen(false)}>
          {about ? (
            <span className="about-monogram" aria-hidden="true">AS</span>
          ) : (
            <span className="home-orb" aria-hidden="true">
              <span className="home-ring" />
              <svg viewBox="0 0 32 32" width="24" height="24">
                <defs>
                  <linearGradient id="home-silver" x1="15%" y1="15%" x2="85%" y2="85%">
                    <stop stopColor="white" />
                    <stop offset=".48" stopColor="#b6b5b9" />
                    <stop offset="1" stopColor="#f4f4f5" />
                  </linearGradient>
                </defs>
                <path fill="url(#home-silver)" stroke="#fff" strokeOpacity=".65" strokeWidth=".6"
                  d="M15 3.1a1.5 1.5 0 0 1 2 0l13.3 11.7a.9.9 0 0 1-.6 1.6H27v10.2a2 2 0 0 1-2 2h-6.3v-9.5h-5.4v9.5H7a2 2 0 0 1-2-2V16.4H2.3a.9.9 0 0 1-.6-1.6Z" />
              </svg>
            </span>
          )}
          {!about && "Home"}
        </Link>
        <div className="nav-actions">
          <a className="talk" href="mailto:muhammad.alif396177@smk.belajar.id">
            Let’s talk <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button className="round menu-toggle" ref={toggle} aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="site-links" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div className="site-links" id="site-links" data-open={open} onClick={() => setOpen(false)}>
          {about && <Link href="/">Home</Link>}
          {pages.map(([name, url]) => (
            <Link key={url} href={url} aria-current={pathname === url ? "page" : undefined}>
              {name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
