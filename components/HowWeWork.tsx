"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ClipboardList, MessageSquare, Factory, Truck } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Заявка",
    desc: "Оставляете контакт и описание задачи",
  },
  {
    icon: MessageSquare,
    title: "Обсуждение и макет",
    desc: "Уточняем детали, предлагаем варианты, готовим макет",
  },
  {
    icon: Factory,
    title: "Производство",
    desc: "Запускаем тираж, контролируем качество",
  },
  {
    icon: Truck,
    title: "Доставка",
    desc: "Упаковываем и отправляем в любую точку России",
  },
];

export function HowWeWork() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section id="how" ref={ref} className="py-20 md:py-28 bg-surface-alt">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div
          className={`transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] mb-4 text-center">
            Как работаем
          </h2>
          <p className="text-muted text-center max-w-xl mx-auto mb-12">
            От заявки до доставки — полный цикл под ключ
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4 relative">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <div
                className={`flex flex-col items-center text-center p-6 rounded-2xl bg-surface border border-border transition-all duration-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: isVisible ? `${i * 120}ms` : "0ms" }}
              >
                <div className="w-12 h-12 rounded-full bg-accent-soft flex items-center justify-center mb-4">
                  <step.icon size={22} className="text-accent" strokeWidth={1.5} />
                </div>
                <span className="text-xs text-accent font-medium mb-1">
                  Шаг {i + 1}
                </span>
                <h3 className="font-medium mb-2">{step.title}</h3>
                <p className="text-sm text-muted">{step.desc}</p>
              </div>

              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 text-border z-10">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M6 3l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
