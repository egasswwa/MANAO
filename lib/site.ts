export const nav = [
  { href: "/", label: "О нас" },
  { href: "/menu", label: "Меню" },
  { href: "/contacts", label: "Контакты" },
] as const;

export const site = {
  name: "MANAO",
  tagline: "Thai Food'n'Lounge",
  city: "Витебск",
  address: "улица Ленина, 46, Витебск",
  phoneDisplay: "+375 (29) 125-44-77",
  phoneHref: "tel:+375291254477",
  hoursNote: 'На данный момент у нас "ТЕСТОВЫЙ РЕЖИМ"\nи время работы:',
  hours: [
    "Понедельник-Четверг: 12:00 - 24:00;",
    "Пятница: 12:00 - 24:00;",
    "Суббота: 15:00 - 24:00;",
    "Воскресенье: 15:00 - 24:00;",
  ],
  socials: [
    { name: "Instagram", href: "" },
    { name: "Telegram", href: "" },
  ],
  legal: {
    entity: "—",
    address: "—",
    unp: "—",
  },
} as const;
