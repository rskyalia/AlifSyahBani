"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const pages = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/writing"],
  ["Gallery", "/projects"],
  ["Resume", "/resume"],
];

export default function Navbar() {
  const pathname = usePathname();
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
    <header ref={header} className="site-header">
      <div className="navbar">
        <Link className="brand" href="/" aria-label="Alif Sya'bani home" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 48 44" aria-hidden="true" width="44" height="41" fill="currentColor">
            <path d="M22 3C22 15 16 21 5 22c12 1 16 6 17 19 2-13 6-18 17-19C28 21 24 15 22 3Z" />
            <ellipse cx="22" cy="22" rx="23" ry="7" transform="rotate(-37 22 22)" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="37" cy="6" r="2.5" />
          </svg>
          <span>Alif<span>.</span></span>
        </Link>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="talk" href="mailto:muhammad.alif396177@smk.belajar.id">
            Let’s talk <ArrowUpRight size={17} />
          </a>
          <button className="round menu-toggle" ref={toggle} aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="site-links" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav id="site-links" data-open={open} aria-label="Main" onClick={() => setOpen(false)}>
          {pages.map(([name, url]) => (
            <Link key={url} href={url} aria-current={pathname === url ? "page" : undefined}>
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
