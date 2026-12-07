"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { introPending, prefersReducedMotion, whenIntroDone } from "@/lib/motion";
import { useI18n } from "@/i18n/I18nProvider";
import type { BadgeScene } from "@/components/badge/scene";

/** A still of the 3D badge at rest, rendered from the same scene (one per language). */
const STILL = { pt: "/hero/badge-pt.webp", en: "/hero/badge-en.webp" };

const wantsScene = () =>
  window.matchMedia("(min-width: 768px)").matches && !prefersReducedMotion();

/**
 * Hero object: an acrylic ID badge with Pedro's photo, hanging from a
 * lanyard that runs up off the screen.
 * - Desktop: a real 3D scene (three.js) with the two straps simulated as
 *   ropes. It drops in once the intro clears, and scrolling turns it round
 *   to its back. It only renders while something moves.
 * - Phones (and if WebGL is unavailable): a still rendered from that same
 *   scene, which drops in and swings to rest.
 */
export default function HeroBadge() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLDivElement>(null);
  const scene = useRef<BadgeScene | null>(null);
  const loading = useRef<Promise<BadgeScene | null> | null>(null);
  const progress = useRef(0);
  const { t, lang } = useI18n();
  const copy = t.hero.badge;
  const grab = t.hero.grab;

  // Build the 3D scene early (at idle, during the intro) so it is ready to drop
  // in. A layout effect, declared before the animation below, so the drop
  // always finds the scene loading (with no intro it starts straight away).
  useLayoutEffect(() => {
    const host = stage.current;
    if (!host || !wantsScene()) return;
    let cancelled = false;
    const fallback = () => {
      scene.current?.dispose();
      scene.current = null;
      if (still.current) still.current.style.opacity = "1";
    };
    loading.current = new Promise<BadgeScene | null>((resolve) => {
      const go = () =>
        import("@/components/badge/scene")
          .then(({ createBadgeScene }) =>
            createBadgeScene(host, copy, {
              onLost: fallback,
              cursor: grab,
              // Once it is in hand, the greeting has done its job.
              onGrab: () => gsap.to(root.current?.querySelector("[data-hello]") ?? [], { autoAlpha: 0, duration: 0.3 }),
            }),
          )
          .then((s) => {
            if (cancelled) {
              s.dispose();
              return resolve(null);
            }
            scene.current = s;
            s.setTurn(progress.current);
            if (process.env.NODE_ENV === "development") {
              (window as unknown as { __badge?: BadgeScene }).__badge = s;
            }
            resolve(s);
          })
          .catch((err) => {
            if (process.env.NODE_ENV === "development") console.warn("[HeroBadge] 3D scene failed", err);
            resolve(null);
          });
      // During the intro there is time to wait for a quiet moment; without
      // one, the badge is due now.
      if (!introPending()) go();
      else if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 1500 });
      else setTimeout(go, 200);
    });
    const io = new IntersectionObserver(([e]) => scene.current?.setActive(e.isIntersecting));
    io.observe(host);
    return () => {
      cancelled = true;
      io.disconnect();
      scene.current?.dispose();
      scene.current = null;
      loading.current = null;
    };
  }, [copy, grab]);

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion()) return;
      gsap.set("[data-badge]", { autoAlpha: 0 });
      gsap.set("[data-hello]", { scale: 0.4, rotate: -24, autoAlpha: 0 });

      const hello = () =>
        gsap.to("[data-hello]", { scale: 1, rotate: -6, autoAlpha: 1, duration: 0.8, ease: "back.out(2.2)", delay: 1.1 });
      // The still: drops in and swings on its strap, pivoting at the top.
      const dropStill = contextSafe!(async () => {
        // Never drop an empty frame: wait for the picture (briefly) on a slow line.
        const img = still.current?.querySelector("img");
        if (img && !img.complete) {
          await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
        }
        gsap.set("[data-badge]", { autoAlpha: 1 });
        gsap
          .timeline()
          .fromTo("[data-badge-swing]", { yPercent: -70 }, { yPercent: 0, duration: 0.9, ease: "back.out(1.2)" }, 0)
          .fromTo(
            "[data-badge-swing]",
            { rotate: 6 },
            { rotate: 0, duration: 2.6, ease: "elastic.out(1, 0.32)" },
            0.15,
          );
        hello();
      });
      const play = contextSafe!(async () => {
        const pending = loading.current;
        // Give a slow scene a moment; past that, the still takes over.
        const s = pending
          ? await Promise.race([pending, new Promise<null>((r) => setTimeout(() => r(null), 2200))])
          : null;
        if (s) {
          if (still.current) still.current.style.opacity = "0";
          gsap.set("[data-badge]", { autoAlpha: 1 });
          // A beat after the name starts condensing (its filter is the heavy
          // part), so the two never fight for the same frames.
          gsap.delayedCall(0.25, () => s.enter());
          hello();
        } else {
          dropStill();
          // A scene that turns up late takes over once the still has come to
          // rest: rendered from the same scene, so the swap does not show.
          pending?.then(
            contextSafe!((late: BadgeScene | null) => {
              if (!late) return;
              gsap.delayedCall(2.4, () => {
                if (scene.current !== late || !still.current) return;
                late.rest();
                gsap.to(still.current, { opacity: 0, duration: 0.35, ease: "power1.out" });
              });
            }),
          );
        }
      });

      const hero = root.current?.closest("section");
      // The turn runs over a short stretch of scroll, so the back shows
      // while the badge is still well in view.
      ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: () => `+=${window.innerHeight * 0.35}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          scene.current?.setTurn(self.progress);
        },
      });
      gsap.to("[data-hello]", {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: () => `+=${window.innerHeight * 0.15}`, scrub: true },
      });
      // It stays put on screen (CSS sticky, so it never lags the scroll)
      // until the résumé card has come up over it; then it is hidden, and
      // the 3D scene stops, while the card is past.
      const cover = document.querySelector<HTMLElement>("[data-cv-card]");
      const holder = root.current?.querySelector<HTMLElement>("[data-badge-fade]");
      if (cover && holder) {
        let covered = false;
        let cut = -1;
        const check = () => {
          const top = cover.getBoundingClientRect().top;
          // While the card comes up, the badge is cut off at the card's top
          // edge, so nothing of it ever shows below the card (over the next
          // section) while the card slides over it.
          const next = Math.max(0, Math.round(holder.getBoundingClientRect().bottom - top));
          if (next !== cut) {
            cut = next;
            holder.style.clipPath = next ? `inset(-100vh -100vw ${next}px -100vw)` : "";
          }
          const now = top <= 0;
          if (now === covered) return;
          covered = now;
          holder.style.visibility = now ? "hidden" : "";
          scene.current?.setActive(!now);
        };
        check();
        ScrollTrigger.create({ start: 0, end: "max", onUpdate: check, onRefresh: check });
      }

      // The still (phones): it sways a little with the scroll, the way a
      // badge does when you move, and swings when tapped.
      const swayEl = root.current?.querySelector("[data-badge-sway]");
      let settle: gsap.core.Tween | null = null;
      ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          if (scene.current || !swayEl) return;
          const lean = gsap.utils.clamp(-5, 5, -self.getVelocity() / 450);
          gsap.to(swayEl, { rotate: lean, duration: 0.5, ease: "power3.out", overwrite: true });
          settle?.kill();
          settle = gsap.delayedCall(0.15, () => {
            gsap.to(swayEl, { rotate: 0, duration: 1.8, ease: "elastic.out(1, 0.35)", overwrite: true });
          });
        },
      });
      const tap = root.current?.querySelector<HTMLElement>("[data-badge-tap]");
      const swing = contextSafe!(() => {
        if (scene.current) return;
        gsap.fromTo(
          "[data-badge-swing]",
          { rotate: gsap.utils.random([-7, 7]) },
          { rotate: 0, duration: 2.2, ease: "elastic.out(1, 0.3)", overwrite: true },
        );
      });
      tap?.addEventListener("pointerdown", swing);
      const stopWaiting = whenIntroDone(play);
      return () => {
        stopWaiting();
        settle?.kill();
        tap?.removeEventListener("pointerdown", swing);
        const holder = root.current?.querySelector<HTMLElement>("[data-badge-fade]");
        if (holder) {
          holder.style.visibility = "";
          holder.style.clipPath = "";
        }
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      // A tall, see-through track down the right of the hero (and past it):
      // from tablet up, the stage sticks to the top of the screen inside it
      // until the résumé card has covered it (sticky is handled by the
      // browser, so it never trails the scroll by a frame). On phones it
      // scrolls away with the hero: held in place it sat over the text.
      // The stage is a square three badges wide, so the swing never reaches
      // its edges; the straps leave through its top. Its centre sits at 70%
      // (phones) or 84% of the width. On phones it is sized by the screen
      // height too, so the card always ends above the name (the name, the
      // line and the scroll cue take about 21rem at the bottom); on wide,
      // short screens it shrinks so the badge stays above the fold.
      className="pointer-events-none absolute right-[calc(30vw-min(72vw,(100svh-21rem)*0.565))] top-0 z-20 w-[min(144vw,(100svh-21rem)*1.13)] md:right-[calc(16vw-clamp(15rem,min(30vw,54svh),30rem))] md:h-[calc(100%+60rem+100svh)] md:w-[clamp(30rem,min(60vw,108svh),60rem)]"
    >
      <div data-badge-fade className="relative aspect-square w-full md:sticky md:top-0">
        <div data-badge className="absolute inset-0">
          <div data-badge-sway className="absolute inset-0 origin-top">
            <div data-badge-swing className="absolute inset-0 origin-top">
              <div ref={still} className="absolute inset-0">
                <Image src={STILL[lang]} alt="" fill priority sizes="(min-width: 768px) 60vw, 144vw" className="object-contain" />
              </div>
              <div ref={stage} className="absolute inset-0" />
              {/* Over the card in the still: a tap makes it swing. */}
              <div data-badge-tap className="pointer-events-auto absolute left-[34%] top-[40%] h-[48%] w-[32%] md:hidden" />
            </div>
          </div>
          <span
            data-hello
            className="absolute right-[63%] top-[42%] z-20 whitespace-nowrap rounded-full bg-branco px-4 py-2 label text-[0.95rem] text-preto shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] md:text-base"
          >
            {t.hero.hello}
          </span>
        </div>
      </div>
    </div>
  );
}
