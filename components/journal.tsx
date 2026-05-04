import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    no: "01",
    cat: "Питание",
    title: "Зачем читать состав корма с конца",
    lead: "Маркетинговое слово «премиум» ничего не значит — а вот порядок ингредиентов на упаковке расскажет всё. Разбираем 6 примеров.",
    read: "7 мин",
    swatch: "#c95b3d",
    glyph: "🥩",
  },
  {
    no: "02",
    cat: "Поведение",
    title: "Кошка дерёт диван: 4 рабочих стратегии",
    lead: "Не наказание, не пульверизатор. Что советует поведенческий ветврач, когда пушистый соулмейт превращает мебель в проект.",
    read: "5 мин",
    swatch: "#6f8c5a",
    glyph: "🐈",
  },
  {
    no: "03",
    cat: "Здоровье",
    title: "Когда «он просто старый» — это симптом",
    lead: "10 признаков у питомцев старше 7 лет, которые мы привыкли списывать на возраст. На самом деле — повод дойти до клиники.",
    read: "8 мин",
    swatch: "#d3a679",
    glyph: "🩺",
  },
];

export function Journal() {
  return (
    <section id="journal" className="relative bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-6 border-t border-forest/20 pt-10">
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">§06</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-forest/70">
              Журнал NEST
            </p>
            <p className="mt-6 max-w-xs text-sm text-forest/70">
              Раз в две недели выпускаем материал о здоровье, поведении и питании. Никаких
              рекламных текстов про «лучший в мире» — только проверенное.
            </p>
            <a
              href="#"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest hover:text-terra"
            >
              Все статьи →
            </a>
          </div>

          <div className="col-span-12 grid gap-px bg-forest/15 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
            {articles.map((a) => (
              <article
                key={a.no}
                className="group flex flex-col bg-bone p-6 transition-colors duration-500 hover:bg-bone-2/60 sm:p-8"
              >
                <div
                  className="relative mb-6 flex h-44 items-center justify-center overflow-hidden"
                  style={{ background: a.swatch + "33" }}
                >
                  <span className="text-[90px] leading-none drop-shadow transition-transform duration-700 group-hover:scale-110">
                    {a.glyph}
                  </span>
                  <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest text-forest/70">
                    №{a.no}
                  </span>
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-forest/55">
                  <span>{a.cat}</span>
                  <span>{a.read}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-medium leading-tight tracking-tight">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-forest/70">{a.lead}</p>
                <a
                  href="#"
                  className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] uppercase tracking-widest text-forest hover:text-terra"
                >
                  Читать <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
