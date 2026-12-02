export function HomeHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-end overflow-hidden md:min-h-[calc(100svh-4.5rem)]">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/hero.png)" }}
      />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(196,163,90,0.18),transparent_55%)]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/35" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-24 pb-16 md:px-8 md:pb-24">
        <h1 className="font-display text-6xl leading-none text-cream sm:text-7xl md:text-8xl">MANAO</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted">Описание скоро появится</p>
      </div>
    </section>
  );
}
