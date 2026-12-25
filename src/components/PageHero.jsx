function PageHero({ label, aside, title, intro, children }) {
  return (
    <section className="border-b border-line pt-18 pb-16">
      <div className="mb-6 flex flex-wrap justify-between gap-4 font-display text-lg">
        <span className="text-lime">{label}</span>
        {aside}
      </div>
      <h1 className="max-w-[1000px] font-display text-[length:clamp(44px,9vw,88px)] font-bold leading-[0.98] tracking-[-0.035em]">
        {title}
      </h1>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
        <p className="flex-[0_1_560px] text-lg leading-[1.55] text-body">{intro}</p>
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}

export default PageHero;