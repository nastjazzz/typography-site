import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { works, type Ink, type WorkFilter } from "../data/works";

const INKS: Ink[] = ["red", "blue", "green", "ochre", "ink"];
const FILTERS: WorkFilter[] = ["photo", "equipment", "logo", "client-print"];

describe("данные работ", () => {
  it("все id уникальны", () => {
    const ids = works.map((w) => w.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("файл картинки существует для каждой работы", () => {
    for (const w of works) {
      expect(existsSync(`public${w.image}`), `нет файла ${w.image}`).toBe(true);
    }
  });

  it("клиент и метод заполнены", () => {
    for (const w of works) {
      expect(w.client.trim().length, `пустой client у ${w.id}`).toBeGreaterThan(0);
      expect(w.method.trim().length, `пустой method у ${w.id}`).toBeGreaterThan(0);
    }
  });

  it("ink и filter из допустимых значений", () => {
    for (const w of works) {
      expect(INKS).toContain(w.ink);
      expect(FILTERS).toContain(w.filter);
    }
  });

  it("не меньше 4 избранных и 9 работ всего", () => {
    expect(works.filter((w) => w.featured).length).toBeGreaterThanOrEqual(4);
    expect(works.length).toBeGreaterThanOrEqual(9);
  });
});
