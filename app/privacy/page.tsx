import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description:
    "Как Прус Мерч обрабатывает персональные данные: какие данные собирает форма заявки, зачем и как их защитить.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase leading-tight text-foreground">
          Политика конфиденциальности
        </h1>
        <p className="mt-3 text-sm text-muted">
          Дата последнего обновления: 7 декабря 2026 года
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-muted">
          <section aria-labelledby="privacy-general">
            <h2
              id="privacy-general"
              className="font-display text-lg font-semibold uppercase text-foreground"
            >
              Общие положения
            </h2>
            <p className="mt-3">
              Настоящая политика определяет порядок обработки и защиты
              персональных данных пользователей сайта Прус Мерч. Оператор: ИП
              [ЗАГЛУШКА ФИО], ОГРНИП [ЗАГЛУШКА], ИНН [ЗАГЛУШКА], Москва.
              Политика подготовлена в соответствии с Федеральным законом
              № 152-ФЗ «О персональных данных».
            </p>
          </section>

          <section aria-labelledby="privacy-data">
            <h2
              id="privacy-data"
              className="font-display text-lg font-semibold uppercase text-foreground"
            >
              Какие данные собирает сайт
            </h2>
            <p className="mt-3">
              Сайт собирает только те данные, которые вы сами указываете в
              форме заявки: имя, компанию, телефон или email и описание
              задачи. Сайт не подключает счётчики посещаемости и не собирает
              данные о посетителях фоном.
            </p>
          </section>

          <section aria-labelledby="privacy-purpose">
            <h2
              id="privacy-purpose"
              className="font-display text-lg font-semibold uppercase text-foreground"
            >
              Зачем мы обрабатываем данные
            </h2>
            <p className="mt-3">
              Чтобы ответить на вашу заявку: уточнить задачу, посчитать тираж
              и связаться с вами удобным способом. Отправляя форму, вы
              соглашаетесь на обработку указанных данных.
            </p>
          </section>

          <section aria-labelledby="privacy-storage">
            <h2
              id="privacy-storage"
              className="font-display text-lg font-semibold uppercase text-foreground"
            >
              Хранение и передача
            </h2>
            <p className="mt-3">
              Заявки принимаются через сервис Formspree и передаются по
              защищённому протоколу HTTPS. Мы не продаём и не разглашаем
              персональные данные третьим лицам, кроме случаев, необходимых
              для ответа на вашу заявку.
            </p>
          </section>

          <section aria-labelledby="privacy-rights">
            <h2
              id="privacy-rights"
              className="font-display text-lg font-semibold uppercase text-foreground"
            >
              Отзыв согласия и вопросы
            </h2>
            <p className="mt-3">
              Вы можете отозвать согласие на обработку данных или задать
              вопросы о политике: напишите на{" "}
              <a
                href="mailto:t0105@mail.ru"
                className="font-medium text-red-text hover:underline"
              >
                t0105@mail.ru
              </a>{" "}
              или позвоните{" "}
              <a
                href="tel:+79637824837"
                className="font-medium text-red-text hover:underline"
              >
                +7 963 782-48-37
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
