"use client";

import { Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-forest pt-24 pb-8 text-bone lg:pt-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
              Подписка
            </p>
            <h2 className="mt-3 font-display text-[10vw] font-medium leading-[0.92] tracking-tight sm:text-7xl lg:text-[110px]">
              Письмо
              <br />
              <span className="italic text-terra">раз в две недели.</span>
            </h2>
            <p className="mt-6 max-w-md text-bone/70">
              Свежий выпуск журнала, скидки до публикации и приглашение в закрытые ивенты.
              Без спама. Отписка одним кликом.
            </p>
            <form
              className="mt-8 flex max-w-md items-center border border-bone/30 bg-bone/5 p-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                inputMode="email"
                required
                placeholder="hi@example.com"
                className="flex-1 bg-transparent px-3 py-2 text-bone placeholder:text-bone/40 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-terra px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-bone hover:bg-terra-2"
              >
                <Send size={14} /> Подписаться
              </button>
            </form>
          </div>

          <div className="col-span-12 grid grid-cols-2 gap-10 lg:col-span-5 lg:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">
                Магазин
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="#shop" className="hover:text-terra">Витрина</a></li>
                <li><a href="#categories" className="hover:text-terra">Категории</a></li>
                <li><a href="#shop" className="hover:text-terra">Бренды</a></li>
                <li><a href="#shop" className="hover:text-terra">Скидки</a></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">
                Сервисы
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li><a href="#services" className="hover:text-terra">Груминг</a></li>
                <li><a href="#services" className="hover:text-terra">Доставка</a></li>
                <li><a href="#services" className="hover:text-terra">Ветеринар</a></li>
                <li><a href="#services" className="hover:text-terra">Зоо-отель</a></li>
              </ul>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/40">
                Контакты
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>+7 800 555-12-34</li>
                <li>hello@nest.shop</li>
                <li>Москва · Санкт-Петербург</li>
                <li>10:00 — 22:00</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Big logo */}
        <div className="mt-24 select-none border-t border-bone/15 pt-8">
          <p className="font-display text-[28vw] font-medium leading-[0.85] tracking-tighter text-bone/[0.07]">
            NEST.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-bone/15 pt-6 font-mono text-[10px] uppercase tracking-widest text-bone/50 sm:flex-row sm:items-center">
          <p>© 2026 NEST · Любим всех зверей одинаково</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-terra">Политика</a>
            <a href="#" className="hover:text-terra">Оферта</a>
            <a href="#" className="hover:text-terra">Telegram</a>
            <a href="#" className="hover:text-terra">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
