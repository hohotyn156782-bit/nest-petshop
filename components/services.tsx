"use client";

import { useEffect, useRef } from "react";
import { Scissors, Truck, Stethoscope, Home as HomeIcon } from "lucide-react";
import { services } from "@/data/products";

const iconMap = { scissors: Scissors, truck: Truck, stethoscope: Stethoscope, home: HomeIcon } as const;

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const root = sectionRef.current;
      if (!root) return;
      ctx = gsap.context(() => {
        const cards = root.querySelectorAll<HTMLElement>("[data-svc-card]");
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 80, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power2.out",
              delay: i * 0.05,
              scrollTrigger: { trigger: card, start: "top 85%" },
            },
          );
        });
      }, root);
    })();
    return () => { cancelled = true; if (ctx) ctx.revert(); };
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative bg-forest py-24 text-bone lg:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">§04</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-bone/70">
              Сервисы
            </p>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="font-display text-[10vw] font-medium leading-[0.92] tracking-tight sm:text-7xl lg:text-[100px]">
              Не только
              <br />
              <span className="italic text-terra">магазин.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg text-bone/70">
              Сервисная экосистема внутри одного приложения. Грумер, который знает имя вашей
              собаки. Ветврач на связи в 3 ночи. И курьер с ведром мисок.
            </p>
          </div>
        </div>

        <ol className="mt-16 divide-y divide-bone/15 border-y border-bone/15">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon as keyof typeof iconMap];
            return (
              <li
                key={s.title}
                data-svc-card
                className="group relative grid grid-cols-12 items-center gap-6 px-1 py-10 transition-colors duration-500 hover:bg-forest-2"
              >
                <span className="col-span-2 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/50">
                  / 0{i + 1}
                </span>
                <div className="col-span-12 sm:col-span-4">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center border border-bone/30 text-terra transition-colors group-hover:bg-terra group-hover:text-bone">
                      <Icon size={22} />
                    </span>
                    <h3 className="font-display text-3xl font-medium tracking-tight">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <p className="col-span-12 max-w-md text-bone/70 sm:col-span-4">
                  {s.desc}
                </p>
                <div className="col-span-12 grid grid-cols-2 gap-3 text-right sm:col-span-2">
                  <div className="text-left">
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-bone/40">
                      Цена
                    </dt>
                    <dd className="text-sm font-semibold">{s.price}</dd>
                  </div>
                  <div className="text-left">
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-bone/40">
                      Время
                    </dt>
                    <dd className="text-sm font-semibold">{s.duration}</dd>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
