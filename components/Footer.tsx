import Link from "next/link";
import { Logo } from "./Logo";
import { NAV_LINKS } from "../lib/nav";

export function Footer() {
  return (
    <footer
      className="border-t-2 bg-paper"
      style={{ borderColor: "var(--line-strong)" }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2.5 text-foreground" aria-label="Прус Мерч — на главную">
              <span className="inline-block h-[14px] w-[14px] bg-red" aria-hidden="true" />
              <Logo size={24} />
              <span className="font-display text-lg font-semibold uppercase tracking-[0.06em]">
                Прус Мерч
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Производство корпоративного мерча и сувенирной продукции по всей России
            </p>
          </div>

          <nav aria-label="Навигация в подвале">
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm font-medium text-muted hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-3 font-display text-base font-semibold uppercase tracking-wide">Контакты</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a href="tel:+79637824837" className="font-medium text-foreground hover:text-red-text transition-colors">
                  +7 963 782-48-37
                </a>
              </li>
              <li>
                <a href="mailto:t0105@mail.ru" className="font-medium text-foreground hover:text-red-text transition-colors">
                  t0105@mail.ru
                </a>
              </li>
              <li>Москва</li>
              <li>Пн–Пт, 9:00–18:00</li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col justify-between gap-3 border-t pt-6 text-xs text-muted sm:flex-row"
          style={{ borderColor: "var(--line)" }}
        >
          <p>&copy; 2026 Прус Мерч. Услуги оказывает ИП [ЗАГЛУШКА ФИО], ОГРНИП [ЗАГЛУШКА], ИНН [ЗАГЛУШКА]</p>
          <Link href="/privacy" className="font-medium hover:text-foreground transition-colors">
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
