"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Shirt, Coffee, ShoppingBag, BookOpen, Pen, Package } from "lucide-react";

const productIcons = [
  { Icon: Shirt, label: "Футболки" },
  { Icon: Coffee, label: "Кружки" },
  { Icon: ShoppingBag, label: "Шоперы" },
  { Icon: BookOpen, label: "Блокноты" },
  { Icon: Pen, label: "Ручки" },
  { Icon: Package, label: "Наборы" },
];

const trustItems = [
  "20+ лет опыта",
  "Работаем по всей России",
  "Берёмся за нестандартные задачи",
];

export function Hero() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>(0.1);

  return (
    <section
      ref={ref}
      className="relative min-h-[90vh] flex items-center overflow-hidden pt-16 lg:pt-[72px]"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c45d2c'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-tight tracking-tight mb-6">
              Корпоративный мерч,
              <br />
              <span className="text-accent">который работает</span>
              <br />
              на ваш бренд
            </h1>
            <p className="text-muted text-lg max-w-xl mb-8">
              Корпоративные тиражи от 10 штук. Помогаем с идеей и макетом.
              Доставляем по всей России.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="#contacts"
                className="inline-flex items-center px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors text-[clamp(0.875rem,1.5vw,1rem)]"
              >
                Получить расчёт
              </a>
              <a
                href="#cases"
                className="inline-flex items-center px-6 py-3 border border-border text-foreground rounded-lg hover:bg-surface-alt transition-colors text-[clamp(0.875rem,1.5vw,1rem)]"
              >
                Смотреть примеры работ
              </a>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {trustItems.map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`hidden lg:grid grid-cols-2 gap-4 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {productIcons.map(({ Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-colors"
              >
                <Icon size={32} className="text-accent" strokeWidth={1.5} />
                <span className="text-sm text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
