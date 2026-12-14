"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { uiCopy } from "@/lib/i18n";
import { studentProfiles } from "@/lib/site-data";
import { EditorialText } from "./EditorialText";
import { useLanguage } from "./LanguageProvider";
import { NametagCard } from "./NametagCard";

/**
 * Split-panel Hero:
 * - Clean vertical navy left strip + bright white left panel with untouched 3:4 / 4:6 portrait nametag card
 * - Deep navy right editorial panel combining core facts (Akademik, Magang), concise agency description
 *   (Kumtura Digital Solutions), capstone/role summary, and horizontal side-by-side equal-height buttons.
 */
export function HeroSection() {
  const { lang } = useLanguage();
  const profile = studentProfiles[lang];
  const copy = uiCopy[lang].hero;

  return (
    <section
      id="profil"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 mx-auto max-w-6xl px-4 pt-6 pb-8 sm:px-6 md:pt-8 md:pb-10 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-[6px] border border-[#353A4C]/15 bg-white shadow-[0_22px_54px_rgba(35,44,74,0.16)]">
        <div className="grid grid-cols-1 lg:grid-cols-[40px_minmax(0,404px)_1fr]">
          {/* Clean Left Vertical Navy Strip */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col items-center justify-end bg-gradient-to-b from-[#367ADF] via-[#394988] to-[#262E52] py-6"
          >
            <span
              className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#AED5F5]"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              KUMTURA &middot; 2026
            </span>
          </div>

          {/* Left Bright White Panel with Untouched Portrait (3:4 / 4:6) Nametag Card */}
          <div className="relative flex items-center justify-center bg-white px-5 py-6 sm:px-6 sm:py-7">
            <NametagCard />
          </div>

          {/* Right Deep Navy Editorial Panel */}
          <div className="relative z-10 flex flex-col justify-between bg-gradient-to-br from-[#367ADF] via-[#394988] to-[#29304E] px-6 py-8 text-white sm:px-9 sm:py-10 lg:px-11 lg:py-10">
            {/* Subtle Charcoal Depth Vignette on Right Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#24293D]/45 to-transparent"
            />

            <div className="relative z-10">
              {/* Primary Display Headline */}
              <h1
                id="hero-heading"
                className="font-sans text-[clamp(2.1rem,4.2vw,3.2rem)] font-bold leading-none tracking-[0.04em] text-white"
              >
                {copy.displayTitle}
              </h1>

              {/* Core Facts Grid: Akademik & Magang (Zero Duplication) */}
              <dl className="mt-6 grid grid-cols-1 gap-5 border-y border-[#AED5F5]/22 py-4.5 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#AED5F5]">
                    {copy.academicLabel}
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-semibold leading-snug text-white">
                    {profile.university} &middot; {profile.faculty}
                  </dd>
                  <dd className="mt-1 text-sm text-[#E8EFF8]">
                    {profile.major} &middot; {profile.semester}
                  </dd>
                </div>

                <div className="sm:border-l sm:border-[#AED5F5]/20 sm:pl-6">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#AED5F5]">
                    {copy.internshipLabel}
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-semibold leading-snug text-white">
                    {profile.organizationShort}
                  </dd>
                  <dd className="mt-1 text-sm text-[#E8EFF8]">
                    {profile.period}
                  </dd>
                </div>
              </dl>

              {/* Concise Agency Description (Moved from ArchiveIntroStack) + Capstone & Role */}
              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#AED5F5]">
                    {copy.agencyLabel}
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#E8EFF8]">
                    <EditorialText text={profile.organizationPublicSummary} />
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#AED5F5]">
                    {copy.spotlightLabel}
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#F5F8FC]">
                    <EditorialText text={copy.spotlightText} />
                  </p>
                </div>
              </div>

              {/* Editorial Summary Metrics Bar: 16 Minggu, Periode, 113 Hari */}
              <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#AED5F5]/22 pt-4 sm:grid-cols-3">
                <div className="rounded-[4px] border border-[#AED5F5]/22 bg-[#242B47]/45 px-3.5 py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#AED5F5]">
                    {copy.statsWeeksLabel}
                  </dt>
                  <dd className="mt-0.5 text-[13.5px] font-bold text-white">
                    {copy.statsWeeksValue}
                  </dd>
                </div>
                <div className="rounded-[4px] border border-[#AED5F5]/22 bg-[#242B47]/45 px-3.5 py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#AED5F5]">
                    {copy.statsPeriodLabel}
                  </dt>
                  <dd className="mt-0.5 text-[13.5px] font-bold text-white">
                    {copy.statsPeriodValue}
                  </dd>
                </div>
                <div className="rounded-[4px] border border-[#AED5F5]/22 bg-[#242B47]/45 px-3.5 py-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#AED5F5]">
                    {copy.statsDaysLabel}
                  </dt>
                  <dd className="mt-0.5 text-[13.5px] font-bold text-white">
                    {copy.statsDaysValue}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Side-by-Side Horizontal Equal-Height Action Buttons */}
            <div className="relative z-10 mt-7 flex flex-col gap-3 border-t border-[#AED5F5]/22 pt-5 sm:flex-row sm:items-stretch">
              <a
                href="#papan-mingguan"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[5px] bg-[#AED5F5] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.07em] text-[#141824] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4FACE5]"
              >
                <span>{copy.ctaBoard}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <Link
                href="/minggu/minggu-01"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-[5px] border border-[#AED5F5]/55 bg-[#242B47]/55 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.07em] text-white whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#141824]"
              >
                {copy.ctaFirstWeek}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
