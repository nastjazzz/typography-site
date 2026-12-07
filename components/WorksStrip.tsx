import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { works } from "../data/works";
import { SampleCard } from "./SampleCard";

export function WorksStrip() {
  const shown = works.slice(0, 6);
  const rest = Math.max(works.length - shown.length, 0);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold uppercase text-foreground">
          Печать на футболках
        </h2>
        <p className="text-sm text-muted">живые заказы из производства</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((w, i) => (
          <SampleCard key={w.id} work={w} height={200} eager={i === 0} />
        ))}
        <Link
          href="/works"
          className="flex min-h-44 flex-col items-center justify-center gap-2 rounded-md border-[1.5px] border-dashed text-sm font-semibold text-foreground transition-colors hover:border-red hover:text-red-text"
          style={{ borderColor: "var(--line)" }}
        >
          Смотреть все работы
          {rest > 0 && <span className="text-xs font-normal text-muted">и ещё {rest}</span>}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
