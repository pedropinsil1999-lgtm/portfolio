import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaSection from "@/components/CtaSection";
import { ambientacao as c } from "@/content/ambientacao";
import { hasLocale } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/trabalhos/ambientacao">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(lang, "/trabalhos/ambientacao", {
    title: `${c.title[lang]} · ${c.subtitle[lang]}`,
    description:
      lang === "pt"
        ? "Ambientação corporativa na ArcelorMittal: painéis, murais e banners em grande formato, do briefing à parede, por Pedro Henrique."
        : "Environmental graphics at ArcelorMittal: large-format panels, murals and banners, from brief to wall, by Pedro Henrique.",
  });
}

function Head({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
      <div>
        <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4.6vw,4rem)] leading-[1.02] text-fg">{label}</h2>
        {title && <p className="mt-4 max-w-[30ch] text-lg leading-snug text-fg/85 md:text-2xl">{title}</p>}
      </div>
      {text && <p className="max-w-md text-base leading-relaxed text-fg/70 md:text-lg">{text}</p>}
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function AmbientacaoCase({ params }: PageProps<"/[lang]/trabalhos/ambientacao">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const portrait = c.pieces.items.filter((p) => (p.size?.w ?? 0) < (p.size?.h ?? 1));
  const wide = c.pieces.items.filter((p) => (p.size?.w ?? 0) >= (p.size?.h ?? 1));

  return (
    <>
      {/* Opening: what it was, with Pedro at the plant beside it. */}
      <section data-theme="preto" className="px-6 pb-20 pt-32 md:px-12 md:pb-28 md:pt-40">
        <Link href={`/${lang}/trabalhos`} className="label text-[0.95rem] text-fg/50 transition-colors hover:text-fg">
          {"←︎"} {c.back[lang]}
        </Link>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="label text-[0.95rem] text-vermelho-claro">{c.label[lang]}</p>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,7.5vw,6.75rem)] leading-[0.9] text-fg">{c.title[lang]}</h1>
            <p className="mt-4 font-script text-[clamp(2rem,5vw,4rem)] leading-none text-fg">{c.subtitle[lang]}</p>
            <p className="mt-10 max-w-xl text-lg leading-snug text-fg/80 md:text-xl">{c.lede[lang]}</p>
            <dl className="mt-10 grid max-w-xl gap-x-10 gap-y-5 sm:grid-cols-2">
              {c.facts.map((f) => (
                <div key={f.label.pt}>
                  <dt className="label text-[0.85rem] text-fg/50">{f.label[lang]}</dt>
                  <dd className="mt-1 text-base text-fg">{f.value[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-[1.5rem] border border-branco/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <Image
              src={c.cover}
              alt={lang === "pt" ? "Pedro Henrique na usina da ArcelorMittal" : "Pedro Henrique at the ArcelorMittal plant"}
              fill
              priority
              sizes="(min-width: 1024px) 26rem, 90vw"
              style={{ objectPosition: c.coverPosition }}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section data-theme="preto" className="px-6 py-16 md:px-12 md:py-24">
        <Head label={c.challenge.label[lang]} title={c.challenge.title[lang]} text={c.challenge.text[lang]} />
      </section>

      <section data-theme="preto" className="px-6 py-16 md:px-12 md:py-24">
        <Head label={c.process.label[lang]} title="" />
        <ol className="-mt-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {c.process.steps.map((step, i) => (
            <li key={step.name.pt} className="border-t border-branco/15 pt-6">
              <span className="font-display text-4xl text-vermelho">{pad(i + 1)}</span>
              <p className="mt-4 font-display text-xl text-fg">{step.name[lang]}</p>
              <p className="mt-2 text-base leading-relaxed text-fg/70">{step.text[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* The pieces, as photographed in place. */}
      <section data-theme="preto" className="px-6 py-16 md:px-12 md:py-24">
        <Head label={c.pieces.label[lang]} title={c.pieces.title[lang]} />
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {portrait.map((p) => (
            <article key={p.slug}>
              <div className="relative aspect-[9/16] overflow-hidden rounded-[1.25rem] border border-branco/10">
                <Image src={p.src} alt={p.title} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
              </div>
              <h3 className="mt-5 font-display text-xl leading-tight text-fg md:text-2xl">{p.title}</h3>
              <p className="label mt-1 text-[0.85rem] text-fg/50">{p.client[lang]}</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg/70 md:text-base">{p.about[lang]}</p>
            </article>
          ))}
        </div>
        {wide.map((p) => (
          <article key={p.slug} className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.25rem] border border-branco/10">
              <Image src={p.src} alt={p.title} fill sizes="(min-width: 1024px) 60vw, 90vw" className="object-cover" />
            </div>
            <div>
              <h3 className="font-display text-xl leading-tight text-fg md:text-2xl">{p.title}</h3>
              <p className="label mt-1 text-[0.85rem] text-fg/50">{p.client[lang]}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-fg/70 md:text-base">{p.about[lang]}</p>
            </div>
          </article>
        ))}
      </section>

      <section data-theme="preto" className="px-6 pb-20 pt-16 md:px-12 md:pb-28 md:pt-24">
        <Head label={c.takeaway.label[lang]} title={c.takeaway.title[lang]} text={c.takeaway.text[lang]} />
      </section>

      <CtaSection lang={lang} t={t} />
    </>
  );
}
