"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/cn";

const filters = ["Все", "Корм", "Аксессуары", "Игрушки", "Дом", "Амуниция", "Аквариумистика"];
const sorts = ["Хиты", "Новинки", "Цена ↑", "Цена ↓"];

export function Shop() {
  const [active, setActive] = useState("Все");
  const [sort, setSort] = useState("Хиты");

  let list = active === "Все" ? products : products.filter((p) => p.category === active);
  if (sort === "Цена ↑") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "Цена ↓") list = [...list].sort((a, b) => b.price - a.price);

  return (
    <section id="shop" className="relative bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-6 border-t border-forest/20 pt-10">
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">§03</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-forest/70">
              Магазин
            </p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="font-display text-[10vw] font-medium leading-[0.92] tracking-tight sm:text-7xl lg:text-[100px]">
              Витрина
              <br />
              <span className="italic text-terra">сезона.</span>
            </h2>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-12 flex flex-col gap-4 border-y border-forest/15 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={cn(
                  "border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors",
                  active === f
                    ? "border-forest bg-forest text-bone"
                    : "border-forest/20 text-forest/70 hover:border-forest hover:text-forest",
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">
              Сортировка
            </span>
            <div className="flex gap-1">
              {sorts.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSort(s)}
                  className={cn(
                    "px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors",
                    sort === s ? "bg-forest text-bone" : "text-forest/60 hover:text-terra",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px bg-forest/15 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.id} p={p} idx={i} />
          ))}
        </div>

        {list.length === 0 && (
          <p className="mt-12 text-center font-mono text-sm text-forest/50">Тут пока пусто.</p>
        )}

        <p className="mt-8 text-right font-mono text-[10px] uppercase tracking-widest text-forest/50">
          Показано {list.length} из {products.length}
        </p>
      </div>
    </section>
  );
}
