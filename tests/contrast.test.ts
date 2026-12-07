import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Контраст WCAG считается по реальным токенам из app/globals.scss (§10 спеки).

const scss = readFileSync("app/globals.scss", "utf8");

function tokensOf(blockRe: RegExp): Record<string, string> {
  const m = scss.match(blockRe);
  if (!m) throw new Error("блок токенов не найден");
  const out: Record<string, string> = {};
  for (const [, name, value] of m[1].matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{3,8})/g)) {
    out[name] = value;
  }
  return out;
}

const LIGHT = tokensOf(/:root,\s*\[data-theme="light"\]\s*\{([^}]*)\}/);
const DARK = tokensOf(/\[data-theme="dark"\]\s*\{([^}]*)\}/);

function channel(v: number): number {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const WHITE = "#ffffff";

// Текстовые пары: AA для обычного текста ≥ 4.5:1
const TEXT_PAIRS: Record<string, (t: Record<string, string>) => [string, string, string]> = {
  "текст на бумаге": (t) => [t["ink"], t["paper"], "ink/paper"],
  "текст на карточке": (t) => [t["ink"], t["card"], "ink/card"],
  "вторичный текст": (t) => [t["muted"], t["paper"], "muted/paper"],
  "вторичный на карточке": (t) => [t["muted"], t["card"], "muted/card"],
  "акцентный текст-ссылка": (t) => [t["red-text"], t["paper"], "red-text/paper"],
  "текст красной кнопки": (t) => [t["on-red"], t["red"], "on-red/red"],
  "текст красной кнопки hover": (t) => [t["on-red"], t["red-hover"], "on-red/red-hover"],
  "текст активного чипа": (t) => [t["on-ink"], t["ink"], "on-ink/ink"],
};

describe("контраст токенов: светлая тема", () => {
  for (const [name, pick] of Object.entries(TEXT_PAIRS)) {
    it(`${name} ≥ 4.5:1`, () => {
      const [fg, bg, label] = pick(LIGHT);
      expect(fg, `токен ${label}: fg отсутствует в :root`).toBeTruthy();
      expect(contrast(fg, bg), `${label} в светлой`).toBeGreaterThanOrEqual(4.5);
    });
  }
});

describe("контраст токенов: тёмная тема", () => {
  for (const [name, pick] of Object.entries(TEXT_PAIRS)) {
    it(`${name} ≥ 4.5:1`, () => {
      const [fg, bg, label] = pick(DARK);
      expect(fg, `токен ${label}: fg отсутствует в [data-theme="dark"]`).toBeTruthy();
      expect(contrast(fg, bg), `${label} в тёмной`).toBeGreaterThanOrEqual(4.5);
    });
  }
});

describe("нетекстовые элементы: ≥ 3:1", () => {
  it("обводка focus-visible (--red) видна на бумаге обеих тем", () => {
    expect(contrast(LIGHT["red"], LIGHT["paper"])).toBeGreaterThanOrEqual(3);
    expect(contrast(DARK["red"], DARK["paper"])).toBeGreaterThanOrEqual(3);
  });
});
