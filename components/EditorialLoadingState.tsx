"use client";

import { uiCopy } from "@/lib/i18n";
import { EditorialText } from "./EditorialText";
import { useLanguage } from "./LanguageProvider";

/**
 * Unified editorial loading screen & skeleton matching the crisp-white canvas,
 * deep-navy accents (#353A4C / #394988 / #367ADF / #4FACE5 / #AED5F5),
 * Newsreader editorial serif headings, and Plus Jakarta Sans body copy.
 */
export function EditorialLoadingState({
  variant = "home",
}: {
  variant?: "home" | "detail";
}) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].loading;
  const heading = variant === "detail" ? copy.detailHeading : copy.homeHeading;
  const description = variant === "detail" ? copy.detailDesc : copy.homeDesc;

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div
        className={`mx-auto rounded-[6px] border border-[#353A4C]/18 border-t-[3px] border-t-[#353A4C] bg-white px-6 py-8 sm:px-10 sm:py-10 shadow-[0_14px_38px_rgba(35,44,74,0.08)] ${
          variant === "detail" ? "max-w-4xl" : "max-w-5xl"
        }`}
      >
        {/* Top Loading Status Header */}
        <div className="flex flex-col gap-2 border-b border-[#353A4C]/14 pb-6">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-[#367ADF] animate-pulse"
            />
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#394988]">
              {copy.statusLabel}
            </span>
          </div>

          <h1 className="font-editorial text-2xl sm:text-[2rem] font-semibold leading-tight tracking-tight text-[#353A4C]">
            <EditorialText text={heading} />
          </h1>

          <p className="max-w-xl font-sans text-sm sm:text-[15px] leading-relaxed text-[#353A4C]/80">
            <EditorialText text={description} />
          </p>

          {/* Subtle Blue Progress Track */}
          <div
            aria-hidden="true"
            className="mt-2 h-1 w-full max-w-xs overflow-hidden rounded-full bg-[#AED5F5]/45"
          >
            <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#394988] via-[#367ADF] to-[#4FACE5] animate-pulse" />
          </div>
        </div>

        {/* Cohesive Editorial Skeleton Preview */}
        {variant === "home" ? (
          <div
            aria-hidden="true"
            className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            <div className="rounded-[6px] border border-[#353A4C]/12 bg-[#F4F8FC] p-5 lg:col-span-5">
              <div className="mx-auto aspect-[3/4] max-w-[230px] rounded-[4px] bg-[#AED5F5]/35 animate-pulse" />
            </div>
            <div className="flex flex-col justify-between rounded-[6px] bg-gradient-to-br from-[#394988]/92 to-[#353A4C] p-6 lg:col-span-7">
              <div className="space-y-3.5">
                <div className="h-8 w-2/3 rounded bg-white/25 animate-pulse" />
                <div className="h-3.5 w-full rounded bg-[#AED5F5]/25 animate-pulse" />
                <div className="h-3.5 w-5/6 rounded bg-[#AED5F5]/20 animate-pulse" />
                <div className="h-3.5 w-4/5 rounded bg-[#AED5F5]/20 animate-pulse" />
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="h-11 rounded-[4px] bg-[#AED5F5]/45 animate-pulse" />
                <div className="h-11 rounded-[4px] bg-white/20 animate-pulse" />
              </div>
            </div>
          </div>
        ) : (
          <div aria-hidden="true" className="mt-7 space-y-5">
            <div className="aspect-[16/9] w-full rounded-[2px] border border-[#353A4C]/12 bg-[#F4F8FC] animate-pulse" />
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-full rounded bg-[#353A4C]/10 animate-pulse" />
              <div className="h-4 w-11/12 rounded bg-[#353A4C]/10 animate-pulse" />
              <div className="h-4 w-4/5 rounded bg-[#353A4C]/10 animate-pulse" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
