"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookButton } from "@/components/Booking";
import { nav } from "@/lib/site";

const bookClass =
  "btn-lift h-11 items-center justify-center bg-gold px-4 text-sm font-medium tracking-wide text-ink hover:bg-[#d4b56e]";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 md:h-[4.5rem] md:gap-3 md:px-8">
        <Link href="/" className="min-w-0 shrink" aria-label="MANAO, на главную">
          <Image
            src="/logo.jpg"
            alt="MANAO — Thai Food'n'Lounge"
            width={973}
            height={340}
            priority
            className="h-7 w-auto max-w-[8.5rem] md:h-10 md:max-w-none"
            style={{ width: "auto" }}
          />
        </Link>

        <nav className="ml-8 hidden items-center gap-7 md:flex" aria-label="Основная">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-sm tracking-wide ${pathname === item.href ? "text-gold" : "text-cream hover:text-gold"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-5">
          <BookButton className={`${bookClass} hidden sm:inline-flex`}>Забронировать стол</BookButton>
          <BookButton className={`${bookClass} inline-flex px-3 sm:hidden`}>Бронь</BookButton>
          <button
            type="button"
            className="btn-lift grid h-11 w-11 shrink-0 place-items-center border border-line text-cream md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden className="text-lg leading-none">
              {open ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-ink px-4 py-6 md:hidden">
          <nav className="flex flex-col" aria-label="Мобильная">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center border-b border-line text-lg text-cream"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div onClick={() => setOpen(false)}>
            <BookButton className={`${bookClass} mt-4 inline-flex w-full`}>Забронировать стол</BookButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
