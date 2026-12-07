import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoryFeature } from "@/components/StoryFeature";
import { WorksGallery } from "@/components/WorksGallery";
import { works } from "@/data/works";

export const metadata: Metadata = {
  title: "Работы",
  description:
    "Печать на футболках и текстиле: экипировка клубов, фотопечать, логотипы — живые заказы из производства Прус Мерч.",
};

export default function WorksPage() {
  const kamchatka = works.find((w) => w.id === "kamchatka-volcano");

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase leading-tight text-foreground">
            Работы
          </h1>
          <p className="text-sm text-muted">
            {works.length} фотографий реальных заказов
          </p>
        </div>

        {kamchatka && (
          <div className="mt-10">
            <StoryFeature work={kamchatka} />
          </div>
        )}

        <div className="mt-12">
          <WorksGallery />
        </div>

        {/* CTA */}
        <div
          className="mt-16 rounded-md border-[1.5px] bg-card px-6 py-10 text-center md:py-12"
          style={{ borderColor: "var(--line-strong)" }}
        >
          <h2 className="font-display text-xl font-semibold uppercase text-foreground">
            Хочу так же
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            Придумаем дизайн под вашу задачу и посчитаем тираж за один рабочий
            день
          </p>
          <Link
            href="/contacts"
            className="mt-6 inline-flex h-12 items-center rounded-md bg-red px-7 text-base font-semibold text-on-red transition-colors hover:bg-red-hover"
          >
            Получить расчёт
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
