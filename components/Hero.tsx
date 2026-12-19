import Link from "next/link";
import EarthViewer from "./EarthViewer";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <>
      <section id="home" className="hero" aria-labelledby="intro">
        <EarthViewer />
        <div className="hero-layout">
          <h1 id="intro">Alif Sya’bani</h1>
          <p>Web developer based in Indonesia</p>
        </div>
      </section>
      <section id="profile" className="shell profile" aria-labelledby="profile-title">
        <div>
          <h2 className="section-title" id="profile-title">Hi, I’m Alif.</h2>
          <SocialLinks />
        </div>
        <div className="intro">
          <p>
            I study Informatics Engineering at the State Polytechnic of Malang.
          </p>
          <p>
            I build web apps with React and Next.js, from an{" "}
            <Link href="/projects#resume-builder">AI résumé builder</Link> for students
            to the 3D Earth you can rotate here.
          </p>
          <p>
            I also love <Link href="/gallery">public speaking</Link>. I’ve hosted seminars,
            competed in English storytelling and represented Sudan at Model United Nations.
          </p>
        </div>
      </section>
    </>
  );
}
