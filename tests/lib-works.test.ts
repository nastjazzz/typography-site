import { describe, it, expect } from "vitest";
import { buildChips, filterWorks, nextVisibleCount } from "../lib/works";
import type { Work } from "../data/works";

const mk = (filter: Work["filter"]): Work => ({
  id: `w-${filter}`,
  image: "/works/work-13.jpg",
  client: "Клиент",
  method: "метод",
  filter,
  category: "apparel",
  ink: "red",
});

describe("buildChips", () => {
  it("из одних photo-работ даёт ровно [all, photo]", () => {
    const chips = buildChips([mk("photo"), mk("photo")]);
    expect(chips.map((c) => c.id)).toEqual(["all", "photo"]);
    expect(chips[1].label).toBe("Фотопечать");
  });

  it("«Все работы» присутствует всегда, даже на пустом списке", () => {
    expect(buildChips([]).map((c) => c.id)).toEqual(["all"]);
  });
});

describe("filterWorks", () => {
  it("по logo возвращает только logo-работы", () => {
    const list = [mk("logo"), mk("photo"), mk("logo")];
    const out = filterWorks(list, "logo");
    expect(out).toHaveLength(2);
    expect(out.every((w) => w.filter === "logo")).toBe(true);
  });

  it("по all возвращает всё как есть", () => {
    const list = [mk("logo"), mk("photo")];
    expect(filterWorks(list, "all")).toHaveLength(2);
  });
});

describe("nextVisibleCount", () => {
  it("0 → 9: шаг больше остатка, отдаём всё", () => {
    expect(nextVisibleCount(0, 9)).toBe(9);
  });
  it("12 → 24 при total 30", () => {
    expect(nextVisibleCount(12, 30)).toBe(24);
  });
  it("24 → 30, упираемся в total", () => {
    expect(nextVisibleCount(24, 30)).toBe(30);
  });
});
