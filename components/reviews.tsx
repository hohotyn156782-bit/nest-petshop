"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "@/data/products";

export function Reviews() {
  const [i, setI] = useState(0);
  const r = reviews[i];

  function next() { setI((p) => (p + 1) % reviews.length); }
  function prev() { setI((p) => (p - 1 + reviews.length) % reviews.length); }

  return (
    <section className="relative bg-bone-2/40 py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">§07</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-forest/70">
              Хвостатые отзывы
            </p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-display text-[10vw] font-medium leading-[0.92] tracking-tight sm:text-7xl lg:text-[100px]">
                Им
                <br />
                <span className="italic text-terra">понравилось.</span>
              </h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Назад"
                  className="grid h-12 w-12 place-items-center border border-forest hover:bg-forest hover:text-bone"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Вперёд"
                  className="grid h-12 w-12 place-items-center border border-forest hover:bg-forest hover:text-bone"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-6">
          <article className="col-span-12 border-t border-forest/20 pt-8 lg:col-span-8">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">
              <span>Отзыв №{String(i + 1).padStart(2, "0")} из {reviews.length}</span>
              <span className="h-px flex-1 bg-forest/20" />
              <span className="flex gap-0.5 text-terra">
                {Array.from({ length: r.rating }).map((_, idx) => (
                  <Star key={idx} size={12} fill="currentColor" />
                ))}
              </span>
            </div>
            <p className="mt-8 font-display text-3xl font-medium leading-snug tracking-tight sm:text-4xl">
              «{r.text}»
            </p>
            <div className="mt-10 flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center border border-forest/20 bg-bone text-3xl">
                {r.petPhoto}
              </div>
              <div>
                <p className="font-display text-lg font-medium">{r.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-forest/55">
                  {r.pet}
                </p>
              </div>
            </div>
          </article>

          <div className="col-span-12 grid gap-px bg-forest/15 lg:col-span-4 lg:grid-cols-1">
            {reviews.map((rev, idx) => (
              <button
                key={rev.name}
                type="button"
                onClick={() => setI(idx)}
                className={`flex items-center gap-3 bg-bone p-4 text-left transition-colors ${idx === i ? "bg-bone-2" : "hover:bg-bone-2/60"}`}
              >
                <span className="grid h-10 w-10 place-items-center border border-forest/20 text-xl">
                  {rev.petPhoto}
                </span>
                <div className="flex-1">
                  <p className="font-display text-sm font-medium">{rev.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-forest/55">
                    {rev.pet}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-terra">★ {rev.rating}.0</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
