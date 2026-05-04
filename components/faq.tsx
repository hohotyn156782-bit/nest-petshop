"use client";

import { Plus } from "lucide-react";
import { faqs } from "@/data/products";

export function Faq() {
  return (
    <section id="faq" className="relative bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-6 border-t border-forest/20 pt-10">
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">§08</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-forest/70">
              FAQ
            </p>
            <p className="mt-6 max-w-xs text-sm text-forest/70">
              Не нашли ответа? Telegram-чат @nestcare. Среднее время ответа — 4 минуты, 24/7.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-9">
            <h2 className="font-display text-[10vw] font-medium leading-[0.92] tracking-tight sm:text-7xl lg:text-[100px]">
              Если коротко —
              <br />
              <span className="italic text-terra">да.</span>
            </h2>

            <ul className="mt-12 divide-y divide-forest/15 border-y border-forest/15">
              {faqs.map((f, idx) => (
                <li key={f.q}>
                  <details className="group py-6">
                    <summary className="flex items-start justify-between gap-6">
                      <span className="flex items-baseline gap-6">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/40">
                          / 0{idx + 1}
                        </span>
                        <span className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
                          {f.q}
                        </span>
                      </span>
                      <span className="mt-2 grid h-9 w-9 shrink-0 place-items-center border border-forest/30 transition-transform group-open:rotate-45">
                        <Plus size={14} />
                      </span>
                    </summary>
                    <p className="mt-5 max-w-3xl pl-[80px] text-base leading-relaxed text-forest/75">
                      {f.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
