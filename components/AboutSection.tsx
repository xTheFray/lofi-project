import { SectionHeading } from "@/components/SectionHeading";
import { aboutParagraphs } from "@/data/site-content";

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="About the project"
          title="Peaceful beats with a biblical center of gravity."
          description="The copy here is meant to feel poetic, clear, and artist-led rather than institutional."
        />

        <div className="glass-panel p-8 sm:p-10">
          <div className="space-y-6 text-lg leading-8 text-[var(--color-text-muted)]">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
