"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { animateOrbit } from "./aboutOrbit";

const waveform = Array.from({ length: 45 }, (_, i) => {
  const x = i - 22;
  const height = Math.round(2 + Math.exp(-x * x / 110) * (9 + 22 * Math.cos(i * 1.82) ** 2));
  return `M${12 + i * 4} ${55 - height}v${2 * height}`;
}).join(" ");

export default function AboutPhoto() {
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = stage.current;
    if (!element || !window.matchMedia || !window.IntersectionObserver || !window.ResizeObserver) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = element.closest(".about-hero")!;
      gsap.from(hero.querySelectorAll("[data-reveal]"), {
        opacity: 0, y: 16, stagger: 0.07, duration: 0.72, ease: "power3.out",
      });
      gsap.from(element, { opacity: 0, y: 18, duration: 1, ease: "power3.out" });
      return animateOrbit(element);
    });
    return () => media.revert();
  }, []);

  return (
<<<<<<< HEAD
    <Image
      width={900}
      height={1600}
      sizes="(max-width: 767px) 90vw, (max-width: 1100px) 38vw, 416px"
      src="/about/fotodiri.jpg"
      alt="Alif speaking into a microphone while moderating a seminar."
      preload
      className="about-photo"
    />
=======
    <div className="about-stage" ref={stage}>
      <svg className="orbit-line" viewBox="0 0 800 820" aria-hidden="true">
        <ellipse cx="400" cy="400" rx="407" ry="187" transform="rotate(-28 400 400)" />
      </svg>
      <span className="orbit-moon" aria-hidden="true" />
      <div className="about-portrait">
        <Image src="/about/alif.webp" width={1365} height={2048} unoptimized preload
          alt="Muhammad Alif Sya’bani" />
      </div>
      <div className="about-orbit" aria-hidden="true">
        <span className="orbit-card orbit-earth" />
        <span className="orbit-card orbit-code">
          <svg viewBox="0 0 200 110" fill="none" stroke="currentColor" strokeWidth="5">
            <path d="m80 36-22 19 22 19m40-38 22 19-22 19M108 25 92 85" />
          </svg>
        </span>
        <span className="orbit-card orbit-wave">
          <svg viewBox="0 0 200 110" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d={waveform} />
          </svg>
        </span>
        <span className="orbit-card orbit-bromo" />
        <span className="orbit-star" />
        <span className="orbit-star" />
      </div>
    </div>
>>>>>>> 52c2ae18cf29bf80b4d9b8a171e8d94490209769
  );
}
