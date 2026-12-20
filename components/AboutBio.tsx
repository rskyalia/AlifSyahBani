import Link from "next/link";
<<<<<<< HEAD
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
=======
import AboutPhoto from "./AboutPhoto";
import SocialLinks from "./SocialLinks";

export default function AboutBio() {
  return (
    <section className="about-hero" aria-labelledby="about-name">
      <div className="about-title">
        <p data-reveal>About me</p>
        <h1 id="about-name">
          <span data-reveal>Muhammad</span>{" "}
          <em data-reveal>Alif Sya’bani</em>
        </h1>
      </div>
      <AboutPhoto />
      <div className="about-copy">
        <p data-reveal>
          I’m a web developer based in Indonesia. I study Informatics Engineering
          at Politeknik Negeri Malang.
        </p>
        <p data-reveal>
          I use React, Next.js and Three.js to build projects like my{" "}
          <Link className="inline-link" href="/projects#resume-builder">AI résumé builder</Link>.
          On stage, I host seminars
          and <Link className="inline-link" href="/gallery">tell stories in English</Link>.
        </p>
        <div data-reveal><SocialLinks compact /></div>
      </div>
    </section>
>>>>>>> 52c2ae18cf29bf80b4d9b8a171e8d94490209769
  );
}
