import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { galleryItems } from "@/data/site-content";

export function VisualGallery() {
  return (
    <section id="gallery" className="section-shell">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading
          eyebrow="Visual gallery"
          title="A branded moodboard of glow, weather, and stillness."
          description="The gallery uses your local artwork and cover assets to make the site feel like a full creative universe instead of a one-page promo."
        />

        <div className="grid auto-rows-[240px] gap-6 md:grid-cols-2 xl:grid-cols-4">
          {galleryItems.map((item, index) => (
            <article
              key={item.title}
              className={`gallery-card group relative overflow-hidden rounded-[2rem] ${
                index === 0 ? "md:row-span-2 md:min-h-[510px]" : ""
              } ${index === 3 ? "xl:col-span-2" : ""}`}
            >
              {item.videoSrc ? (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={item.imageSrc}
                >
                  <source src={item.videoSrc} type="video/mp4" />
                </video>
              ) : (
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 1280px) 50vw, 25vw"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-accent-soft)]">
                  {item.tag}
                </p>
                <h3 className="mt-3 text-2xl text-white">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
