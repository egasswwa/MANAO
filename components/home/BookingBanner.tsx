import { BookButton } from "@/components/Booking";

export function BookingBanner() {
  return (
    <section className="relative flex min-h-[70svh] items-end overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/booking.jpg)" }}
      />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,163,90,0.16),transparent_60%)]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/45" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-24 pb-16 md:px-8 md:pb-24">
        <h2 className="max-w-3xl font-display text-5xl leading-[1.05] text-cream sm:text-6xl md:text-7xl">
          Забронировать стол онлайн
        </h2>
        <BookButton className="btn-lift mt-10 inline-flex h-12 items-center justify-center bg-gold px-6 text-sm font-medium tracking-wide text-ink hover:bg-[#d4b56e]">
          Забронировать стол
        </BookButton>
      </div>
    </section>
  );
}
