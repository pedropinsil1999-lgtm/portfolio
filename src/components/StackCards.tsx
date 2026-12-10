"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import CardPreview, { type Preview } from "@/components/CardPreview";
import HoverArrow from "@/components/ui/HoverArrow";
import CardBackdrop from "@/components/ui/CardBackdrop";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import {
  scriptGlow,
  scriptHidden,
  scriptRevealStyle,
  scriptSettle,
  scriptShown,
} from "@/lib/scriptReveal";

export type StackCard = {
  index: string;
  title: [string, string];
  spoken?: string;
  text: string;
  tags: string[];
  tone: "grafite" | "branco";
  /** Optional preview of the related work and a link to it. */
  preview?: Preview;
  link?: { href: string; label: string };
};

const DIM = "#7298af"; // the title's first word once the script word is written

const tones = {
  grafite: "border border-branco/10 bg-grafite text-branco",
  branco: "bg-branco text-preto",
};

/** Sticky cards that pile up like a deck; each one recedes out of focus as the next arrives. */
export default function StackCards({ cards }: { cards: StackCard[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // A card's background freezes as soon as the next card starts to slide
  // over it, and its GPU context is released once it is fully covered.
  const [paused, setPaused] = useState<boolean[]>(() => cards.map(() => false));
  const [covered, setCovered] = useState<boolean[]>(() => cards.map(() => false));
  const flag = (set: typeof setPaused, i: number, on: boolean) =>
    set((prev) => (prev[i] === on ? prev : prev.map((v, k) => (k === i ? on : v))));

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set("[data-title-top]", { color: DIM });
        return;
      }
      const wrappers = gsap.utils.toArray<HTMLElement>("[data-card]");
      wrappers.forEach((wrapper, i) => {
        // The script word under the title is written in as the card arrives,
        // and the word above dims so only the script stays lit.
        const script = wrapper.querySelector("[data-script]");
        // A one-word title ("Sites") has no script word and stays lit.
        // It plays on its own once the card arrives, not tied to the scroll,
        // and without the blur: a big script word blurred, masked and glowing,
        // repainted on every scroll frame, is what made this stretch stutter.
        if (script) gsap
          .timeline({
            scrollTrigger: { trigger: wrapper, start: "top 45%", toggleActions: "play none none reverse" },
            onUpdate() {
              scriptSettle(script, this.progress() === 1);
            },
          })
          .fromTo(
            script,
            { "--reveal": scriptHidden["--reveal"], opacity: 0 },
            { "--reveal": scriptShown["--reveal"], opacity: 1, ease: "power2.out", duration: 1.1 },
          )
          .to(wrapper.querySelector("[data-title-top]"), { color: DIM, ease: "power1.out", duration: 0.7 }, 0.3);
        const next = wrappers[i + 1];
        if (!next) return;
        // The end is never reached (page bottom would have to hit the top of the
        // screen), so the flags stay on all the way down, even at max scroll.
        const rest = { trigger: next, endTrigger: document.documentElement, end: "bottom top" };
        ScrollTrigger.create({ ...rest, start: "top 90%", onToggle: (self) => flag(setPaused, i, self.isActive) });
        ScrollTrigger.create({ ...rest, start: "top 20%", onToggle: (self) => flag(setCovered, i, self.isActive) });
        // The card behind recedes a little as the next one covers it. Scale
        // only: a scroll-driven blur here meant a full-card GPU blur on every
        // frame, for a card that is almost entirely covered anyway.
        gsap.fromTo(
          wrapper.firstElementChild,
          { scale: 1 },
          {
            scale: 0.94,
            ease: "none",
            // Finishes as the next card settles into its sticky slot.
            scrollTrigger: { trigger: next, start: "top 90%", end: "top 20%", scrub: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="flex flex-col gap-[12vh]">
      {cards.map((card, i) => (
        <div
          key={card.index}
          data-card
          className="sticky h-[82svh] xl:h-[78svh]"
          style={{ top: `calc(6rem + ${i} * 0.75rem)` }}
        >
          <article
            data-surface={card.tone}
            className={`group/card relative isolate flex h-full origin-top flex-col overflow-hidden will-change-transform rounded-[1.75rem] p-5 md:rounded-[2rem] md:p-12 ${tones[card.tone]}`}
          >
            {card.tone === "grafite" && (
              <CardBackdrop seed={i + 1} active={!paused[i]} enabled={!covered[i]} />
            )}
            {/* Phones: index over a left-aligned line; desktop: side by side. */}
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-6">
              <span className="label text-base text-vermelho-claro">{card.index}</span>
              <p className="max-w-[30ch] text-sm leading-snug opacity-70 md:max-w-xs md:text-right md:text-base md:leading-relaxed">
                {card.text}
              </p>
            </div>

            {/* A size container, so the preview scales to the room left between the
                text and the title (cqh units in CardPreview) and never overlaps them. */}
            <div className="flex min-h-0 flex-1 items-center justify-center py-2 [container-type:size] md:justify-end md:py-3 md:pr-[16%] xl:absolute xl:bottom-[10%] xl:right-[4%] xl:top-[18%] xl:w-[40%] xl:justify-center xl:p-0">
              {card.preview &&
                (card.link ? (
                  <Link
                    href={card.link.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    data-cursor={card.link.label}
                  >
                    <CardPreview preview={card.preview} />
                  </Link>
                ) : (
                  <CardPreview preview={card.preview} />
                ))}
            </div>

            {/* Title, tags and button stack on the left; on wide screens the preview
                takes the whole right half of the card beside them. */}
            <div className="flex flex-col gap-5 md:gap-6 xl:mt-auto xl:max-w-[52%]">
              <div className="min-w-0">
                <h3
                  aria-label={card.spoken ?? card.title.filter(Boolean).join(" ")}
                  className="font-display text-[clamp(1.9rem,8.6vw,6.5rem)] leading-[0.95] xl:text-[clamp(2.5rem,5.4vw,6rem)]"
                >
                  <span data-title-top={card.title[1] ? "" : undefined} className="block">
                    {card.title[0]}
                  </span>
                  {/* Second word in script, bigger, tucked up over the bottom of the first. */}
                  {card.title[1] && (
                  <span
                    data-script
                    style={scriptRevealStyle}
                    className={`relative z-10 -mx-[0.25em] -mt-[0.62em] -mb-[0.3em] inline-block whitespace-nowrap px-[0.33em] pb-[0.3em] pl-[0.5em] pt-[0.3em] font-script text-[1.6em] font-normal leading-[0.9] tracking-normal text-branco ${scriptGlow}`}
                  >
                    {card.title[1]}
                  </span>
                  )}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-1.5 md:mt-8 md:gap-2">
                  {card.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-current/25 px-3 py-1 label text-[0.8rem] md:px-4 md:py-1.5 md:text-[0.95rem]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              {card.link && (
                <Link
                  href={card.link.href}
                  className="press group/arrow inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-branco px-5 py-2.5 label text-[0.9rem] md:px-6 md:py-3 md:text-[0.95rem] text-preto transition-colors hover:bg-vermelho hover:text-preto"
                >
                  {card.link.label}
                  <HoverArrow />
                </Link>
              )}
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
