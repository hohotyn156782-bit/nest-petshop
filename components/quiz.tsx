"use client";

import { useState } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";

type Step = { q: string; options: { label: string; emoji: string; key: string }[] };

const steps: Step[] = [
  {
    q: "Кто живёт у вас дома?",
    options: [
      { label: "Собака", emoji: "🐕", key: "dog" },
      { label: "Кошка", emoji: "🐈", key: "cat" },
      { label: "Другой", emoji: "🦜", key: "other" },
    ],
  },
  {
    q: "Сколько питомцу лет?",
    options: [
      { label: "До года", emoji: "🍼", key: "puppy" },
      { label: "1–7 лет", emoji: "⚡", key: "adult" },
      { label: "Старше 7", emoji: "🧓", key: "senior" },
    ],
  },
  {
    q: "Образ жизни?",
    options: [
      { label: "Активный", emoji: "🏃", key: "active" },
      { label: "Спокойный", emoji: "😌", key: "calm" },
      { label: "Привередливый", emoji: "🤨", key: "picky" },
    ],
  },
  {
    q: "Особые потребности?",
    options: [
      { label: "Чувствительный ЖКТ", emoji: "🌿", key: "sensitive" },
      { label: "Контроль веса", emoji: "⚖️", key: "weight" },
      { label: "Без ограничений", emoji: "✨", key: "none" },
    ],
  },
];

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const done = step >= steps.length;
  const progress = (Math.min(step, steps.length) / steps.length) * 100;
  const current = steps[step];

  function pick(key: string) {
    setAnswers((a) => [...a, key]);
    setStep((s) => s + 1);
  }
  function reset() { setStep(0); setAnswers([]); }

  return (
    <section id="quiz" className="relative bg-bone-2/40 py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">§05</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-forest/70">
              Подбор корма
            </p>
            <h2 className="mt-6 font-display text-5xl font-medium leading-[0.92] tracking-tight">
              60 секунд —
              <br />
              <span className="italic text-terra">три рекомендации.</span>
            </h2>
            <p className="mt-6 max-w-xs text-sm text-forest/70">
              4 вопроса, ответ — корма с пометками от ветврача и расчётом стоимости на месяц.
              Бесплатно, без регистрации.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-9">
            <div className="border border-forest/20 bg-bone p-8 sm:p-10">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">
                <span>Шаг {Math.min(step + 1, steps.length)}/{steps.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="mt-3 h-px bg-forest/15">
                <div
                  className="h-px bg-terra transition-[width] duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {!done && current ? (
                <>
                  <h3 className="mt-10 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                    {current.q}
                  </h3>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {current.options.map((o) => (
                      <button
                        key={o.key}
                        type="button"
                        onClick={() => pick(o.key)}
                        className="group flex h-40 flex-col justify-between border border-forest/20 p-5 text-left transition-all duration-300 hover:border-terra hover:bg-terra/5"
                      >
                        <span className="text-4xl">{o.emoji}</span>
                        <span className="font-display text-xl font-medium">{o.label}</span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="mt-10">
                  <span className="inline-block bg-moss/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-moss">
                    Готово
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-medium tracking-tight">
                    Три корма по вашему профилю
                  </h3>
                  <ul className="mt-8 divide-y divide-forest/15 border-y border-forest/15">
                    {[
                      { name: "Royal Origin · Lamb & Rice", note: "Чувствительный ЖКТ", price: "от 4 290 ₽" },
                      { name: "Petite Cuisine · Salmon", note: "Привередливые едоки", price: "от 3 990 ₽" },
                      { name: "PAWS Lab · Active Performance", note: "Высокий белок", price: "от 4 590 ₽" },
                    ].map((r, i) => (
                      <li
                        key={r.name}
                        className="grid grid-cols-12 items-center gap-3 py-5 transition-colors hover:bg-bone-2/40"
                      >
                        <span className="col-span-2 font-mono text-[10px] uppercase tracking-widest text-forest/50">
                          / 0{i + 1}
                        </span>
                        <div className="col-span-7">
                          <p className="font-display text-lg font-medium">{r.name}</p>
                          <p className="text-sm text-forest/60">{r.note}</p>
                        </div>
                        <span className="col-span-3 text-right font-mono text-sm font-semibold">
                          {r.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="#shop"
                      className="inline-flex items-center gap-3 bg-forest px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-bone hover:bg-terra"
                    >
                      В каталог <ArrowRight size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-3 border border-forest/30 px-6 py-3 font-mono text-[11px] uppercase tracking-widest hover:bg-forest/5"
                    >
                      <RefreshCw size={12} /> Заново
                    </button>
                  </div>
                  {answers.length > 0 && (
                    <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-forest/40">
                      Профиль: {answers.join(" · ")}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
