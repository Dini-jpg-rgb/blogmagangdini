"use client";

import Link from "next/link";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { uiCopy } from "@/lib/i18n";

export default function WeekNotFound() {
  const { lang } = useLanguage();
  const t = uiCopy[lang].notFound;

  return (
    <>
      <Navbar />
      <main
        id="konten-utama"
        className="mx-auto flex flex-1 max-w-2xl flex-col items-center justify-center px-4 py-16"
      >
        <div className="w-full rounded-[6px] border border-[#353A4C]/18 border-t-[3px] border-t-[#353A4C] bg-white p-8 text-center shadow-[0_16px_40px_rgba(35,44,74,0.09)]">
          <span className="inline-block rounded-[4px] border border-[#353A4C]/18 bg-[#F4F7FB] px-3 py-1 text-xs font-bold tracking-widest text-[#394988]">
            {t.codeLabel}
          </span>
          <h1 className="mt-3 font-editorial text-2xl sm:text-3xl font-semibold text-[#353A4C]">
            {t.heading}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#353A4C]/85">
            {t.desc}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/#papan-mingguan"
              className="inline-flex min-h-[44px] items-center rounded-[4px] border border-[#353A4C] bg-[#353A4C] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#394988]"
            >
              {t.backBtn}
            </Link>
            <Link
              href="/minggu/minggu-01"
              className="inline-flex min-h-[44px] items-center rounded-[4px] border border-[#353A4C]/22 bg-[#F4F7FB] px-5 py-2.5 text-sm font-bold text-[#353A4C] transition-colors hover:border-[#394988] hover:bg-[#AED5F5]/45"
            >
              {t.firstWeekBtn}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
