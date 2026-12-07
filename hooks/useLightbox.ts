"use client";

import { useReducer } from "react";

export type LightboxState = { open: boolean; index: number };

export type LightboxAction =
  | { type: "open"; index: number }
  | { type: "close" }
  | { type: "next"; total: number }
  | { type: "prev"; total: number };

export function lightboxReducer(
  s: LightboxState,
  a: LightboxAction,
): LightboxState {
  switch (a.type) {
    case "open":
      return { open: true, index: a.index };
    case "close":
      return { open: false, index: 0 };
    case "next":
      if (!s.open || a.total === 0) return s;
      return { open: true, index: (s.index + 1) % a.total };
    case "prev":
      if (!s.open || a.total === 0) return s;
      return { open: true, index: (s.index - 1 + a.total) % a.total };
  }
}

export function useLightbox(total: number) {
  const [state, dispatch] = useReducer(lightboxReducer, {
    open: false,
    index: 0,
  });

  return {
    state,
    open: (i: number) => dispatch({ type: "open", index: i }),
    close: () => dispatch({ type: "close" }),
    next: () => dispatch({ type: "next", total }),
    prev: () => dispatch({ type: "prev", total }),
  };
}
