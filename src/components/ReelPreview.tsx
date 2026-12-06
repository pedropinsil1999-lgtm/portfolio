"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * A few silent seconds of a real piece, framed like a phone screen. It only
 * plays while on screen (and never for people who asked for less motion,
 * who get the still).
 */
export default function ReelPreview({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v || prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "120px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="group/preview relative aspect-[9/16] w-[min(30vw,13rem,56cqh)] overflow-hidden rounded-[1.4rem] border border-branco/15 bg-preto shadow-[0_24px_50px_-20px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-[var(--ease-cine)] group-hover/preview:-translate-y-1 xl:w-[min(14vw,13rem,56cqh)]">
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
