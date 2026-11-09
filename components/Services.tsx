"use client";

import { type LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Shirt,
  Dumbbell,
  Coffee,
  ShoppingBag,
  BookOpen,
  PenLine,
  Sparkles,
} from "lucide-react";

function HoodieIcon({ size = 24, className = "", strokeWidth = 2 }: { size?: number; className?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 9l2-4h12l2 4" />
      <path d="M2 11l4 0v8a2 2 0 002 2h8a2 2 0 002-2v-8l4 0" />
      <path d="M10 5v6" />
      <path d="M14 5v6" />
    </svg>
  );
}

type ServiceItem = {
  icon: LucideIcon | typeof HoodieIcon;
  title: string;
  desc: string;
};

const services: ServiceItem[] = [
  { icon: Shirt, title: "Футболки", desc: "Шёлкография, вышивка, DTG-печать" },
  { icon: HoodieIcon, title: "Толстовки и худи", desc: "Утеплённые модели с нанесением" },
  { icon: Dumbbell, title: "Спортивная одежда", desc: "Форма для команд и соревнований" },
  { icon: Coffee, title: "Кружки и посуда", desc: "Керамика, термокружки, кружки-хамелеоны" },
  { icon: ShoppingBag, title: "Шоперы и текстиль", desc: "Хлопковые и ламинированные шоперы" },
  { icon: BookOpen, title: "Блокноты и полиграфия", desc: "Брендированные ежедневники и блокноты" },
  { icon: PenLine, title: "Ручки и сувениры", desc: "Письменные принадлежности и мелочи" },
  { icon: Sparkles, title: "Нестандартные заказы", desc: "Подберём решение под любую задачу" },
];

export function Services() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section id="services" ref={ref} className="py-20 md:py-28">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div
          className={`transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] mb-4">
            Что делаем
          </h2>
          <p className="text-muted max-w-2xl mb-12">
            Полный цикл производства корпоративного мерча — от идеи до доставки
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: isVisible ? `${i * 60}ms` : "0ms" }}
              >
                <Icon size={28} className="text-accent mb-4" strokeWidth={1.5} />
                <h3 className="font-medium mb-1">{service.title}</h3>
                <p className="text-sm text-muted">{service.desc}</p>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-8 p-6 rounded-2xl bg-accent-soft border border-accent/10 text-center transition-all duration-600 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-muted">
            Не нашли нужное? Мы можем найти и организовать производство любого
            сувенира под вашу задачу.
          </p>
        </div>
      </div>
    </section>
  );
}
