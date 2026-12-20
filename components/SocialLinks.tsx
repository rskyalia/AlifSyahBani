import { FaGithub, FaLinkedinIn, FaInstagram, FaTiktok } from "react-icons/fa6";
import { Mail } from "lucide-react";

const socials = [
  { name: "GitHub", url: "https://github.com/rskyalia", Icon: FaGithub },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/alif-syahbani-01056b304/", Icon: FaLinkedinIn },
  { name: "Instagram", url: "https://www.instagram.com/syah.baani/", Icon: FaInstagram },
  { name: "TikTok", url: "https://www.tiktok.com/@syah.baani", Icon: FaTiktok },
];

export default function SocialLinks({ compact = false }: { compact?: boolean } = {}) {
  return (
    <div className="socials">
      {socials.map(({ name, url, Icon }) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
          <Icon aria-hidden="true" />
        </a>
      ))}
      <a href="mailto:muhammad.alif396177@smk.belajar.id" aria-label="Email">
        <Mail size={compact ? 22 : 18} aria-hidden="true" />{!compact && "Email"}
      </a>
    </div>
  );
}
