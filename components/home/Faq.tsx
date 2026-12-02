"use client";

import { useState } from "react";

const items = [
  {
    question: "Как забронировать стол?",
    answer:
      "Вы можете забронировать стол онлайн через наш сайт, выбрав удобное время и дату. Также можно позвонить по нашему контактному номеру для бронирования.\n\nВнимание: если Вы опаздываете, пожалуйста, уведомьте администратора по номеру +375 (29) 125-44-77. Бронь стола держится 20 минут.",
  },
  {
    question: "Есть ли у вас ограничения по возрасту?",
    answer: "Ответ добавим позже",
  },
  {
    question: "Можно ли у вас курить обычные сигареты?",
    answer: "Ответ добавим позже",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] md:gap-14 md:px-8 md:py-24">
      <div
        className="min-h-80 bg-[#14110e] bg-cover bg-center md:min-h-[36rem]"
        style={{ backgroundImage: "url(/images/faq.jpg)" }}
        role="img"
        aria-label="Фото для блока вопросов появится позже"
      />
      <div>
        <h2 className="font-display text-6xl tracking-wide text-cream md:text-7xl">FAQ</h2>
        <ul className="mt-10 md:mt-16">
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <li key={item.question} className="border-b border-white/15">
                <button
                  type="button"
                  className="flex w-full items-center gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="flex-1 text-lg text-cream">{item.question}</span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/35 text-xl leading-none text-cream">
                    {isOpen ? "×" : "+"}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" aria-hidden={!isOpen}>
                    <p className="max-w-xl pb-6 text-sm leading-7 whitespace-pre-line text-muted">{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
