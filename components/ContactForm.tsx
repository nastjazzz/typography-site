"use client";

import { useState, type FormEvent } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Send, CheckCircle, AlertCircle, Phone, Mail, MapPin, Clock } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

const contacts = [
  { icon: Phone, label: "+7 963 782-48-37", href: "tel:+79637824837" },
  { icon: Mail, label: "t0105@mail.ru", href: "mailto:t0105@mail.ru" },
  { icon: MapPin, label: "Москва" },
  { icon: Clock, label: "Пн–Пт, 9:00–18:00" },
];

export function ContactForm() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();
  const [state, setState] = useState<FormState>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("loading");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/XXXXXXXX", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setState("success");
        form.reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contacts" ref={ref} className="py-20 md:py-28">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div
          className={`transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] mb-4">
            Расскажите о задаче
          </h2>
          <p className="text-muted max-w-xl mb-12">
            Ответим в течение рабочего дня и поможем подобрать решение
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <form
            onSubmit={handleSubmit}
            className={`lg:col-span-3 space-y-5 transition-all duration-600 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                  Имя <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors text-foreground placeholder:text-muted/50"
                  placeholder="Ваше имя"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium mb-1.5">
                  Компания
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors text-foreground placeholder:text-muted/50"
                  placeholder="Название компании"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact" className="block text-sm font-medium mb-1.5">
                Телефон или email <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                id="contact"
                name="contact"
                required
                className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors text-foreground placeholder:text-muted/50"
                placeholder="+7 (___) ___-__-__ или email"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                Что нужно сделать
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors text-foreground placeholder:text-muted/50 resize-none"
                placeholder="Опишите задачу: тираж, сроки, пожелания"
              />
            </div>

            <button
              type="submit"
              disabled={state === "loading"}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state === "loading" ? (
                "Отправляем..."
              ) : (
                <>
                  <Send size={16} />
                  Отправить заявку
                </>
              )}
            </button>

            {state === "success" && (
              <div className="flex items-center gap-2 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 animate-fade-up">
                <CheckCircle size={20} />
                <span>Заявка отправлена! Мы свяжемся с вами в ближайшее время.</span>
              </div>
            )}

            {state === "error" && (
              <div className="flex items-center gap-2 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 animate-fade-up">
                <AlertCircle size={20} />
                <span>Ошибка отправки. Попробуйте ещё раз или свяжитесь с нами по телефону.</span>
              </div>
            )}
          </form>

          <div
            className={`lg:col-span-2 space-y-6 transition-all duration-600 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="p-6 rounded-2xl bg-surface border border-border space-y-5">
              {contacts.map((c) => (
                <div key={c.label} className="flex items-center gap-3">
                  <c.icon size={18} className="text-accent shrink-0" />
                  {c.href ? (
                    <a href={c.href} className="text-foreground hover:text-accent transition-colors">
                      {c.label}
                    </a>
                  ) : (
                    <span>{c.label}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
