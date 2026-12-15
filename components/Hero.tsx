import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaInstagram, FaTiktok } from "react-icons/fa6";
import MoonViewer from "./MoonViewer";

const socials = [
  { name: "GitHub", url: "https://github.com/rskyalia", Icon: FaGithub },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/alif-syahbani-01056b304/", Icon: FaLinkedinIn },
  { name: "Instagram", url: "https://www.instagram.com/syah.baani/", Icon: FaInstagram },
  { name: "TikTok", url: "https://www.tiktok.com/@syah.baani", Icon: FaTiktok },
];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="intro">
      <MoonViewer />
      <div className="shell hero-layout">
        <div className="intro">
          <span className="availability">Open to opportunities</span>
          <h1 id="intro">Hi, I’m <span>Alif Sya’bani.</span></h1>
          <p>
            I’m a <strong>full-stack developer and designer</strong> from Indonesia.
            I study Informatics Engineering at the State Polytechnic of Malang.
          </p>
          <p>
            I build <Link href="/writing">web apps <ArrowUpRight /></Link> with React and Next.js, from an AI
            résumé builder for students to the 3D scene you can explore here.
          </p>
          <p>
            I also love <Link href="/projects">public speaking <ArrowUpRight /></Link>. I’ve hosted seminars,
            competed in English storytelling and represented Sudan at Model United Nations.
          </p>
          <div className="socials">
            {socials.map(({ name, url, Icon }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                <Icon />
              </a>
            ))}
            <a href="mailto:muhammad.alif396177@smk.belajar.id"><Mail size={18} />Email</a>
          </div>
        </div>
      </div>
    </section>
  );
}
