"use client";

import BackToTop from "@/components/BackToTop";
import { useI18n } from "@/i18n/I18nProvider";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-8 label text-[0.85rem] text-fg/70 sm:text-[0.95rem] md:px-12">
      <span>Pedro Henrique | Resende, RJ · {t.footer.madeBy}</span>
      <BackToTop />
    </footer>
  );
}
