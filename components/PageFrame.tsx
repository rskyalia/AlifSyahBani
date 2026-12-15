import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

type Scene = "orbit" | "galaxy" | "terrain" | "eclipse" | "atlas";

export default function PageFrame({ scene, children }: { scene: Scene; children: ReactNode }) {
  return (
    <div className="page-frame" data-scene={scene}>
      <div className="page-sky" aria-hidden="true" />
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
