import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <Link href="/" aria-label="MANAO, на главную">
            <Image
              src="/logo.jpg"
              alt="MANAO — Thai Food'n'Lounge"
              width={973}
              height={340}
              className="h-8 w-auto"
              style={{ width: "auto" }}
            />
          </Link>
          <p className="mt-4 text-sm text-muted">Тайская кухня в Витебске</p>
        </div>

        <nav className="flex flex-col gap-3" aria-label="Подвал">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-cream hover:text-gold">
              {item.label}
            </Link>
          ))}
          <Link href="/privacy" className="text-sm text-cream hover:text-gold">
            Политика конфиденциальности
          </Link>
        </nav>

        <div>
          <div className="flex gap-4">
            {site.socials.map((social) =>
              social.href ? (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-sm tracking-wide text-gold hover:text-cream"
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.name}
                </a>
              ) : (
                <span key={social.name} className="text-sm tracking-wide text-muted">
                  {social.name}
                </span>
              ),
            )}
          </div>
          <dl className="mt-6 space-y-2 text-sm text-muted">
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 text-cream/80">Наименование</dt>
              <dd>{site.legal.entity}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 text-cream/80">Юр. адрес</dt>
              <dd>{site.legal.address}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 text-cream/80">УНП</dt>
              <dd>{site.legal.unp}</dd>
            </div>
          </dl>
        </div>
      </div>
    </footer>
  );
}
