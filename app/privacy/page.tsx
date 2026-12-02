import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 md:px-8 md:py-20">
      <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Документ</p>
      <h1 className="mt-4 font-display text-5xl break-words text-cream md:text-6xl">Политика конфиденциальности</h1>
      <div className="mt-10 space-y-6 text-base leading-7 text-muted">
        <p>
          Оператор персональных данных: {site.legal.entity}. Юридический адрес: {site.legal.address}. УНП:{" "}
          {site.legal.unp}. Телефон: {site.phoneDisplay}.
        </p>
        <p>
          Политика составлена с учётом Закона Республики Беларусь «О защите персональных данных». Она объясняет, какие
          сведения может запросить сайт ресторана {site.name} и зачем.
        </p>
        <p>
          Форма «Забронировать стол» спрашивает имя, телефон, дату, время и количество гостей. После отправки эти
          сведения уходят администратору в Telegram, чтобы подтвердить бронь и связаться с гостем.
        </p>
        <p>
          Согласие даётся отдельным чекбоксом перед отправкой формы. Согласие можно отозвать, а также запросить доступ,
          уточнение или удаление данных, обратившись к оператору по телефону, указанному выше.
        </p>
        <p>Сайт не просит специальные категории персональных данных. Заявка на бронь передаётся администратору через Telegram.</p>
      </div>
    </div>
  );
}
