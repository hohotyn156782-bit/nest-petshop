"use client";

import { useEffect } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "./cart-store";

export function CartDrawer() {
  const { items, open, setOpen, inc, dec, remove, total, count, clear } = useCart();

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") setOpen(false); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <>
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-forest/40 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        aria-label="Сумка"
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col border-l border-forest/15 bg-bone shadow-2xl transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex items-center justify-between border-b border-forest/15 px-6 py-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">
              Сумка
            </p>
            <p className="font-display text-2xl font-medium">
              {count} {count === 1 ? "позиция" : count >= 2 && count <= 4 ? "позиции" : "позиций"}
            </p>
          </div>
          <button
            type="button"
            aria-label="Закрыть"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 place-items-center border border-forest/20 hover:bg-forest hover:text-bone"
          >
            <X size={16} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="text-7xl">🛍️</p>
                <p className="mt-6 font-display text-xl font-medium">Сумка пустая</p>
                <p className="mt-2 text-sm text-forest/60">
                  Добавьте товары — сразу посчитаем доставку.
                </p>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-forest/10">
              {items.map((i, idx) => (
                <li key={i.id} className="flex items-center gap-4 py-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center border border-forest/20 bg-bone-2/40 text-2xl">
                    🐾
                  </span>
                  <div className="flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-forest/50">
                      / 0{idx + 1}
                    </p>
                    <p className="mt-0.5 font-display text-base font-medium leading-tight">
                      {i.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-forest/60">
                      {i.price.toLocaleString("ru")} ₽
                    </p>
                  </div>
                  <div className="flex items-center gap-1 border border-forest/20">
                    <button type="button" onClick={() => dec(i.id)} aria-label="Меньше" className="grid h-8 w-8 place-items-center hover:bg-forest hover:text-bone">
                      <Minus size={12} />
                    </button>
                    <span className="w-6 text-center font-mono text-xs">{i.qty}</span>
                    <button type="button" onClick={() => inc(i.id)} aria-label="Больше" className="grid h-8 w-8 place-items-center hover:bg-forest hover:text-bone">
                      <Plus size={12} />
                    </button>
                  </div>
                  <button type="button" onClick={() => remove(i.id)} aria-label="Удалить" className="grid h-9 w-9 place-items-center text-forest/50 hover:text-terra">
                    <Trash2 size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-forest/15 bg-bone-2/40 p-6">
          <dl className="space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between">
              <dt className="uppercase tracking-widest text-forest/50">Подытог</dt>
              <dd>{total.toLocaleString("ru")} ₽</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="uppercase tracking-widest text-forest/50">Доставка</dt>
              <dd>{total > 2000 ? "Бесплатно" : "350 ₽"}</dd>
            </div>
          </dl>
          <div className="mt-4 flex items-center justify-between border-t border-forest/15 pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">
              Итого
            </span>
            <span className="font-display text-3xl font-medium">
              {(total + (total > 2000 || total === 0 ? 0 : 350)).toLocaleString("ru")} ₽
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            className="mt-5 w-full bg-forest py-4 font-mono text-[11px] uppercase tracking-widest text-bone transition-colors hover:bg-terra disabled:opacity-40"
          >
            Оформить заказ
          </button>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="mt-2 w-full py-2 font-mono text-[10px] uppercase tracking-widest text-forest/50 hover:text-terra"
            >
              Очистить
            </button>
          )}
        </footer>
      </aside>
    </>
  );
}
