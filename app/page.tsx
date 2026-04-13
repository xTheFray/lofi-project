import { AboutSection } from "@/components/AboutSection";
import { FeaturedExperience } from "@/components/FeaturedExperience";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { MusicShowcase } from "@/components/MusicShowcase";
import { ScriptureSpotlight } from "@/components/ScriptureSpotlight";
import { VisualGallery } from "@/components/VisualGallery";

const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "Scripture", href: "#scripture" },
  { label: "Music", href: "#music" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-20 h-80 w-80 rounded-full bg-[var(--color-accent)]/20 blur-3xl" />
        <div className="absolute right-[-8%] top-[24rem] h-[28rem] w-[28rem] rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <header className="fixed inset-x-0 top-0 z-30 px-5 py-4 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/20 px-5 py-3 backdrop-blur-xl">
          <a href="#top" className="text-sm uppercase tracking-[0.35em] text-white">
            Lofi Project
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-[var(--color-text-muted)] transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#music" className="button-secondary hidden min-w-32 justify-center sm:inline-flex">
            Listen
          </a>
        </div>
      </header>

      <div id="top" />
      <HeroSection />
      <FeaturedExperience />
      <ScriptureSpotlight />
      <MusicShowcase />
      <VisualGallery />
      <AboutSection />
      <FooterSection />
    </main>
  );
}
