import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты",
};

export default function ContactsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
      <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Витебск</p>
      <h1 className="mt-4 font-display text-5xl text-cream md:text-7xl">Контакты</h1>
    </div>
  );
}
