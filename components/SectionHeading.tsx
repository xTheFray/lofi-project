type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start";

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
      <span className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--color-accent-soft)]">
        {eyebrow}
      </span>
      <h2 className="max-w-3xl text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="text-base leading-8 text-[var(--color-text-muted)] sm:text-lg">
        {description}
      </p>
    </div>
  );
}
