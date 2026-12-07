const items = [
  {
    title: "Помогаем с макетом",
    text: "Можно прийти с идеей — доработаем концепцию и предложим варианты",
  },
  {
    title: "Нестандартные задачи",
    text: "Если нужного товара нет в стандартном списке, найдём производство и организуем",
  },
  {
    title: "Быстро и в срок",
    text: "Срочные заказы от 1 дня, работаем с жёсткими дедлайнами",
  },
  {
    title: "Доставка по России",
    text: "Отправляем в любой регион, включая удалённые направления",
  },
];

export function WhyUs() {
  return (
    <section className="bg-surface-alt">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase text-foreground">
          Почему нам доверяют
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* широкий блок с крупной цифрой */}
          <div
            className="flex flex-col justify-between gap-6 rounded-md border p-8 sm:col-span-2"
            style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
          >
            <span className="font-display text-6xl font-semibold leading-none text-red-text">
              20+
            </span>
            <div>
              <h3 className="font-semibold text-foreground">Лет опыта</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Работали с Центробанком РФ, крупными банками и страховыми
                компаниями
              </p>
            </div>
          </div>

          {items.map((item, i) => (
            <div
              key={item.title}
              className="flex flex-col justify-between gap-6 rounded-md border p-6"
              style={{
                borderColor: "var(--line)",
                background: "var(--card)",
                // асимметрия: разные высоты блоков через разный паддинг
                paddingTop: i % 2 === 0 ? 24 : 40,
              }}
            >
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
