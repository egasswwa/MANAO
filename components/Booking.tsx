"use client";

import { createContext, useContext, useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";

type BookingContextValue = {
  openBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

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
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [consent, setConsent] = useState(false);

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

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    if (name.trim().length < 2) next.name = "Введите имя";
    if (phone.replace(/\D/g, "").length < 7) next.phone = "Введите телефон";
    if (!date || date < todayISO()) next.date = "Выберите дату, не раньше сегодня";
    if (!time) next.time = "Выберите время";
    const guestCount = Number.parseInt(guests, 10);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 30) {
      next.guests = "Укажите число гостей от 1 до 30";
    }
    if (!consent) next.consent = "Нужно согласие с политикой";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Закрыть"
        className="absolute inset-0 bg-black/75"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[100dvh] w-full flex-col overflow-y-auto border border-line bg-ink px-5 py-6 sm:max-h-[90dvh] sm:max-w-lg sm:rounded-sm sm:px-8 sm:py-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Бронь</p>
            <h2 id={titleId} className="mt-2 font-display text-4xl text-cream">
              {submitted ? "Заявка отмечена" : "Забронировать стол"}
            </h2>
          </div>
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
            Сейчас бронь остаётся только в этом окне и никуда не отправляется. Когда подключим приём заявок,
            администратор сможет перезвонить.
          </p>
        ) : (
          <form className="mt-8 flex flex-col gap-4" onSubmit={submit} noValidate>
            <Field label="Имя" error={errors.name}>
              <input
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.name)}
              />
            </Field>
            <Field label="Телефон" error={errors.phone}>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.phone)}
              />
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Дата" error={errors.date}>
                <input
                  name="date"
                  type="date"
                  min={todayISO()}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className={inputClass}
                  aria-invalid={Boolean(errors.date)}
                />
              </Field>
              <Field label="Время" error={errors.time}>
                <input
                  name="time"
                  type="time"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  className={inputClass}
                  aria-invalid={Boolean(errors.time)}
                />
              </Field>
            </div>
            <Field label="Количество гостей" error={errors.guests}>
              <input
                name="guests"
                type="number"
                min={1}
                max={30}
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className={inputClass}
                aria-invalid={Boolean(errors.guests)}
              />
            </Field>
            <div>
              <label className="flex items-start gap-3 text-sm leading-6 text-cream">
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
            </div>
            <button
              type="submit"
              className="btn-lift mt-2 inline-flex h-12 items-center justify-center bg-gold px-6 text-sm font-medium tracking-wide text-ink hover:bg-[#d4b56e]"
            >
              Отправить
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const inputClass =
  "h-12 w-full border border-line bg-transparent px-3 text-base text-cream outline-none focus:border-gold";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm text-muted">
      <span>{label}</span>
      <span className="mt-2 block">{children}</span>
      {error ? <span className="mt-2 block text-gold">{error}</span> : null}
    </label>
  );
}
