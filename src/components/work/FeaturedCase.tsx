import Image from "next/image";
import Link from "next/link";
import HoverArrow from "@/components/ui/HoverArrow";
import { ambientacao } from "@/content/ambientacao";
import { papoDom } from "@/content/papoDom";
import type { Locale } from "@/i18n/config";

type Localized = Record<Locale, string>;

type CaseCard = {
  slug: string;
  cover: string;
  coverPosition?: string;
  title: string | Localized;
  subtitle: Localized;
  lede: Localized;
  cta: Localized;
};

/** Every case study, in the order they are shown (Home and Work). */
export const cases: CaseCard[] = [papoDom, ambientacao];

const text = (v: string | Localized, lang: Locale) => (typeof v === "string" ? v : v[lang]);

/** One case as a single card that opens its page. */
export function CaseCardLink({ item, lang, flip }: { item: CaseCard; lang: Locale; flip?: boolean }) {
  const title = text(item.title, lang);
  return (
    <Link
      href={`/${lang}/trabalhos/${item.slug}`}
      data-cursor={item.cta[lang]}
      className="group/arrow group grid items-center gap-8 overflow-hidden rounded-[2rem] border border-branco/10 bg-grafite/40 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12 md:p-12"
    >
      <div className={`relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-[1.25rem] ${flip ? "md:order-2" : ""}`}>
        <Image
          src={item.cover}
          alt={title}
          fill
          sizes="(min-width: 768px) 22rem, 90vw"
          style={item.coverPosition ? { objectPosition: item.coverPosition } : undefined}
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-cine)] group-hover:scale-[1.03]"
        />
      </div>
      <div>
        <h3 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.92] text-fg">{title}</h3>
        <p className="mt-3 font-script text-[clamp(1.6rem,3.4vw,2.8rem)] leading-none text-fg">{item.subtitle[lang]}</p>
        <p className="mt-8 max-w-md text-base leading-relaxed text-fg/70 md:text-lg">{item.lede[lang]}</p>
        <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-branco px-6 py-3 label text-[0.95rem] text-preto transition-colors group-hover:bg-vermelho">
          {item.cta[lang]}
          <HoverArrow />
        </span>
      </div>
    </Link>
  );
}

/** The case studies stacked, the strongest proof right after the hero (Home and Work). */
export default function FeaturedCase({
  lang,
  id,
  className,
  heading,
}: {
  lang: Locale;
  id?: string;
  className?: string;
  heading?: { label: string; title: string };
}) {
  return (
    <section id={id} data-theme="preto" className={`scroll-mt-24 ${className ?? ""}`}>
      {heading ? (
        <div className="mb-10 md:mb-14">
          <h2 className="max-w-[16ch] font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.02] text-fg">{heading.label}</h2>
          <p className="mt-4 max-w-md text-lg leading-snug text-fg/70 md:text-2xl">{heading.title}</p>
        </div>
      ) : (
        <h2 className="sr-only">Cases</h2>
      )}
      <div className="flex flex-col gap-6 md:gap-8">
        {cases.map((item, i) => (
          <CaseCardLink key={item.slug} item={item} lang={lang} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
