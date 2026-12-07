import type { Work, WorkFilter } from "../data/works";

export type ChipId = "all" | WorkFilter;

export const CHIP_LABELS: Record<ChipId, string> = {
  all: "Все работы",
  photo: "Фотопечать",
  equipment: "Экипировка",
  logo: "Логотип",
  "client-print": "Принты клиентов",
};

/** Чипы строятся из данных: «Все работы» всегда, метод — только если есть работы */
export function buildChips(w: Work[]): { id: ChipId; label: string }[] {
  const chips: { id: ChipId; label: string }[] = [
    { id: "all", label: CHIP_LABELS.all },
  ];
  const present = new Set(w.map((x) => x.filter));
  (["photo", "equipment", "logo", "client-print"] as WorkFilter[]).forEach(
    (id) => {
      if (present.has(id)) {
        chips.push({ id, label: CHIP_LABELS[id] });
      }
    },
  );
  return chips;
}

export function filterWorks(w: Work[], chip: ChipId): Work[] {
  if (chip === "all") return w;
  return w.filter((x) => x.filter === chip);
}

/** «Показать ещё»: шаг 12, упираемся в total */
export function nextVisibleCount(
  current: number,
  total: number,
  step = 12,
): number {
  return Math.min(current + step, total);
}
