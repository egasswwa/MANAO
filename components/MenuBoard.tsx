import { categories, type MenuItem, type MenuLine } from "@/lib/menu";

export function MenuBoard({ items }: { items: MenuItem[] }) {
  const empty = items.length === 0;

  return (
    <div>
      <div className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-30 -mx-4 border-b border-line bg-ink/95 px-4 backdrop-blur md:top-[calc(4.5rem+env(safe-area-inset-top))] md:mx-0 md:px-0">
        <nav className="flex touch-pan-x gap-2 overflow-x-auto py-3" aria-label="Категории меню">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="btn-lift inline-flex h-11 shrink-0 items-center border border-line px-4 text-sm text-cream hover:border-gold hover:text-gold"
            >
              {category.name}
            </a>
          ))}
        </nav>
      </div>

      <div className={empty ? "mt-4" : ""}>
        {categories.map((category) => {
          const dishes = items.filter((item) => item.category === category.name);
          return (
            <section key={category.id} id={category.id} className="scroll-mt-[calc(9rem+env(safe-area-inset-top))] py-12 md:py-16">
              <h2 className="font-display text-4xl break-words text-cream md:text-5xl">{category.name}</h2>
              {dishes.length === 0 ? (
                <p className="mt-6 text-muted">Меню скоро появится</p>
              ) : (
                <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                  {dishes.map((dish) => (
                    <li key={`${category.id}-${dish.name}`} className="flex flex-col">
                      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-[#100e0c] px-6 text-center">
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,163,90,0.28),transparent_62%)]"
                        />
                        <div className="relative">
                          <p className="font-display text-5xl tracking-wide text-cream md:text-6xl">MANAO</p>
                          <p className="mt-3 text-[11px] tracking-[0.22em] text-cream uppercase">Новое фото скоро появится.</p>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-1 flex-col">
                        {dish.spicy || dish.vegan ? (
                          <p className="mb-2 text-[11px] tracking-[0.16em] text-[#c56b3a] uppercase">
                            {[dish.spicy ? "Spicy" : "", dish.vegan ? "Vegan" : ""].filter(Boolean).join(" · ")}
                          </p>
                        ) : null}
                        <h3 className="text-[15px] leading-snug font-semibold tracking-[0.02em] break-words text-cream uppercase">{dish.name}</h3>
                        {dish.description ? <p className="mt-2 text-[13px] leading-relaxed text-[#c56b3a]">{dish.description}</p> : null}
                        {dish.variants?.length ? (
                          <ul className="mt-4 space-y-2">
                            {dish.variants.map((line) => (
                              <Line key={line.label} line={line} />
                            ))}
                          </ul>
                        ) : (
                          <div className="mt-auto pt-5">
                            {dish.portion ? <p className="text-xs text-muted">{dish.portion}</p> : null}
                            {dish.price ? <p className="mt-2 font-display text-2xl leading-none text-cream">{dish.price} р.</p> : null}
                          </div>
                        )}
                        {dish.addons?.length ? (
                          <div className="mt-4">
                            <p className="text-[11px] tracking-[0.16em] text-[#c56b3a] uppercase">Добавки</p>
                            <ul className="mt-2 space-y-2">
                              {dish.addons.map((line) => (
                                <Line key={line.label} line={line} prefix="+" />
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function Line({ line, prefix }: { line: MenuLine; prefix?: string }) {
  return (
    <li className="flex items-baseline justify-between gap-3 text-sm">
      <span className="text-[13px] leading-relaxed text-[#c56b3a]">
        {prefix ? `${prefix} ` : ""}
        {line.label}
        {line.portion ? <span className="ml-2 text-muted">{line.portion}</span> : null}
      </span>
      <span className="shrink-0 font-display text-xl leading-none text-cream">{line.price} р.</span>
    </li>
  );
}
