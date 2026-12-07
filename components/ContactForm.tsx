"use client";

import { useState, type FormEvent } from "react";
import {
  FORMSPREE_ENDPOINT,
  isFormspreeConfigured,
  validateForm,
  type FormErrors,
  type FormValues,
} from "../lib/form";

type Status = "idle" | "loading" | "success" | "error";

const EMPTY: FormValues = { name: "", company: "", contact: "", task: "" };

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (field: keyof FormValues) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateForm(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("loading");
    try {
      if (isFormspreeConfigured()) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(`Formspree ${res.status}`);
      } else {
        // demo-режим: endpoint ещё не зарегистрирован
        await new Promise((r) => setTimeout(r, 600));
        console.log("[demo] заявка:", values);
      }
      setStatus("success");
      setValues(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "h-12 w-full rounded-md border bg-card px-4 text-base text-foreground placeholder:text-muted/70 focus:outline-none";
  const borderErr = { borderColor: "var(--red)" };
  const borderOk = { borderColor: "var(--line)" };

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-xl">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-foreground">
            Имя <span className="text-red-text">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={Boolean(errors.name)}
            className={inputCls}
            style={errors.name ? borderErr : borderOk}
          />
          {errors.name && (
            <p className="mt-1.5 text-sm text-red-text">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="cf-company" className="mb-1.5 block text-sm font-medium text-foreground">
            Компания
          </label>
          <input
            id="cf-company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={set("company")}
            className={inputCls}
            style={borderOk}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-contact" className="mb-1.5 block text-sm font-medium text-foreground">
          Телефон или email <span className="text-red-text">*</span>
        </label>
        <input
          id="cf-contact"
          type="text"
          autoComplete="tel"
          value={values.contact}
          onChange={set("contact")}
          aria-invalid={Boolean(errors.contact)}
          className={inputCls}
          style={errors.contact ? borderErr : borderOk}
        />
        {errors.contact && (
          <p className="mt-1.5 text-sm text-red-text">{errors.contact}</p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="cf-task" className="mb-1.5 block text-sm font-medium text-foreground">
          Что нужно сделать
        </label>
        <textarea
          id="cf-task"
          rows={5}
          placeholder="Опишите задачу: тираж, сроки, пожелания"
          value={values.task}
          onChange={set("task")}
          className="w-full rounded-md border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted/70 focus:outline-none"
          style={borderOk}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 inline-flex h-12 items-center rounded-md bg-red px-7 text-base font-semibold text-on-red transition-colors hover:bg-red-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? "Отправляем…" : "Отправить заявку"}
      </button>

      {status === "success" && (
        <p
          role="status"
          className="mt-4 rounded-md border-l-4 bg-card px-4 py-3 text-sm text-foreground"
          style={{ borderColor: "var(--ink-green)" }}
        >
          Заявка отправлена. Ответим в течение рабочего дня.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-red-text">
          Не получилось отправить. Позвоните нам: +7 963 782-48-37.
        </p>
      )}
    </form>
  );
}
