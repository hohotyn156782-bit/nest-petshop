"use client";

import { categories } from "@/data/products";
import { ArrowUpRight } from "lucide-react";

export function Categories() {
  return (
    <section id="categories" className="relative bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">§02</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-forest/70">
              Категории
            </p>
            <h2 className="mt-6 font-display text-5xl font-medium leading-[0.95] tracking-tight">
              Кто живёт у вас?
            </h2>
            <p className="mt-6 max-w-xs text-sm text-forest/70">
              Шесть направлений. От корма для овчарки до УФ-лампы для геккона. Внутри — около
              3 500 SKU и 80 проверенных брендов.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-9">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c, i) => (
                <li key={c.slug} className="group">
                  <a
                    href="#shop"
                    className="relative flex h-72 flex-col justify-between overflow-hidden border-r border-b border-forest/15 p-6 transition-colors duration-500 hover:bg-forest hover:text-bone"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-60">
                        / 0{i + 1}
                      </span>
                      <ArrowUpRight
                        size={20}
                        className="transition-transform duration-500 group-hover:rotate-45"
                      />
                    </div>

                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[140px] leading-none opacity-90 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100">
                      {c.emoji}
                    </div>

                    <div className="relative">
                      <h3 className="font-display text-3xl font-medium tracking-tight">
                        {c.title}
                      </h3>
                      <p className="mt-1 max-w-[240px] text-xs leading-relaxed opacity-70">
                        {c.desc}
                      </p>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-widest opacity-60">
                        {c.count.toLocaleString("ru")} товаров
                      </p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
