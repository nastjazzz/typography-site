"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Logo } from "./Logo";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { label: "Услуги", href: "#services" },
  { label: "Как работаем", href: "#how" },
  { label: "Кейсы", href: "#cases" },
  { label: "Контакты", href: "#contacts" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px]">
        <a href="#" className="flex items-center gap-2 text-foreground font-display text-xl font-medium">
          <Logo size={28} />
          <span>Прус Мерч</span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Основная навигация">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggle}
            className="p-2 rounded-lg hover:bg-surface-alt transition-colors"
            aria-label={theme === "light" ? "Переключить на тёмную тему" : "Переключить на светлую тему"}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <a
            href="#contacts"
            className="hidden sm:inline-flex items-center px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-hover transition-colors"
          >
            Получить расчёт
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-surface-alt transition-colors"
            aria-label="Открыть меню"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden bg-surface border-t border-border px-4 pb-4 pt-2" aria-label="Мобильная навигация">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-foreground border-b border-border last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacts"
            onClick={() => setMobileOpen(false)}
            className="mt-3 block text-center px-4 py-3 bg-accent text-white font-medium rounded-lg"
          >
            Получить расчёт
          </a>
        </nav>
      )}
    </header>
  );
}
