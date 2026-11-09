"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { BookOpen, Mail, Shirt, ShoppingBag, Zap, Dice5 } from "lucide-react";

const cases = [
  {
    tag: "Университет",
    icon: BookOpen,
    title: "Комплект для университета",
    desc: "200 блокнотов, 200 шоперов и 200 пледов с фирменной символикой",
  },
  {
    tag: "Полиграфия",
    icon: Mail,
    title: "Тираж конвертов",
    desc: "1000 конвертов с логотипом методом шелкографии",
  },
  {
    tag: "Одежда",
    icon: Shirt,
    title: "Сувенирные футболки",
    desc: "Брендированные футболки с многоцветной печатью для корпоративного мероприятия",
  },
  {
    tag: "Текстиль",
    icon: ShoppingBag,
    title: "Шоперы под ключ",
    desc: "Пошив индивидуальных шоперов и нанесение логотипа",
  },
  {
    tag: "Срочный заказ",
    icon: Zap,
    title: "Срочный мерч",
    desc: "Футболки к выставке в сжатые сроки — от макета до доставки за 3 дня",
  },
  {
    tag: "Нестандартный",
    icon: Dice5,
    title: "Нестандартный заказ",
    desc: "Блокноты, лото и матрёшки ручной росписи с логотипом клиента",
  },
];

export function Cases() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section id="cases" ref={ref} className="py-20 md:py-28">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div
          className={`transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] mb-4">
            Примеры задач
          </h2>
          <p className="text-muted max-w-2xl mb-12">
            Каждый заказ уникален — вот несколько наших типичных проектов
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cases.map((c, i) => (
            <div
              key={c.title}
              className={`group p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : "0ms" }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-accent bg-accent-soft px-3 py-1 rounded-full">
                  {c.tag}
                </span>
                <c.icon size={20} className="text-border" strokeWidth={1.5} />
              </div>
              <h3 className="font-medium text-lg mb-2">{c.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
