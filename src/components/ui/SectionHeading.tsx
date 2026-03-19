interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="mb-10 max-w-2xl space-y-3">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-semibold leading-tight text-text-primary md:text-[2rem]">{title}</h2>
      {description ? <p className="text-base text-text-secondary">{description}</p> : null}
    </header>
  );
}
