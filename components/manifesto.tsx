export function Manifesto() {
  return (
    <section className="relative bg-bone-2/50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest/50">
              §01
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-forest/70">
              Манифест
            </p>
          </div>

          <div className="col-span-12 lg:col-span-9">
            <h2 className="font-display text-[8vw] font-medium leading-[0.92] tracking-tight sm:text-7xl lg:text-[88px]">
              Мы не верим
              <br />
              в «питомцы — это <span className="italic text-terra">аксессуар</span>».
            </h2>

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-terra">
                  /1 Состав
                </p>
                <p className="mt-3 text-base leading-relaxed text-forest/80">
                  Если ингредиент нельзя выговорить — его нет на полке. На каждый
                  корм — отчёт лаборатории, доступный по QR.
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-terra">
                  /2 Возврат
                </p>
                <p className="mt-3 text-base leading-relaxed text-forest/80">
                  Корм не подошёл — возвращаем деньги. Даже за вскрытую упаковку.
                  В течение 14 дней. Без вопросов.
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-terra">
                  /3 Польза
                </p>
                <p className="mt-3 text-base leading-relaxed text-forest/80">
                  1% от каждой покупки — приютам. В прошлом году 4 200 000 ₽
                  отправили в фонды Москвы и Питера. Отчёты публикуем.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
