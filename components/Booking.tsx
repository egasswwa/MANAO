"use client";

import { createContext, useContext, useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";

type BookingContextValue = {
  openBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const countries = [
  { id: "am", name: "Армения", dial: "+374", groups: [2, 3, 3] },
  { id: "az", name: "Азербайджан", dial: "+994", groups: [2, 3, 2, 2] },
  { id: "by", name: "Беларусь", dial: "+375", groups: [2, 3, 2, 2] },
  { id: "kz", name: "Казахстан", dial: "+7", groups: [3, 3, 2, 2] },
  { id: "kg", name: "Кыргызстан", dial: "+996", groups: [3, 3, 3] },
  { id: "md", name: "Молдова", dial: "+373", groups: [2, 3, 3] },
  { id: "ru", name: "Россия", dial: "+7", groups: [3, 3, 2, 2] },
  { id: "tj", name: "Таджикистан", dial: "+992", groups: [2, 3, 4] },
  { id: "tm", name: "Туркменистан", dial: "+993", groups: [2, 3, 3] },
  { id: "uz", name: "Узбекистан", dial: "+998", groups: [2, 3, 2, 2] },
] as const;

type CountryId = (typeof countries)[number]["id"];

export function useBooking() {
  const value = useContext(BookingContext);
  if (!value) throw new Error("useBooking must be used within BookingProvider");
  return value;
}

type Field = "name" | "phone" | "date" | "time" | "guests" | "consent";

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function countryById(id: CountryId) {
  return countries.find((country) => country.id === id) ?? countries[2];
}

function maxDigits(groups: readonly number[]) {
  return groups.reduce((sum, size) => sum + size, 0);
}

function formatNational(digits: string, groups: readonly number[]) {
  const clean = digits.slice(0, maxDigits(groups));
  if (!clean) return "";
  let index = 0;
  const parts: string[] = [];
  for (const size of groups) {
    if (index >= clean.length) break;
    parts.push(clean.slice(index, index + size));
    index += size;
  }
  const [first, ...rest] = parts;
  return rest.length ? `(${first}) ${rest.join("-")}` : `(${first}`;
}

function placeholderFor(groups: readonly number[]) {
  const zeros = groups.map((size) => "0".repeat(size));
  const [first, ...rest] = zeros;
  return `(${first}) ${rest.join("-")}`;
}

function displayDate(iso: string) {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return "";
  return `${day}-${month}-${year}`;
}

function maskDate(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
}

function isoFromText(text: string) {
  const match = text.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (!match) return "";
  const [, day, month, year] = match;
  const iso = `${year}-${month}-${day}`;
  const parsed = new Date(`${iso}T12:00:00`);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== Number(year) ||
    parsed.getMonth() + 1 !== Number(month) ||
    parsed.getDate() !== Number(day)
  ) {
    return "";
  }
  return iso;
}

function maskTime(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
}

function validTime(value: string) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function crescent(cx: number, cy: number, radius: number) {
  const inner = radius * 0.72;
  const shift = radius * 0.42;
  return `M${cx - radius},${cy} a${radius},${radius} 0 1,0 ${radius * 2},0 a${radius},${radius} 0 1,0 ${-radius * 2},0 M${cx + shift - inner},${cy} a${inner},${inner} 0 1,0 ${inner * 2},0 a${inner},${inner} 0 1,0 ${-inner * 2},0`;
}

function Flag({ id }: { id: CountryId }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-white/40"
      aria-hidden
    >
      {id === "am" ? (
        <>
          <rect width="30" height="6.67" fill="#D90012" />
          <rect y="6.67" width="30" height="6.66" fill="#0033A0" />
          <rect y="13.33" width="30" height="6.67" fill="#F2A800" />
        </>
      ) : null}
      {id === "az" ? (
        <>
          <rect width="30" height="6.67" fill="#00B5E2" />
          <rect y="6.67" width="30" height="6.66" fill="#EF3340" />
          <rect y="13.33" width="30" height="6.67" fill="#509E2F" />
          <path fill="#fff" fillRule="evenodd" d={crescent(13.2, 10, 2.4)} />
          <polygon points="17.2,8.3 17.7,9.7 19.2,9.7 18,10.6 18.4,12 17.2,11.1 16,12 16.4,10.6 15.2,9.7 16.7,9.7" fill="#fff" />
        </>
      ) : null}
      {id === "by" ? (
        <>
          <rect width="30" height="13.4" fill="#C8313E" />
          <rect y="13.4" width="30" height="6.6" fill="#4AA657" />
          <rect width="5" height="20" fill="#C8313E" />
          <rect x="1" width="3" height="20" fill="#fff" />
          <g fill="#C8313E">
            <rect x="1.7" y="0.6" width="1.6" height="1.6" />
            <rect x="1.7" y="3.4" width="1.6" height="1.6" />
            <rect x="1.7" y="6.2" width="1.6" height="1.6" />
            <rect x="1.7" y="9" width="1.6" height="1.6" />
            <rect x="1.7" y="11.8" width="1.6" height="1.6" />
            <rect x="1.7" y="14.6" width="1.6" height="1.6" />
            <rect x="1.7" y="17.4" width="1.6" height="1.6" />
          </g>
        </>
      ) : null}
      {id === "kz" ? (
        <>
          <rect width="30" height="20" fill="#00AFCA" />
          <rect width="3" height="20" fill="#FEC50C" />
          <g stroke="#FEC50C" strokeWidth="0.7">
            <path d="M16 3.2v2.2M16 14.6v2.2M9.6 10H11.8M20.2 10h2.2M11.2 5.4l1.5 1.5M19.3 13.1l1.5 1.5M11.2 14.6l1.5-1.5M19.3 6.9l1.5-1.5" />
          </g>
          <circle cx="16" cy="10" r="3" fill="#FEC50C" />
        </>
      ) : null}
      {id === "kg" ? (
        <>
          <rect width="30" height="20" fill="#E8112D" />
          <circle cx="15" cy="10" r="6" fill="#FFEF00" />
          <circle cx="15" cy="10" r="3.1" fill="#E8112D" />
          <circle cx="15" cy="10" r="1.5" fill="none" stroke="#FFEF00" strokeWidth="0.55" />
          <path d="M15 7.4v5.2M12.4 10h5.2" stroke="#FFEF00" strokeWidth="0.45" />
        </>
      ) : null}
      {id === "md" ? (
        <>
          <rect width="10" height="20" fill="#003DA5" />
          <rect x="10" width="10" height="20" fill="#FFD200" />
          <rect x="20" width="10" height="20" fill="#CC092F" />
          <path d="M15 6.4l2.1 1.1v2.5c0 1.7-2.1 2.9-2.1 2.9s-2.1-1.2-2.1-2.9V7.5z" fill="#8C2F39" />
        </>
      ) : null}
      {id === "ru" ? (
        <>
          <rect width="30" height="6.67" fill="#fff" />
          <rect y="6.67" width="30" height="6.66" fill="#0039A6" />
          <rect y="13.33" width="30" height="6.67" fill="#D52B1E" />
        </>
      ) : null}
      {id === "tj" ? (
        <>
          <rect width="30" height="5" fill="#CC0000" />
          <rect y="5" width="30" height="10" fill="#fff" />
          <rect y="15" width="30" height="5" fill="#006600" />
          <polygon points="15,7.2 15.7,8.6 17.2,8.7 16.1,9.6 16.5,11.1 15,10.3 13.5,11.1 13.9,9.6 12.8,8.7 14.3,8.6" fill="#F8C300" />
          <path d="M12.6 12.2h4.8l-.6 1.5h-3.6z" fill="#F8C300" />
        </>
      ) : null}
      {id === "tm" ? (
        <>
          <rect width="30" height="20" fill="#009639" />
          <rect x="2" width="5.2" height="20" fill="#D22630" />
          <g fill="#F4C430">
            <circle cx="4.6" cy="2.4" r="0.7" />
            <circle cx="4.6" cy="6.2" r="0.7" />
            <circle cx="4.6" cy="10" r="0.7" />
            <circle cx="4.6" cy="13.8" r="0.7" />
            <circle cx="4.6" cy="17.6" r="0.7" />
          </g>
          <path fill="#fff" fillRule="evenodd" d={crescent(17.5, 8.2, 3)} />
          <g fill="#fff">
            <circle cx="21.4" cy="5.2" r="0.45" />
            <circle cx="22.6" cy="6.4" r="0.45" />
            <circle cx="23.2" cy="8" r="0.45" />
            <circle cx="22.6" cy="9.6" r="0.45" />
            <circle cx="21.4" cy="10.8" r="0.45" />
          </g>
        </>
      ) : null}
      {id === "uz" ? (
        <>
          <rect width="30" height="6.2" fill="#0099B5" />
          <rect y="6.2" width="30" height="0.7" fill="#CE1126" />
          <rect y="6.9" width="30" height="6.2" fill="#fff" />
          <rect y="13.1" width="30" height="0.7" fill="#CE1126" />
          <rect y="13.8" width="30" height="6.2" fill="#1EB53A" />
          <path fill="#fff" fillRule="evenodd" d={crescent(8.2, 3.2, 1.7)} />
          <g fill="#fff">
            <circle cx="11.4" cy="2.2" r="0.35" />
            <circle cx="12.4" cy="2.6" r="0.35" />
            <circle cx="13.2" cy="3.3" r="0.35" />
            <circle cx="12.4" cy="4" r="0.35" />
            <circle cx="11.4" cy="4.4" r="0.35" />
          </g>
        </>
      ) : null}
    </svg>
  );
}

