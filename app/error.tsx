"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { EditorialText } from "@/components/EditorialText";
import { useLanguage } from "@/components/LanguageProvider";
import { uiCopy } from "@/lib/i18n";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { lang } = useLanguage();
  const t = uiCopy[lang].errorPage;

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 py-16">
      <div className="w-full rounded-[6px] border border-[#353A4C]/18 border-t-[3px] border-t-[#353A4C] bg-white p-7 sm:p-9 shadow-[0_16px_42px_rgba(35,44,74,0.09)]">
        <h1 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-[#353A4C]">
          <EditorialText text={t.heading} />
        </h1>
        <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#353A4C]/85">
          <EditorialText text={t.desc} />
        </p>
        {error?.message && (
          <p className="mt-4 rounded-[4px] border border-[#394988]/20 bg-[#F4F8FC] px-3.5 py-2.5 font-sans text-xs text-[#353A4C]">
            {t.detailPrefix} {error.message}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#353A4C] bg-[#353A4C] px-5 py-2.5 font-sans text-sm font-bold text-white transition-colors hover:bg-[#394988]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.retryBtn}</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-[4px] border border-[#353A4C]/22 bg-[#F4F7FB] px-5 py-2.5 font-sans text-sm font-bold text-[#353A4C] transition-colors hover:border-[#394988] hover:bg-[#AED5F5]/45"
          >
            {t.homeBtn}
          </Link>
        </div>
      </div>
    </main>
  );
}
