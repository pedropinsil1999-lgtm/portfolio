"use client";

import { useLayoutEffect } from "react";

/**
 * Lifts the "pre" mark the <head> script put on <html> (see introScript).
 * Rendered after the page, so its layout effect runs once every component
 * above it has set its animations' starting poses: the hidden pieces only
 * show again when they are already in place to animate in.
 */
export default function Started() {
  useLayoutEffect(() => {
    document.documentElement.classList.remove("pre");
  }, []);
  return null;
}
