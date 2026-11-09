"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  Gift,
  Users,
  Trophy,
  Megaphone,
  Handshake,
  Printer,
  Lightbulb,
} from "lucide-react";

const useCases = [
  { icon: Gift, label: "Корпоративные подарки к Новому году" },
  { icon: Users, label: "Брендированная одежда для команды" },
  { icon: Trophy, label: "Форма и экипировка для соревнований" },
  { icon: Megaphone, label: "Мерч для мероприятия" },
  { icon: Handshake, label: "Подарки партнёрам и клиентам" },
  { icon: Printer, label: "Полиграфия с фирменным стилем" },
  { icon: Lightbulb, label: "Сувениры под нестандартный проект" },
];

export function UseCases() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 md:py-28 bg-surface-alt">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div
          className={`transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] mb-12 text-center">
            Для каких задач бизнеса
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {useCases.map((uc, i) => (
            <div
              key={uc.label}
              className={`flex items-center gap-2 px-5 py-3 rounded-full bg-surface border border-border hover:border-accent/30 hover:bg-accent-soft transition-all duration-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: isVisible ? `${i * 80}ms` : "0ms" }}
            >
              <uc.icon size={18} className="text-accent shrink-0" />
              <span className="text-sm whitespace-nowrap">{uc.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
