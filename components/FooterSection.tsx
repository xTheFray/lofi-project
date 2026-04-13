import Image from "next/image";
import { socials } from "@/data/site-content";

export function FooterSection() {
  return (
    <footer className="section-shell pb-10 pt-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12">
                <Image
                  src="/media/lofi-logo.png"
                  alt="Lofi Project logo"
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-accent-soft)]">
                  Final invitation
                </p>
                <h2 className="mt-2 text-3xl text-white sm:text-4xl">
                  Stay in the room a little longer.
                </h2>
              </div>
            </div>

            <p className="mt-6 text-base leading-8 text-[var(--color-text-muted)] sm:text-lg">
              Listen, reflect, and keep close to what is true. Social links are ready as
              placeholders until your final profiles and platforms are set.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a className="button-primary" href="#music">
                Start Listening
              </a>
              <a className="button-secondary" href="mailto:hello@lofiproject.example">
                Contact the Project
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="rounded-full border border-white/10 bg-black/20 px-4 py-3 text-sm uppercase tracking-[0.25em] text-[var(--color-text-muted)] transition hover:border-[var(--color-accent)]/60 hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
