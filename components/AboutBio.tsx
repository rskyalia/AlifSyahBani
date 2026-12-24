import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

export default function AboutBio() {
  return (
    <div>
      <div className="intro">
        <p>
          I’m a web developer studying Informatics Engineering at Politeknik Negeri Malang
          in Indonesia. I started out studying computer and network engineering in vocational school.
        </p>
        <p>
          I build websites with React, Next.js and TypeScript. My{" "}
          <Link href="/projects#resume-builder">AI résumé builder</Link>{" "}
          helps students apply for their first jobs. For this portfolio, I used Three.js
          to bring Earth and the Moon to life.
        </p>
        <p>
          I’ve also competed in English storytelling, moderated seminars and
          represented Sudan at <Link href="/gallery">Model United Nations</Link>.
        </p>
      </div>
      <div className="about-actions">
        <a href="mailto:muhammad.alif396177@smk.belajar.id" className="btn-3d">
          <Mail size={17} aria-hidden="true" /> Email me
        </a>
        <Link href="/resume" className="btn-secondary">
          View résumé <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
