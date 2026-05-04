"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    function onMove(e: MouseEvent) {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el!.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el!.style.setProperty("--mx", x.toFixed(3));
        el!.style.setProperty("--my", y.toFixed(3));
      });
    }
    el.addEventListener("mousemove", onMove);
    return () => { el.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="top" ref={ref} className="relative pt-28 pb-12 lg:pt-40 lg:pb-20">
      {/* Editorial top strip */}
      <div className="mx-auto mb-12 max-w-[1500px] border-y border-forest/20 px-5 py-3 lg:px-8">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-forest/70">
          <span>Том · 06 · Весна 2026</span>
          <span className="hidden sm:inline">Издаётся для тех, у кого дома кто-то ждёт</span>
          <span>№ 4 · 90 ₽</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          {/* Eyebrow */}
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-forest/60">
              Главная тема номера — забота, которая выглядит просто, но работает с первого дня.
            </p>
            <div className="editorial-rule mt-6 text-forest/40" />
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-forest/50">
              · 01 — Магазин<br />
              · 02 — Сервисы<br />
              · 03 — Журнал<br />
              · 04 — Гарантии
            </p>
          </div>

          {/* Headline */}
          <div className="col-span-12 lg:col-span-9">
            <h1 className="font-display text-[15vw] font-medium leading-[0.86] tracking-[-0.04em] sm:text-[120px] lg:text-[180px] xl:text-[220px]">
              Дом —
              <br />
              это <span className="italic text-terra">кто-то</span>,
              <br />
              кто ждёт.
            </h1>
          </div>

          {/* Lead paragraph */}
          <div className="col-span-12 lg:col-span-5 lg:col-start-3">
            <p className="font-display text-2xl leading-snug text-forest/85 sm:text-3xl">
              Зоомагазин нового формата. Корм без сюрпризов в составе, амуниция,
              которой пользуешься годами, и сервисы, которые закрывают всё
              остальное — груминг, ветеринар, доставка за 2 часа.
            </p>
          </div>

          {/* Hero visual */}
          <div className="col-span-12 lg:col-span-4">
            <div
              className="relative aspect-[4/5] overflow-hidden bg-forest"
              style={{ transform: "translate3d(calc(var(--mx,0)*-10px), calc(var(--my,0)*-6px), 0)" }}
            >
              <div className="absolute inset-0 grid place-items-center text-[260px] leading-none drop-shadow-2xl">
                🐈‍⬛
              </div>
              <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-bone/90 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-forest">
                <span>FIG. 01</span>
                <span>Полночь, мейн-кун, 5 лет</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-bone/90 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-forest">
                <span>NEST · CAT EDITION</span>
                <span>↗ Кошки</span>
              </div>
            </div>
          </div>

          {/* CTAs and numbers */}
          <div className="col-span-12 lg:col-span-9 lg:col-start-3">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#shop"
                  className="group inline-flex items-center gap-3 bg-forest px-6 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-bone transition-colors hover:bg-terra"
                >
                  Открыть магазин
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-3 border border-forest px-6 py-4 font-mono text-[11px] uppercase tracking-[0.22em] hover:bg-forest hover:text-bone"
                >
                  Сервисы и услуги
                </a>
              </div>

              <dl className="flex gap-10 font-display">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-forest/50">Доставка</dt>
                  <dd className="text-3xl font-medium">2 ч.</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-forest/50">Оценка</dt>
                  <dd className="text-3xl font-medium">4.9 ★</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-forest/50">Базы</dt>
                  <dd className="text-3xl font-medium">142К</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-forest/20 py-4">
        <div className="marquee-track flex gap-10 whitespace-nowrap font-display text-2xl font-medium text-forest sm:text-3xl">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex shrink-0 items-center gap-10">
              <span>Корм без зерна</span>
              <span className="text-terra">/</span>
              <span>Натуральная амуниция</span>
              <span className="text-terra">/</span>
              <span>Груминг с уважением</span>
              <span className="text-terra">/</span>
              <span>Ветеринар 24/7</span>
              <span className="text-terra">/</span>
              <span>Доставка день в день</span>
              <span className="text-terra">/</span>
              <span>Зоо-отель с верандой</span>
              <span className="text-terra">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
