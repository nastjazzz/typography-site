const steps = [
  { title: "Заявка", text: "Оставляете контакт и описание задачи" },
  { title: "Обсуждение и макет", text: "Уточняем детали, предлагаем варианты, готовим макет" },
  { title: "Производство", text: "Запускаем тираж, контролируем качество" },
  { title: "Доставка", text: "Упаковываем и отправляем в любую точку России" },
];

export function HowWeWork() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase text-foreground">
        Как работаем
      </h2>

      <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex flex-col gap-3 lg:px-6 lg:first:pl-0">
            {/* линия-коннектор */}
            <span
              aria-hidden="true"
              className="hidden lg:absolute lg:top-6 lg:-left-px lg:h-0.5 lg:w-6"
              style={{ background: "var(--line)" }}
            />
            <div className="flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-md border-[1.5px] font-display text-xl font-semibold"
                style={{ borderColor: "var(--line-strong)", background: "var(--card)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-semibold text-foreground">{step.title}</h3>
            </div>
            <p className="max-w-56 text-sm leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
