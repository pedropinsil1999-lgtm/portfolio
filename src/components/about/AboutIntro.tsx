"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { useI18n } from "@/i18n/I18nProvider";

// Torn ends for the strips of tape, like the ones on the Instagram carousel.
const TAPE =
  "polygon(0 8%, 4% 0, 9% 10%, 14% 2%, 20% 9%, 26% 1%, 32% 8%, 38% 0, 45% 9%, 52% 2%, 58% 10%, 64% 1%, 70% 8%, 77% 0, 83% 9%, 89% 2%, 95% 10%, 100% 4%, 100% 92%, 95% 100%, 90% 90%, 84% 99%, 78% 91%, 71% 100%, 65% 92%, 58% 99%, 51% 90%, 45% 98%, 38% 91%, 31% 100%, 25% 92%, 18% 99%, 12% 90%, 6% 98%, 0 92%)";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Who he is, under the About title: his photo as a print taped to the page
 * (it straightens as it scrolls in), a short first-person bio, when he is
 * available, and the five steps every piece goes through.
 */
export default function AboutIntro() {
  const root = useRef<HTMLElement>(null);
  const { t } = useI18n();
  const a = t.about;
  const dev = process.env.NODE_ENV === "development";

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-print]",
        { rotate: -10, yPercent: 12 },
        {
          rotate: -3,
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: "[data-print]", start: "top bottom", end: "center 55%", scrub: true },
        },
      );
      gsap.from("[data-step]", {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-steps]", start: "top 80%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} data-theme="preto" className="overflow-x-clip px-6 pb-24 pt-8 md:px-12 md:pb-36 md:pt-16">
      <div className="grid items-start gap-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-20 lg:gap-28">
        {/* The print */}
        <figure data-print className="relative mx-auto w-[min(78vw,23rem)] origin-[50%_10%] md:mt-6">
          <span
            aria-hidden="true"
            className="absolute -top-4 left-[12%] z-10 h-8 w-28 -rotate-6 bg-[#e3eef1]/70 shadow-[0_2px_6px_rgba(0,0,0,0.15)]"
            style={{ clipPath: TAPE }}
          />
          <span
            aria-hidden="true"
            className="absolute -top-3 right-[8%] z-10 h-8 w-24 rotate-[9deg] bg-[#e3eef1]/70 shadow-[0_2px_6px_rgba(0,0,0,0.15)]"
            style={{ clipPath: TAPE }}
          />
          <div className="rounded-[3px] bg-branco p-3 pb-20 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-[var(--ease-snap)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:rotate-2 sm:p-4 sm:pb-24">
            <div className="relative aspect-[4/5] overflow-hidden bg-grafite">
              <Image
                src="/hero/pedro-natural.webp"
                alt={a.photoAlt}
                fill
                sizes="(min-width: 768px) 23rem, 78vw"
                className="object-cover object-[50%_18%]"
              />
              {/* A touch of the print's own light falloff. */}
              <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_45%_35%,transparent_55%,rgb(4_42_65_/_0.35)_100%)]" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-4 text-center font-script text-[2.1rem] leading-none text-preto sm:bottom-6 sm:text-[2.5rem]">
              {a.photoCaption}
            </figcaption>
          </div>
          {/* Hand-drawn arrow toward the text, in the carousel's orange. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 60"
            className="absolute -right-14 bottom-20 hidden w-14 text-vermelho md:block lg:-right-20 lg:w-[4.5rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 48c18-2 40-10 58-22 14-9 28-16 48-19" />
            <path d="M94 2l17 5-10 15" />
          </svg>
        </figure>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            {a.bio.map((p, i) => (
              <p
                key={p}
                className={
                  i === 0
                    ? "text-2xl leading-snug text-branco md:text-[2rem] md:leading-[1.25]"
                    : "max-w-[46ch] text-lg leading-relaxed text-branco/75 md:text-xl"
                }
              >
                {p}
              </p>
            ))}
          </div>

          <div className="flex items-start gap-4 rounded-[1.25rem] border border-branco/12 p-6">
            <span aria-hidden="true" className="now-pulse relative mt-1.5 h-3 w-3 shrink-0 rounded-full bg-vermelho" />
            <div>
              <p className="font-display text-xl text-branco">{a.availability.title}</p>
              {a.availability.lines.map((line) => (
                <p key={line} className="mt-1 text-base text-branco/75 md:text-lg">
                  {line}
                </p>
              ))}
            </div>
          </div>

          {(a.tools.items.length > 0 || dev) && (
            <div>
              <p className="font-display text-xl text-branco">{a.tools.title}</p>
              {a.tools.items.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {a.tools.items.map((tool) => (
                    <li key={tool} className="rounded-full border border-branco/20 px-4 py-1.5 label text-[0.95rem] text-branco/85">
                      {tool}
                    </li>
                  ))}
                </ul>
              ) : (
                // Only while developing: where the tools go once they are listed.
                <p className="mt-4 rounded-[1rem] border border-dashed border-branco/25 px-4 py-3 label text-[0.95rem] text-branco/60">
                  {a.tools.placeholder}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* How he works: the five steps from his carousel. The numbers are the order. */}
      <div data-steps className="mt-28 md:mt-40">
        <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-branco">
          {a.process.title}
        </h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-5 lg:gap-8">
          {a.process.steps.map((step, i) => (
            <li key={step.name} data-step className="border-t border-branco/15 pt-6">
              <span className="font-display text-4xl text-vermelho">{pad(i + 1)}</span>
              <p className="mt-4 font-display text-xl text-branco">{step.name}</p>
              <p className="mt-2 text-base leading-relaxed text-branco/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
