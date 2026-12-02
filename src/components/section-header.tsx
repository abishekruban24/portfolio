interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
}: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/8 px-3 py-1 font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
        {eyebrow}
      </div>
      <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
        {heading}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
