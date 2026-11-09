"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const clients = Array.from({ length: 10 }, (_, i) => `Клиент ${i + 1}`);

export function Clients() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section ref={ref} className="py-20 md:py-28 bg-surface-alt">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div
          className={`transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] mb-4 text-center">
            С нами работали
          </h2>
          <p className="text-muted text-center max-w-2xl mx-auto mb-12">
            Среди наших клиентов — крупные банки, страховые компании,
            университеты и производственные предприятия
          </p>
        </div>

        <div
          className={`flex flex-wrap justify-center gap-4 transition-all duration-600 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {clients.map((name) => (
            <div
              key={name}
              className="flex items-center justify-center w-[140px] h-[60px] rounded-xl bg-surface border border-border text-sm text-muted"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
