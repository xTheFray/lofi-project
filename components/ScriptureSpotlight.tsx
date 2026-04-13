"use client";

import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { scriptureVerses } from "@/data/site-content";

export function ScriptureSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % scriptureVerses.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, []);

  const activeVerse = scriptureVerses[activeIndex];

  return (
    <section id="scripture" className="section-shell">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <SectionHeading
          eyebrow="Scripture spotlight"
          title="Truth at the center of the atmosphere."
          description="This centerpiece is built so featured verses can rotate over time without losing the calm, immersive feel of the page."
        />

        <div className="scripture-panel relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent" />
          <p className="text-sm uppercase tracking-[0.4em] text-[var(--color-accent-soft)]">
            Featured verse
          </p>
          <blockquote className="mt-8 max-w-3xl text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
            “{activeVerse.verse}”
          </blockquote>
          <p className="mt-8 text-lg text-[var(--color-accent)]">{activeVerse.reference}</p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-text-muted)]">
            {activeVerse.note}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {scriptureVerses.map((verse, index) => (
              <button
                key={verse.reference}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  index === activeIndex
                    ? "bg-[var(--color-accent)] text-slate-950"
                    : "bg-white/5 text-[var(--color-text-muted)] hover:bg-white/10 hover:text-white"
                }`}
              >
                {verse.reference}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
