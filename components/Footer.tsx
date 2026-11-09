"use client";

import { Logo } from "./Logo";

const navLinks = [
  { label: "Услуги", href: "#services" },
  { label: "Как работаем", href: "#how" },
  { label: "Кейсы", href: "#cases" },
  { label: "Контакты", href: "#contacts" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <a href="#" className="flex items-center gap-2 text-foreground font-display text-xl font-medium mb-4">
              <Logo size={24} />
              <span>Прус Мерч</span>
            </a>
            <p className="text-sm text-muted max-w-xs">
              Производство корпоративного мерча и сувенирной продукции по всей России
            </p>
          </div>

          <nav aria-label="Навигация в подвале">
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted hover:text-foreground transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-medium mb-3">Контакты</h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a href="tel:+79637824837" className="hover:text-foreground transition-colors">
                  +7 963 782-48-37
                </a>
              </li>
              <li>
                <a href="mailto:t0105@mail.ru" className="hover:text-foreground transition-colors">
                  t0105@mail.ru
                </a>
              </li>
              <li>Москва</li>
              <li>Пн–Пт, 9:00–18:00</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted">
          <p>&copy; 2026 Прус Мерч. Услуги оказывает ИП [ЗАГЛУШКА ФИО], ОГРНИП [ЗАГЛУШКА], ИНН [ЗАГЛУШКА]</p>
          <a href="/privacy" className="hover:text-foreground transition-colors">
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </footer>
  );
}
