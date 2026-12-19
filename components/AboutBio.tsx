import Link from "next/link";
import { Mail } from "lucide-react";

export default function AboutBio() {
  return (
    <div>
      <h1 className="section-title mb-6">Muhammad Alif Sya’bani</h1>
      <div className="space-y-5 leading-relaxed text-lg description-muted">
        <p>
          I studied computer and network engineering in vocational school. Now I’m studying
          Informatics Engineering at Politeknik Negeri Malang in Indonesia.
        </p>
        <p>
          I build websites with React, Next.js and TypeScript. For this portfolio, I used
          Three.js to render Earth and the Moon in 3D. My{" "}
          <Link className="inline-link" href="/projects#resume-builder">AI résumé builder</Link>{" "}
          helps students write their first applications.
        </p>
        <p>
          Away from the keyboard, I’ve told stories in English competitions,
          moderated seminars and taken part in{" "}
          <Link className="inline-link" href="/gallery">Model United Nations</Link>.
        </p>
      </div>
      <a href="mailto:muhammad.alif396177@smk.belajar.id" className="text-link mt-6 break-all">
        <Mail size={18} className="shrink-0" /> muhammad.alif396177@smk.belajar.id
      </a>
    </div>
  );
}
