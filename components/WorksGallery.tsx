"use client";

import { useState } from "react";
import { works } from "../data/works";
import { buildChips, filterWorks, nextVisibleCount, type ChipId } from "../lib/works";
import { useLightbox } from "../hooks/useLightbox";
import { SampleCard } from "./SampleCard";
import { Lightbox } from "./Lightbox";

export function WorksGallery() {
  const [chip, setChip] = useState<ChipId>("all");
  const [visible, setVisible] = useState(12);

  const chips = buildChips(works);
  const filtered = filterWorks(works, chip);
  // лайтбокс листает отфильтрованный список — total из него же
  const lightbox = useLightbox(filtered.length);
  const shown = filtered.slice(0, visible);
  const rest = filtered.length - shown.length;

  const onChip = (id: ChipId) => {
    setChip(id);
    setVisible(12);
  };

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Фильтр работ">
        {chips.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onChip(c.id)}
            aria-pressed={chip === c.id}
            className={`h-11 rounded-full border-[1.5px] px-5 text-sm font-medium transition-colors ${
              chip === c.id
                ? "text-on-ink"
                : "text-foreground hover:bg-surface-alt"
            }`}
            style={
              chip === c.id
                ? { background: "var(--ink)", borderColor: "var(--ink)" }
                : { borderColor: "var(--line)" }
            }
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((w) => (
          <SampleCard
            key={w.id}
            work={w}
            height={220}
            onClick={(work) => {
              const idx = filtered.findIndex((x) => x.id === work.id);
              if (idx >= 0) lightbox.open(idx);
            }}
          />
        ))}
        {rest > 0 && (
          <button
            type="button"
            onClick={() => setVisible((v) => nextVisibleCount(v, filtered.length))}
            className="flex min-h-44 flex-col items-center justify-center gap-1 rounded-md border-[1.5px] border-dashed text-sm font-semibold text-foreground transition-colors hover:border-red hover:text-red-text"
            style={{ borderColor: "var(--line)" }}
          >
            Показать ещё
            <span className="text-xs font-normal text-muted">({rest})</span>
          </button>
        )}
      </div>

      <Lightbox
        list={filtered}
        state={lightbox.state}
        onClose={lightbox.close}
        onNext={lightbox.next}
        onPrev={lightbox.prev}
      />
    </>
  );
}
