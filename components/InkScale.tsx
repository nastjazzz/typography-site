import type { Ink } from "../data/works";

const ALL: Ink[] = ["red", "blue", "green", "ochre", "ink"];

/**
 * Шкала красок — фирменный разделитель: пять полос,
 * или одна краска во всю ширину (single).
 */
export function InkScale({ single }: { single?: Ink }) {
  const inks = single ? [single] : ALL;
  return (
    <div aria-hidden="true" className="flex w-full">
      {inks.map((ink) => (
        <span
          key={ink}
          className="h-2.5 flex-1"
          style={{ background: `var(--ink-${ink})` }}
        />
      ))}
    </div>
  );
}
