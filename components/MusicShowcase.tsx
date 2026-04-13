"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { tracks } from "@/data/site-content";

export function MusicShowcase() {
  const audioRefs = useRef<Array<HTMLAudioElement | null>>([]);
  const [activeTrack, setActiveTrack] = useState<number | null>(null);

  const toggleTrack = async (index: number) => {
    const selectedAudio = audioRefs.current[index];
    if (!selectedAudio) {
      return;
    }

    if (activeTrack !== null && activeTrack !== index) {
      const previousAudio = audioRefs.current[activeTrack];
      previousAudio?.pause();
      if (previousAudio) {
        previousAudio.currentTime = 0;
      }
    }

    if (selectedAudio.paused) {
      await selectedAudio.play();
      setActiveTrack(index);
      return;
    }

    selectedAudio.pause();
    setActiveTrack(null);
  };

  return (
    <section id="music" className="section-shell">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading
          eyebrow="Music showcase"
          title="Local tracks, shaped into a calm custom player."
          description="These tracks are pulled from your project files and presented in a clean interface that feels like part of the brand instead of a generic embed."
        />

        <div className="grid gap-6 xl:grid-cols-2">
          {tracks.map((track, index) => (
            <article
              key={track.title}
              className="glass-panel flex flex-col gap-6 overflow-hidden p-5 sm:flex-row sm:items-center sm:p-6"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-[1.5rem] sm:w-44">
                <Image
                  src={track.coverSrc}
                  alt={`${track.title} cover art`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 176px"
                />
              </div>

              <div className="flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-accent-soft)]">
                      {track.chapter}
                    </p>
                    <h3 className="mt-3 text-2xl text-white">{track.title}</h3>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-[var(--color-text-muted)]">
                    {track.duration}
                  </span>
                </div>

                <p className="mt-4 max-w-xl text-base leading-8 text-[var(--color-text-muted)]">
                  {track.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => void toggleTrack(index)}
                    className="button-primary min-w-32 justify-center"
                  >
                    {activeTrack === index ? "Pause" : "Play Track"}
                  </button>
                  <audio
                    ref={(element) => {
                      audioRefs.current[index] = element;
                    }}
                    src={track.audioSrc}
                    preload="metadata"
                    onEnded={() => setActiveTrack((current) => (current === index ? null : current))}
                    className="hidden"
                  />
                  <span className="text-sm text-[var(--color-text-muted)]">
                    Local file ready for inline playback
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
