"use client";

import { useRef } from "react";
import confetti from "canvas-confetti";
import { Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "./cart-store";

export function ProductCard({ p, idx }: { p: Product; idx: number }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const { add } = useCart();

  function onAdd() {
    add({ id: p.id, title: p.title, price: p.price });
    const btn = btnRef.current;
    if (btn) {
      const r = btn.getBoundingClientRect();
      confetti({
        particleCount: 50,
        spread: 60,
        startVelocity: 30,
        origin: {
          x: (r.left + r.width / 2) / window.innerWidth,
          y: (r.top + r.height / 2) / window.innerHeight,
        },
        colors: ["#c95b3d", "#1f2d24", "#6f8c5a", "#d3a679"],
        scalar: 0.85,
      });
    }
  }

  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  return (
    <article className="group flex flex-col border border-forest/15 bg-bone transition-colors hover:border-forest">
      <div
        className="relative aspect-[5/4] overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${p.swatch} 0%, ${p.swatch}77 100%)` }}
      >
        <div className="absolute inset-0 grid place-items-center text-[120px] leading-none drop-shadow-md transition-transform duration-700 group-hover:scale-110">
          {p.glyph}
        </div>
        <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-bone/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-forest backdrop-blur-sm">
          <span>FIG. {String(idx + 1).padStart(2, "0")}</span>
          <span>{p.pet}</span>
        </div>
        {p.badge && (
          <span className="absolute bottom-3 left-3 bg-forest px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-bone">
            {p.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute bottom-3 right-3 bg-terra px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-bone">
            −{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest/55">
          {p.brand} · {p.category}
        </p>
        <h3 className="mt-2 font-display text-xl font-medium leading-tight">
          {p.title}
        </h3>

        <div className="mt-auto flex items-end justify-between pt-6">
          <div>
            <p className="font-display text-2xl font-medium">
              {p.price.toLocaleString("ru")} <span className="text-base">₽</span>
            </p>
            {p.oldPrice && (
              <p className="font-mono text-[11px] text-forest/40 line-through">
                {p.oldPrice.toLocaleString("ru")} ₽
              </p>
            )}
          </div>
          <button
            ref={btnRef}
            type="button"
            onClick={onAdd}
            aria-label="В сумку"
            className="grid h-11 w-11 place-items-center border border-forest text-forest transition-all duration-300 hover:bg-terra hover:text-bone hover:rotate-90 hover:border-terra"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
