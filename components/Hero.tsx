"use client";

import Link from "next/link";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { works } from "../data/works";
import { SampleCard } from "./SampleCard";

const trustItems = [
  "20+ лет опыта",
  "Работаем по всей России",
  "Берёмся за нестандартное",
];

export function Hero() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>(0.05);
  const featured = works.filter((w) => w.featured).slice(0, 4);

  return (
    <section ref={ref} className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8">
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h1 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold uppercase leading-[1.08] tracking-[0.01em] text-foreground">
            Корпоративный мерч под&nbsp;ключ
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Тиражи от 10 штук. Придумаем дизайн, напечатаем и привезём — от
            Калининграда до Камчатки. 20 лет печатаем для банков, клубов и
            фестивалей.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/contacts"
              className="inline-flex h-12 items-center rounded-md bg-red px-6 text-base font-semibold text-on-red hover:bg-red-hover transition-colors"
            >
              Получить расчёт
            </Link>
            <Link
              href="/works"
              className="inline-flex h-12 items-center border-b-2 pb-0 text-base font-semibold text-foreground transition-colors hover:border-red hover:text-red-text"
            >
              Смотреть работы
            </Link>
          </div>
          <ul className="mt-8 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
            {trustItems.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 shrink-0 bg-red" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`grid grid-cols-2 gap-4 transition-all delay-200 duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {featured.map((w, i) => (
            <SampleCard key={w.id} work={w} height={200} eager={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
