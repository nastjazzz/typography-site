import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SampleCard } from "@/components/SampleCard";
import { works } from "@/data/works";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Расскажите о задаче — ответим в течение рабочего дня. Телефон, email и форма заявки на расчёт мерча.",
};

export default function ContactsPage() {
  const samples = works.slice(0, 4);

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase leading-tight text-foreground">
          Контакты
        </h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
          Расскажите о задаче — ответим в течение рабочего дня и поможем
          подобрать решение.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {samples.map((w, i) => (
            <SampleCard key={w.id} work={w} height={150} eager={i === 0} />
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-xl font-semibold uppercase text-foreground">
              Получить расчёт
            </h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <aside>
            <h2 className="font-display text-xl font-semibold uppercase text-foreground">
              Как с нами связаться
            </h2>
            <ul className="mt-6 space-y-4 text-base">
              <li>
                <a
                  href="tel:+79637824837"
                  className="text-lg font-semibold text-foreground transition-colors hover:text-red-text"
                >
                  +7 963 782-48-37
                </a>
              </li>
              <li>
                <a
                  href="mailto:t0105@mail.ru"
                  className="text-lg font-semibold text-foreground transition-colors hover:text-red-text"
                >
                  t0105@mail.ru
                </a>
              </li>
              <li className="text-muted">Москва</li>
              <li className="text-muted">Пн–Пт, 9:00–18:00</li>
            </ul>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted">
              Тиражи от 10 штук, срочные заказы от 1 дня. Работаем по всей
              России — от Калининграда до Камчатки.
            </p>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
