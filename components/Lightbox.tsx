"use client";

import { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Work } from "../data/works";
import type { LightboxState } from "../hooks/useLightbox";

/**
 * Лайтбокс: крупное фото + история заказа, фокус-ловушка,
 * Esc/фон — закрыть, стрелки влево/вправо — листать.
 */
export function Lightbox({
  list,
  state,
  onClose,
  onNext,
  onPrev,
}: {
  list: Work[];
  state: LightboxState;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  // клавиатура + блокировка скролла + фокус
  useEffect(() => {
    if (!state.open) return;

    lastFocused.current = document.activeElement as HTMLElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "Tab") {
        // фокус-ловушка: Tab не выпускает из диалога
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button, [href], [tabindex]:not([tabindex='-1'])",
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    // первый фокус — кнопка закрытия
    requestAnimationFrame(() => {
      dialogRef.current
        ?.querySelector<HTMLElement>("[data-close]")
        ?.focus();
    });

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastFocused.current?.focus?.();
    };
  }, [state.open, onClose, onNext, onPrev]);

  if (!state.open) return null;

  const work = list[state.index];
  if (!work) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      style={{ background: "rgba(23, 23, 26, 0.82)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${work.client} — просмотр работы`}
        className="relative max-h-full w-full max-w-3xl overflow-y-auto rounded-md border bg-card"
        style={{ borderColor: "var(--line-strong)" }}
      >
        <button
          type="button"
          data-close
          onClick={onClose}
          aria-label="Закрыть просмотр"
          className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md text-white"
          style={{ background: "rgba(23, 23, 26, 0.6)" }}
        >
          <X size={22} aria-hidden="true" />
        </button>

        <div className="relative">
          <picture>
            <source
              type="image/webp"
              srcSet={work.image.replace(/\.jpg$/, ".webp")}
            />
            <img
              src={work.image}
              alt={`${work.client}, ${work.method}`}
              className="max-h-[70vh] w-full object-contain"
              style={{ background: "var(--paper)" }}
            />
          </picture>
          {/* стрелки поверх фото */}
          <button
            type="button"
            onClick={onPrev}
            aria-label="Предыдущая работа"
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-white"
            style={{ background: "rgba(23, 23, 26, 0.6)" }}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Следующая работа"
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-white"
            style={{ background: "rgba(23, 23, 26, 0.6)" }}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>

        <span
          aria-hidden="true"
          className="block h-1.5"
          style={{ background: `var(--ink-${work.ink})` }}
        />
        <div className="p-6">
          <h2 className="font-display text-2xl font-semibold uppercase text-foreground">
            {work.client}
          </h2>
          <p className="mt-1 text-sm text-muted">{work.method}</p>
          {work.story && (
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              {work.story}
            </p>
          )}
          <p className="mt-4 text-xs text-muted">
            {state.index + 1} из {list.length}
          </p>
        </div>
      </div>
    </div>
  );
}
