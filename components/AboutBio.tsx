import Link from "next/link";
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
  );
}
