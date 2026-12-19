import type { ReactNode } from "react";
import Footer from "./Footer";

type Scene = "orbit" | "galaxy" | "terrain" | "eclipse" | "atlas";

export default function PageFrame({ scene, children }: { scene: Scene; children: ReactNode }) {
  return (
    <div className="page-frame" data-scene={scene}>
      {children}
      <Footer />
    </div>
  );
}
