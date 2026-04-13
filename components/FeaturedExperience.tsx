import { SectionHeading } from "@/components/SectionHeading";
import { featuredExperiences } from "@/data/site-content";

export function FeaturedExperience() {
  return (
    <section id="experience" className="section-shell">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading
          eyebrow="Featured experience"
          title="A listening world built for reflection, not distraction."
          description="Each part of the experience is designed to feel immersive, peaceful, and biblically rooted, giving visitors more than a playlist to sit with."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredExperiences.map((item, index) => (
            <article
              key={item.title}
              className="feature-card group min-h-[260px] rounded-[2rem] p-7"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="mb-10 inline-flex rounded-full border border-[var(--color-accent-soft)]/30 bg-[var(--color-accent-soft)]/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-[var(--color-accent-soft)]">
                {item.accent}
              </div>
              <h3 className="text-2xl text-white">{item.title}</h3>
              <p className="mt-4 text-base leading-8 text-[var(--color-text-muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
