import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InkScale } from "@/components/InkScale";
import { SampleCard } from "@/components/SampleCard";
import { works } from "@/data/works";

export const metadata: Metadata = {
  title: "О компании",
  description:
    "Прус Мерч — семейное производство печати с 20-летним опытом: ЦБ РФ, банки и страховые, тиражи от 10 штук, помощь с дизайном и макетом.",
};

const FACTS = [
  { number: "20+", label: "лет печати на текстиле" },
  { number: "от 10", label: "штук минимальный тираж" },
  { number: "от 1", label: "дня срочный заказ" },
];

export default function AboutPage() {
  const proofs = ["sibir-jersey-front", "kamchatka-volcano", "concert-25"]
    .map((id) => works.find((w) => w.id === id))
    .filter((w): w is (typeof works)[number] => Boolean(w));

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase leading-tight text-foreground">
            О компании
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
            Приходите с идеей — уходите с тиражом. От первой футболки для
            отдела до экипировки хоккейного клуба.
          </p>
        </div>

        <InkScale single="red" />

        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <section aria-labelledby="about-who">
              <h2
                id="about-who"
                className="font-display text-xl font-semibold uppercase text-foreground"
              >
                Кто мы
              </h2>
              <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
                Прус Мерч — семейное производство печати. Больше 20 лет мы
                одеваем компании: в портфеле Центральный банк РФ, крупные
                банки и страховые. Печатаем сами, без посредников — поэтому
                держим и сроки, и качество.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {proofs.map((w) => (
                  <SampleCard key={w.id} work={w} height={180} />
                ))}
              </div>
            </section>

            <div className="space-y-10">
              <section aria-labelledby="about-layout">
                <h2
                  id="about-layout"
                  className="font-display text-xl font-semibold uppercase text-foreground"
                >
                  Приходят с идеей — уходят с тиражом
                </h2>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
                  Помогаем с макетом: дизайнер доведёт до печати ваш файл или
                  нарисует принт с нуля — это входит в услугу, а не
                  оплачивается отдельно.
                </p>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">
                  Постоянный клиент из сувенирного магазина на Камчатке
                  заказывает серии с новыми дизайнами почти каждую партию.
                  Макет согласуем онлайн, тираж летит самолётом за тысячи
                  километров.
                </p>
              </section>

              <section aria-labelledby="about-unusual">
                <h2
                  id="about-unusual"
                  className="font-display text-xl font-semibold uppercase text-foreground"
                >
                  Нестандартные задачи
                </h2>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
                  Бывают заказы, за которые не берутся другие: расписные
                  матрёшки, лото с вашим дизайном, пошив шоперов под задачу.
                  Находим производство, следим за качеством и привозим
                  готовый тираж.
                </p>
              </section>
            </div>
          </div>

          <section aria-labelledby="about-numbers" className="mt-16">
            <h2
              id="about-numbers"
              className="font-display text-xl font-semibold uppercase text-foreground"
            >
              Цифры
            </h2>
            <div className="mt-6 grid gap-px overflow-hidden rounded-md border bg-[var(--line)] sm:grid-cols-3">
              {FACTS.map((f) => (
                <div key={f.number} className="bg-card px-6 py-8">
                  <div className="font-display text-4xl font-semibold text-red-text">
                    {f.number}
                  </div>
                  <div className="mt-2 text-sm leading-snug text-muted">
                    {f.label}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
