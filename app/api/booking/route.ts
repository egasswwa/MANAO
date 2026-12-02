import { NextResponse } from "next/server";

function todayInMinsk() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Minsk" }).format(new Date());
}

function oneLine(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/[\r\n\t]/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const data = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const name = oneLine(data.name, 80);
  const phone = oneLine(data.phone, 20);
  const date = oneLine(data.date, 10);
  const time = oneLine(data.time, 5);
  const guests = Number(data.guests);

  const phoneOk = /^\+\d{8,15}$/.test(phone);
  const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= todayInMinsk();
  const timeOk = /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
  const guestsOk = Number.isInteger(guests) && guests >= 1 && guests <= 30;

  if (name.length < 2 || !phoneOk || !dateOk || !timeOk || !guestsOk) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const text = [
    "Новая бронь MANAO",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Дата: ${date}`,
    `Время: ${time}`,
    `Гостей: ${guests}`,
  ].join("\n");

  const telegram = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });

  if (!telegram.ok) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
