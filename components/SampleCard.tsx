import type { Work } from "../data/works";

/**
 * Карточка-«образец»: фото, красочный торец (краска заказа), подпись.
 * onClick превращает карточку в кнопку (для лайтбокса на /works).
 */
export function SampleCard({
  work,
  height = 220,
  eager = false,
  onClick,
}: {
  work: Work;
  height?: number;
  eager?: boolean;
  onClick?: (work: Work) => void;
}) {
  const webp = work.image.replace(/\.jpg$/, ".webp");

  const media = (
    <picture>
      <source type="image/webp" srcSet={webp} />
      <img
        src={work.image}
        alt={`${work.client}, ${work.method}`}
        loading={eager ? "eager" : "lazy"}
        className="w-full object-cover"
        style={{ height }}
      />
    </picture>
  );

  const caption = (
    <>
      <span className="block truncate text-sm font-semibold text-foreground">
        {work.client}
      </span>
      <span className="block truncate text-[13px] text-muted">{work.method}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(work)}
        aria-label={`${work.client} — открыть крупно`}
        className="group block w-full overflow-hidden rounded-md border bg-card text-left transition-colors hover:border-red/60"
        style={{ borderColor: "var(--line)" }}
      >
        {media}
        <span className="block" style={{ height: 6, background: `var(--ink-${work.ink})` }} />
        <span className="block px-3 py-2.5">{caption}</span>
      </button>
    );
  }

  return (
    <figure
      className="overflow-hidden rounded-md border bg-card"
      style={{ borderColor: "var(--line)" }}
    >
      {media}
      <div style={{ height: 6, background: `var(--ink-${work.ink})` }} />
      <figcaption className="px-3 py-2.5">{caption}</figcaption>
    </figure>
  );
}