export function BookButton({
  className,
  children = "Забронировать стол",
}: {
  className?: string;
  children?: ReactNode;
}) {
  const { openBooking } = useBooking();
  return (
    <button type="button" onClick={openBooking} className={className}>
      {children}
    </button>
  );
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <BookingContext.Provider value={{ openBooking: () => setOpen(true) }}>
      {children}
      {open ? <BookingModal onClose={() => setOpen(false)} /> : null}
    </BookingContext.Provider>
  );
}

function BookingModal({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [name, setName] = useState("");
  const [countryId, setCountryId] = useState<CountryId>("by");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [dialOpen, setDialOpen] = useState(false);
  const [dateText, setDateText] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const country = countryById(countryId);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSendError("");
    const next: Partial<Record<Field, string>> = {};
    if (name.trim().length < 2) next.name = "Введите имя";
    if (phoneDigits.length !== maxDigits(country.groups)) next.phone = "Введите телефон";
    const isoDate = isoFromText(dateText);
    if (!isoDate || isoDate < todayISO()) next.date = "Введите дату, не раньше сегодня";
    if (!validTime(time)) next.time = "Введите время";
    if (guests < 1 || guests > 30) next.guests = "Укажите число гостей от 1 до 30";
    if (!consent) next.consent = "Нужно согласие с политикой";
    setErrors(next);
    if (Object.keys(next).length > 0 || sending) return;
    setSending(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: `${country.dial}${phoneDigits}`,
          date: isoDate,
          time,
          guests,
        }),
      });
      if (!response.ok) {
        setSendError("Не удалось отправить заявку. Позвоните в ресторан.");
        return;
      }
      setSubmitted(true);
    } catch {
      setSendError("Не удалось отправить заявку. Позвоните в ресторан.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:items-center">
      <button type="button" aria-label="Закрыть" className="absolute inset-0 bg-black/75" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative my-auto flex max-h-[calc(100dvh-2rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] w-full max-w-lg flex-col overflow-y-auto rounded-2xl border border-white/20 bg-ink px-6 py-8 sm:px-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="min-w-0 font-display text-4xl break-words text-cream">
            {submitted ? "Заявка отправлена" : "Бронирование стола"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="btn-lift grid h-11 w-11 shrink-0 place-items-center border border-line text-cream"
            aria-label="Закрыть окно"
          >
            <span aria-hidden className="text-xl leading-none">
              ×
            </span>
          </button>
        </div>

        {submitted ? (
          <p className="mt-8 text-base leading-7 text-muted">
            Заявка ушла администратору. Он перезвонит, чтобы подтвердить бронь.
          </p>
        ) : (
          <form className="mt-6 flex flex-col" onSubmit={submit} noValidate>
            <p className="text-center font-display text-xl leading-8 text-cream">
              Забронировать стол в MANAO легко: выберите дату, время и количество гостей в форме бронирования.
            </p>
            <p className="mt-6 text-center text-sm leading-7 text-cream/90">
              Внимание, если вы опаздываете, пожалуйста, уведомьте администратора по номеру +375 29-125-44-77. Бронь
              стола держится 20 минут.
            </p>

            <label className="mt-8 block">
              <span className="text-sm text-cream/80">Ваше имя</span>
              <input
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={lineClass}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? <span className="mt-2 block text-sm text-gold">{errors.name}</span> : null}
            </label>

            <div className="mt-8">
              <div className="flex items-center gap-3 border-b border-white/45 pb-2">
                <div className="relative">
                  <button
                    type="button"
                    className="flex items-center gap-2 text-cream"
                    aria-expanded={dialOpen}
                    aria-haspopup="listbox"
                    aria-label={`Страна: ${country.name}`}
                    onClick={() => setDialOpen((value) => !value)}
                  >
                    <Flag id={country.id} />
                    <span>{country.dial}</span>
                    <span aria-hidden className="text-xs">
                      ▾
                    </span>
                  </button>
                  {dialOpen ? (
                    <ul
                      role="listbox"
                      className="absolute top-full left-0 z-10 mt-2 max-h-60 w-[min(16rem,calc(100vw-3rem))] overflow-auto rounded-md border border-line bg-ink py-1 shadow-lg"
                    >
                      {countries.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={item.id === countryId}
                            className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-cream hover:bg-white/5"
                            onClick={() => {
                              setCountryId(item.id);
                              setPhoneDigits((digits) => digits.slice(0, maxDigits(item.groups)));
                              setDialOpen(false);
                            }}
                          >
                            <span className="flex-1">{item.name}</span>
                            <span className="flex items-center gap-1.5 text-muted">
                              <Flag id={item.id} />
                              {item.dial}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="numeric"
                  value={formatNational(phoneDigits, country.groups)}
                  placeholder={placeholderFor(country.groups)}
                  onChange={(event) => setPhoneDigits(event.target.value.replace(/\D/g, ""))}
                  className="w-full bg-transparent text-base text-cream outline-none placeholder:text-white/35"
                  aria-invalid={Boolean(errors.phone)}
                />
              </div>
              {errors.phone ? <span className="mt-2 block text-sm text-gold">{errors.phone}</span> : null}
            </div>

            <label className="mt-8 block">
              <span className="text-sm text-cream/80">Время:</span>
              <div className="relative border-b border-white/45">
                <input
                  name="time"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="чч:мм"
                  value={time}
                  onChange={(event) => setTime(maskTime(event.target.value))}
                  aria-invalid={Boolean(errors.time)}
                  className="h-12 w-full bg-transparent pr-12 text-base text-cream outline-none placeholder:text-white/35"
                />
                <span className="pointer-events-none absolute top-0 right-0 grid h-12 w-12 place-items-center text-cream">
                  <ClockIcon />
                </span>
                <input
                  type="time"
                  tabIndex={-1}
                  aria-label="Открыть выбор времени"
                  value={validTime(time) ? time : ""}
                  onChange={(event) => {
                    if (event.target.value) setTime(event.target.value);
                  }}
                  className="absolute top-0 right-0 h-12 w-12 cursor-pointer opacity-0"
                />
              </div>
              {errors.time ? <span className="mt-2 block text-sm text-gold">{errors.time}</span> : null}
            </label>

            <div className="mt-8">
              <span className="text-sm text-cream/80">Дата:</span>
              <div className="relative border-b border-white/45">
                <input
                  name="date"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="дд-мм-гггг"
                  value={dateText}
                  onChange={(event) => setDateText(maskDate(event.target.value))}
                  aria-label="Дата"
                  aria-invalid={Boolean(errors.date)}
                  className="h-12 w-full bg-transparent pr-12 text-base text-cream outline-none placeholder:text-white/35"
                />
                <span className="pointer-events-none absolute top-0 right-0 grid h-12 w-12 place-items-center text-cream">
                  <CalendarIcon />
                </span>
                <input
                  type="date"
                  tabIndex={-1}
                  min={todayISO()}
                  aria-label="Открыть календарь"
                  value={(() => {
                    const iso = isoFromText(dateText);
                    return iso && iso >= todayISO() ? iso : "";
                  })()}
                  onChange={(event) => {
                    if (event.target.value) setDateText(displayDate(event.target.value));
                  }}
                  className="absolute top-0 right-0 h-12 w-12 cursor-pointer opacity-0"
                />
              </div>
              {errors.date ? <span className="mt-2 block text-sm text-gold">{errors.date}</span> : null}
            </div>

            <div className="mt-8">
              <span className="text-sm text-cream/80">Гостей:</span>
              <div className="mt-3 flex items-center gap-4 border-b border-white/45 pb-3">
                <button
                  type="button"
                  className="btn-lift grid h-11 w-11 place-items-center text-lg text-cream"
                  aria-label="Меньше гостей"
                  onClick={() => setGuests((value) => Math.max(1, value - 1))}
                >
                  −
                </button>
                <input
                  inputMode="numeric"
                  aria-label="Число гостей"
                  value={String(guests)}
                  onChange={(event) => {
                    const digits = event.target.value.replace(/\D/g, "").slice(0, 2);
                    if (!digits) return;
                    setGuests(Math.min(30, Math.max(1, Number(digits))));
                  }}
                  className="w-12 bg-transparent text-center text-base text-cream outline-none"
                />
                <button
                  type="button"
                  className="btn-lift grid h-11 w-11 place-items-center text-lg text-cream"
                  aria-label="Больше гостей"
                  onClick={() => setGuests((value) => Math.min(30, value + 1))}
                >
                  +
                </button>
              </div>
              {errors.guests ? <span className="mt-2 block text-sm text-gold">{errors.guests}</span> : null}
            </div>

            <label className="mt-8 flex items-start gap-3 text-sm leading-6 text-cream">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                className="mt-1 h-5 w-5 shrink-0"
              />
              <span>
                Соглашаюсь с{" "}
                <Link href="/privacy" onClick={onClose} className="text-gold underline underline-offset-4">
                  политикой конфиденциальности
                </Link>
              </span>
            </label>
            {errors.consent ? <p className="mt-2 text-sm text-gold">{errors.consent}</p> : null}
            {sendError ? <p className="mt-4 text-center text-sm text-gold">{sendError}</p> : null}

            <button
              type="submit"
              disabled={sending}
              style={{ borderRadius: "1rem" }}
              className="btn-lift mx-auto mt-10 inline-flex h-12 items-center justify-center border border-cream/80 px-8 text-sm text-cream disabled:opacity-60"
            >
              {sending ? "Отправляем…" : "Забронировать стол"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const lineClass =
  "w-full border-0 border-b border-white/45 bg-transparent py-3 text-base text-cream outline-none focus:border-cream";

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 8v4.5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
