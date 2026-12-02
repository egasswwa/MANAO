import Link from "next/link";

export function MenuTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
      <div className="grid items-stretch gap-8 md:grid-cols-2">
        <div
          className="min-h-72 bg-[#14110e] bg-cover bg-center"
          style={{ backgroundImage: "url(/images/menu-teaser.jpg)" }}
          role="img"
          aria-label="Фото меню появится позже"
        />
        <div className="flex flex-col justify-center">
          <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Карта</p>
          <h2 className="mt-4 font-display text-5xl text-cream">Меню</h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted">Описание скоро появится</p>
        </div>
      </div>
      <Link
        href="/menu"
        className="btn-lift mt-10 inline-flex h-12 items-center justify-center border border-gold/70 px-6 text-sm tracking-wide text-cream hover:border-gold hover:text-gold"
      >
        Меню
      </Link>
    </section>
  );
}
