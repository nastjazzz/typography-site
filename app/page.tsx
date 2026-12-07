import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InkScale } from "@/components/InkScale";
import { Services } from "@/components/Services";
import { WorksStrip } from "@/components/WorksStrip";
import { StoryFeature } from "@/components/StoryFeature";
import { WhyUs } from "@/components/WhyUs";
import { HowWeWork } from "@/components/HowWeWork";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { works } from "@/data/works";

export default function Home() {
  const kamchatka = works.find((w) => w.id === "kamchatka-volcano");

  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <InkScale />
        <Services />
        <WorksStrip />
        {kamchatka && (
          <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
            <StoryFeature work={kamchatka} />
          </div>
        )}
        <WhyUs />
        <HowWeWork />

        {/* CTA-блок: ведём на форму /contacts */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
          <div
            className="rounded-md border-[1.5px] bg-card px-6 py-12 text-center md:py-16"
            style={{ borderColor: "var(--line-strong)" }}
          >
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase text-foreground">
              Расскажите о задаче
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-muted">
              Ответим в течение рабочего дня и поможем подобрать решение
            </p>
            <Link
              href="/contacts"
              className="mt-8 inline-flex h-12 items-center rounded-md bg-red px-8 text-base font-semibold text-on-red transition-colors hover:bg-red-hover"
            >
              Получить расчёт
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
