import Image from "next/image";
import PageFrame from "@/components/PageFrame";
import SectionHeader from "@/components/SectionHeader";
import { gallery } from "@/components/gallery.data";

export const metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <PageFrame scene="eclipse">
      <main className="shell pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <SectionHeader level="h1" title="Gallery" />
          </div>
          <div className="gallery">
            {gallery.map(({ title, image, alt, width, height, description, article, link }, index) => (
              <figure key={image}>
                <Image src={image} alt={alt} width={width} height={height}
                  sizes="(max-width: 767px) 90vw, (max-width: 1280px) 50vw, 670px"
                  loading={index < 2 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} />
                <figcaption>
                  <h2>{title}</h2>
                  <p className="description-muted leading-relaxed">{description}</p>
                  {article && (
                    <a className="text-link" href={article} target="_blank" rel="noopener noreferrer">{link}</a>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </main>
    </PageFrame>
  );
}
