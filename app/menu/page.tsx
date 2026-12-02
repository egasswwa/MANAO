import type { Metadata } from "next";
import { MenuBoard } from "@/components/MenuBoard";
import { getMenu } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Меню",
};

export default async function MenuPage() {
  const menu = await getMenu();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
      <p className="text-[11px] tracking-[0.28em] text-gold uppercase">Карта</p>
      <h1 className="mt-4 font-display text-5xl text-cream md:text-7xl">Меню</h1>
      <p className="mt-4 max-w-xl text-muted">Закуски, салаты, супы, карри, стир-фрай, бургеры, лапша и рис.</p>
      <div className="mt-8">
        <MenuBoard items={menu.items} />
      </div>
    </div>
  );
}
