"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { NAV_LINKS } from "../lib/nav";

const PHONE = "+7 963 782-48-37";
const PHONE_HREF = "tel:+79637824837";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc закрывает мобильное меню
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className="sticky top-0 z-50 bg-paper border-b-2"
      style={{ borderColor: scrolled ? "var(--line-strong)" : "var(--line)" }}
    >
      <div className="mx-auto flex h-16 lg:h-[72px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-foreground"
          aria-label="Прус Мерч — на главную"
        >
          <span className="inline-block h-[14px] w-[14px] bg-red" aria-hidden="true" />
          <Logo size={26} />
          <span className="font-display text-lg font-semibold uppercase tracking-[0.06em]">
            Прус Мерч
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "text-foreground border-b-2 border-red pb-0.5"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PHONE_HREF}
            className="hidden lg:inline-flex items-center h-11 rounded-md border-[1.5px] px-4 text-sm font-semibold text-foreground hover:bg-surface-alt transition-colors"
            style={{ borderColor: "var(--line-strong)" }}
          >
            {PHONE}
          </a>
          <ThemeToggle />
          <Link
            href="/contacts"
            className="hidden sm:inline-flex items-center h-11 rounded-md bg-red px-5 text-sm font-semibold text-on-red hover:bg-red-hover transition-colors"
          >
            Получить расчёт
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground hover:bg-surface-alt transition-colors md:hidden"
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden border-t bg-paper px-4 pb-4 pt-2"
          style={{ borderColor: "var(--line)" }}
          aria-label="Мобильная навигация"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block border-b py-3.5 text-base font-medium ${
                isActive(link.href) ? "text-red-text" : "text-foreground"
              }`}
              style={{ borderColor: "var(--line)" }}
            >
              {link.label}
            </Link>
          ))}
          <a href={PHONE_HREF} className="block py-3.5 text-base font-medium text-foreground">
            {PHONE}
          </a>
          <Link
            href="/contacts"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex h-12 items-center justify-center rounded-md bg-red text-base font-semibold text-on-red"
          >
            Получить расчёт
          </Link>
        </nav>
      )}
    </header>
  );
}
