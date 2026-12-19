import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-contact">
          <p>Alif Sya’bani</p>
          <SocialLinks />
          <Link className="text-link" href="/resume">Resume</Link>
        </div>
        <div className="credits">
          <p>© {new Date().getFullYear()} Alif Sya’bani</p>
          <p>
            Adapted from{" "}
            <a href="https://sketchfab.com/3d-models/earth-8k-7d4d3a2df14c4b60a2b2e3546653f94a">Earth 8K</a> by ADITYA 3D
            {" "}(<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>).
          </p>
        </div>
      </div>
    </footer>
  );
}
