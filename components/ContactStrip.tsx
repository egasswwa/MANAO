import { site } from "@/lib/site";

export function ContactStrip() {
  return (
    <section className="border-t border-line" aria-label="Контакты">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
        <div>
          <h2 className="font-display text-5xl text-cream italic md:text-6xl">Contact us</h2>
          <p className="mt-8 text-lg text-cream">{site.address}</p>
          <p className="mt-8 max-w-md leading-7 whitespace-pre-line text-cream">{site.hoursNote}</p>
          <ul className="mt-6 space-y-1 text-cream">
            {site.hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <a href={site.phoneHref} className="mt-8 inline-block text-lg text-cream hover:text-gold">
            {site.phoneDisplay}
          </a>
          <div className="mt-8 flex gap-3">
            <span
              className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold"
              aria-label="Instagram"
              title="Instagram"
            >
              <InstagramIcon />
            </span>
            <a
              href={site.phoneHref}
              className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold hover:border-gold hover:text-cream"
              aria-label={`Позвонить ${site.phoneDisplay}`}
            >
              <PhoneIcon />
            </a>
          </div>
        </div>

        <div className="flex min-h-72 items-center justify-center border border-line bg-[#14110e] px-6 text-center text-lg text-muted md:min-h-[28rem]">
          Умная карта скоро появится
        </div>
      </div>
    </section>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8.2 4.8c.4-.9 1.5-1.3 2.4-.8l1.3.7c.7.4 1 1.3.7 2.1l-.6 1.5a1.4 1.4 0 0 0 .3 1.5l2 2c.4.4 1 .5 1.5.3l1.5-.6c.8-.3 1.7 0 2.1.7l.7 1.3c.5.9.1 2-.8 2.4l-1.2.5c-1 .4-2.1.3-3.1-.3a18 18 0 0 1-7.2-7.2c-.6-1-.7-2.1-.3-3.1l.5-1.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
