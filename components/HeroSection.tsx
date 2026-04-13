"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { heroContent } from "@/data/site-content";

export function HeroSection() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const syncVideoPreference = () => {
      setShowVideo(mediaQuery.matches);
    };

    syncVideoPreference();
    mediaQuery.addEventListener("change", syncVideoPreference);

    return () => mediaQuery.removeEventListener("change", syncVideoPreference);
  }, []);

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden px-5 pb-12 pt-24 sm:px-8 lg:px-12">
      {showVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/covers/james-1.jpg"
        >
          <source src="/media/hero/james-hero.mp4" type="video/mp4" />
        </video>
      ) : (
        <Image
          src="/media/gallery/rain-window.png"
          alt="Lofi Project hero backdrop"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      )}

      <div className="hero-vignette absolute inset-0" />
      <div className="hero-radial absolute inset-0" />
      <div className="hero-grid absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="max-w-3xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/25 px-4 py-2 backdrop-blur-md">
            <div className="relative h-8 w-8">
              <Image
                src="/media/lofi-logo.png"
                alt="Lofi Project logo"
                fill
                className="object-contain"
                sizes="32px"
              />
            </div>
            <span className="text-xs uppercase tracking-[0.3em] text-white/75">
              Lofi Project
            </span>
          </div>

          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-[var(--color-accent-soft)] sm:text-sm">
            {heroContent.eyebrow}
          </p>
          <h1 className="max-w-4xl text-5xl leading-[0.96] text-white sm:text-6xl lg:text-8xl">
            {heroContent.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-text-muted)] sm:text-xl">
            {heroContent.subtitle}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a className="button-primary" href={heroContent.primaryCta.href}>
              {heroContent.primaryCta.label}
            </a>
            <a className="button-secondary" href={heroContent.secondaryCta.href}>
              {heroContent.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-accent-soft)]">
            Tonight&apos;s atmosphere
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
            {heroContent.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[1.5rem] border border-white/10 bg-white/5 px-5 py-4"
              >
                <p className="text-2xl text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-[var(--color-text-muted)]">
            Peaceful beats, scripture-lit visuals, and a listening space designed for the hour
            when the mind finally gets quiet enough to hear again.
          </p>
        </div>
      </div>
    </section>
  );
}
