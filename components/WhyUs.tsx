"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Clock, Palette, Search, Zap, MapPin } from "lucide-react";

const advantages = [
  {
    icon: Clock,
    number: "20+",
    title: "Лет опыта",
    text: "Работали с Центробанком РФ, крупными банками и страховыми компаниями",
    wide: true,
  },
  {
    icon: Palette,
    title: "Помогаем с макетом",
    text: "Можно прийти с идеей — доработаем концепцию и предложим варианты",
  },
  {
    icon: Search,
    title: "Нестандартные задачи",
    text: "Если нужного товара нет в стандартном списке, найдём производство и организуем",
  },
  {
    icon: Zap,
    title: "Быстро и в срок",
    text: "Срочные заказы от 1 дня, работаем с жёсткими дедлайнами",
  },
  {
    icon: MapPin,
    title: "Доставка по России",
    text: "Отправляем в любой регион, включая удалённые направления",
  },
];

export function WhyUs() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div
          className={`transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] mb-4">
            Почему нам доверяют
          </h2>
          <p className="text-muted max-w-2xl mb-12">
            Работаем с бизнесом любого масштаба — от стартапов до корпораций
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {advantages.map((adv, i) => (
            <div
              key={adv.title}
              className={`group p-6 rounded-2xl bg-surface border border-border hover:border-accent/30 transition-all duration-300 ${
                adv.wide ? "sm:col-span-2 lg:col-span-2" : ""
              } ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : "0ms" }}
            >
              {adv.number && (
                <span className="font-display text-4xl text-accent mb-2 block">
                  {adv.number}
                </span>
              )}
              <adv.icon
                size={adv.number ? 20 : 28}
                className={`text-accent mb-4 ${adv.number ? "mb-3" : ""}`}
                strokeWidth={1.5}
              />
              <h3 className="font-medium text-lg mb-2">{adv.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{adv.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
