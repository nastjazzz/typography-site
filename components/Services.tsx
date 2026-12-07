import {
  Shirt,
  Layers,
  Dumbbell,
  Coffee,
  ShoppingBag,
  BookOpen,
  Pen,
  PackageSearch,
} from "lucide-react";

const services = [
  { Icon: Shirt, title: "Футболки", desc: "Однотонные и с полноцветной печатью" },
  { Icon: Layers, title: "Толстовки и худи", desc: "Принт, вышивка, термопечать" },
  { Icon: Dumbbell, title: "Спортивная одежда", desc: "Экипировка команд и клубов" },
  { Icon: Coffee, title: "Кружки и посуда", desc: "Керамика, стекло, термокружки" },
  { Icon: ShoppingBag, title: "Шоперы и текстиль", desc: "Пошив под заказ и нанесение" },
  { Icon: BookOpen, title: "Блокноты и полиграфия", desc: "Конверты, папки, календари" },
  { Icon: Pen, title: "Ручки и сувениры", desc: "Гравировка и тампопечать" },
  { Icon: PackageSearch, title: "Нестандартные заказы", desc: "Найдём производство под задачу" },
];

export function Services() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase text-foreground">
        Что делаем
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-px border border-border sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: "var(--line)" }}>
        {services.map(({ Icon, title, desc }) => (
          <div
            key={title}
            className="group flex flex-col gap-3 border p-6 transition-colors hover:bg-surface-alt sm:border-b-0 lg:border-b-0"
            style={{ borderColor: "var(--line)", background: "var(--card)" }}
          >
            <Icon size={28} strokeWidth={1.5} className="text-red-text" aria-hidden="true" />
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-sm leading-relaxed text-muted">{desc}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        Не нашли нужное? Найдём и организуем производство любого сувенира под
        вашу задачу.
      </p>
    </section>
  );
}
