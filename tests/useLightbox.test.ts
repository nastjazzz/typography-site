import { describe, it, expect } from "vitest";
import { lightboxReducer, type LightboxState } from "../hooks/useLightbox";

const closed: LightboxState = { open: false, index: 0 };

describe("lightboxReducer", () => {
  it("open(2) открывает на индексе 2", () => {
    expect(lightboxReducer(closed, { type: "open", index: 2 })).toEqual({
      open: true,
      index: 2,
    });
  });

  it("next на последнем индексе заворачивает в 0", () => {
    const s: LightboxState = { open: true, index: 3 };
    expect(lightboxReducer(s, { type: "next", total: 4 })).toEqual({
      open: true,
      index: 0,
    });
  });

  it("prev на 0 заворачивает в total-1", () => {
    const s: LightboxState = { open: true, index: 0 };
    expect(lightboxReducer(s, { type: "prev", total: 4 })).toEqual({
      open: true,
      index: 3,
    });
  });

  it("next/prev при закрытом не меняют состояние", () => {
    expect(lightboxReducer(closed, { type: "next", total: 4 })).toEqual(closed);
    expect(lightboxReducer(closed, { type: "prev", total: 4 })).toEqual(closed);
  });

  it("close сбрасывает в {open:false, index:0}", () => {
    const s: LightboxState = { open: true, index: 2 };
    expect(lightboxReducer(s, { type: "close" })).toEqual(closed);
  });
});
