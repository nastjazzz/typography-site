"use client";

import { useCallback, useReducer } from "react";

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

  // Колбэки стабильны по identity: Lightbox держит их в deps эффекта
  // фокуса, иначе каждый next/prev пересоздаёт эффект и роняет фокус (re-review F1).
  const open = useCallback((i: number) => dispatch({ type: "open", index: i }), []);
  const close = useCallback(() => dispatch({ type: "close" }), []);
  const next = useCallback(() => dispatch({ type: "next", total }), [total]);
  const prev = useCallback(() => dispatch({ type: "prev", total }), [total]);

  return { state, open, close, next, prev };
}
