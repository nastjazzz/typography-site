import Link from "next/link";
import type { Work } from "../data/works";

/**
 * История-якорь: рамка 1.5px, красочный торец слева, kicker,
 * заголовок-клиент, текст истории, ссылка на /works.
 */
export function StoryFeature({ work }: { work: Work }) {
  if (!work.story) return null;

  return (
    <section
      className="grid overflow-hidden rounded-md border-[1.5px] bg-card md:grid-cols-[1.1fr_1fr]"
      style={{ borderColor: "var(--line-strong)" }}
      aria-label="История клиента"
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1.5"
          style={{ background: `var(--ink-${work.ink})` }}
        />
        <picture>
          <source type="image/webp" srcSet={work.image.replace(/\.jpg$/, ".webp")} />
          <img
            src={work.image}
            alt={`${work.client}, ${work.method}`}
            loading="lazy"
            className="h-full min-h-56 w-full object-cover md:min-h-64"
          />
        </picture>
      </div>
      <div className="p-6 md:p-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-red-text">
          История клиента
        </p>
        <h2 className="font-display text-2xl font-semibold uppercase leading-tight text-foreground">
          {work.client}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{work.story}</p>
        <Link
          href="/works"
          className="mt-5 inline-block border-b-2 pb-0.5 text-sm font-semibold text-foreground transition-colors hover:border-red hover:text-red-text"
        >
          Смотреть серию целиком
        </Link>
      </div>
    </section>
  );
}
