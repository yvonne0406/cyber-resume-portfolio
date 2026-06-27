function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-8 max-w-3xl sm:mb-10">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-cyber-yellow shadow-yellow" />
        <p className="rounded border border-cyber-line bg-cyber-deep/60 px-3 py-1 font-display text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-cyber-cyan sm:text-xs sm:tracking-[0.24em]">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-cyber-text sm:text-4xl">
        {title}
      </h2>
      <div className="neon-line mt-4 w-28" />
      {description ? (
        <p className="mt-4 text-sm leading-7 text-cyber-muted sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}

export default SectionTitle;
