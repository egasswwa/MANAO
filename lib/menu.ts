import { cacheLife } from "next/cache";
import { menuCatalog } from "@/lib/menu-data";

export const categories = [
  { id: "snacks", name: "Закуски" },
  { id: "salads", name: "Салаты" },
  { id: "soups", name: "Супы" },
  { id: "curry", name: "Карри" },
  { id: "stirfry", name: "Стир-фрай" },
  { id: "burgers", name: "Бургеры" },
  { id: "noodles", name: "Лапша и рис" },
] as const;

export type CategoryName = (typeof categories)[number]["name"];

export type MenuLine = {
  label: string;
  portion: string;
  price: string;
};

export type MenuItem = {
  category: CategoryName;
  name: string;
  description: string;
  price: string;
  portion: string;
  order: number;
  spicy?: boolean;
  vegan?: boolean;
  variants?: MenuLine[];
  addons?: MenuLine[];
};

type SheetCell = { v?: unknown; f?: unknown } | null;

const FIELD_BY_HEADER: Record<string, string> = {
  категория: "category",
  название: "name",
  описание: "description",
  цена: "price",
  порция: "portion",
  порядок: "order",
  показывать: "visible",
};

function cellText(cell: SheetCell): string {
  if (!cell) return "";
  if (cell.f != null && String(cell.f).trim() !== "") return String(cell.f).trim();
  if (cell.v == null) return "";
  return String(cell.v).trim();
}

function canonicalCategory(value: string): CategoryName | null {
  const normalized = value.trim().toLowerCase();
  return categories.find((category) => category.name.toLowerCase() === normalized)?.name ?? null;
}

function isHidden(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return ["нет", "no", "false", "0", "скрыто"].includes(normalized);
}

export function parseGviz(payload: string): MenuItem[] {
  const start = payload.indexOf("{");
  const end = payload.lastIndexOf("}");
  if (start < 0 || end <= start) return [];

  const data = JSON.parse(payload.slice(start, end + 1)) as {
    status?: string;
    table?: { cols?: { label?: string }[]; rows?: { c?: SheetCell[] }[] };
  };

  if (data.status && data.status !== "ok") return [];

  const labels = (data.table?.cols ?? []).map((column) => (column.label ?? "").trim().toLowerCase());
  const items: MenuItem[] = [];

  for (const row of data.table?.rows ?? []) {
    const record: Record<string, string> = {};
    labels.forEach((label, index) => {
      const field = FIELD_BY_HEADER[label];
      if (!field) return;
      record[field] = cellText(row.c?.[index] ?? null);
    });

    const category = canonicalCategory(record.category ?? "");
    const name = (record.name ?? "").trim();
    if (!category || !name || isHidden(record.visible ?? "")) continue;

    const order = Number.parseFloat(record.order ?? "");
    items.push({
      category,
      name,
      description: record.description ?? "",
      price: record.price ?? "",
      portion: record.portion ?? "",
      order: Number.isFinite(order) ? order : Number.MAX_SAFE_INTEGER,
    });
  }

  return items.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "ru"));
}

export async function getMenu(): Promise<{ connected: boolean; items: MenuItem[] }> {
  "use cache";
  cacheLife({ revalidate: 120 });

  const id = process.env.GOOGLE_SHEET_ID?.trim();
  if (!id) return { connected: false, items: menuCatalog };

  try {
    const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(id)}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent("Menu")}`;
    const response = await fetch(url);
    if (!response.ok) return { connected: true, items: [] };
    return { connected: true, items: parseGviz(await response.text()) };
  } catch {
    return { connected: true, items: [] };
  }
}
