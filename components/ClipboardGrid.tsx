"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw, Search } from "lucide-react";
import { getMonthLabel, getWeekOrdinal, uiCopy } from "@/lib/i18n";
import type { WeekMeta } from "@/lib/logbook";
import { EditorialPhotoPlate, EditionSpotlight } from "./EditionSpotlight";
import { EditorialText } from "./EditorialText";
import { useLanguage } from "./LanguageProvider";
import { useToast } from "./ToastProvider";

const phaseIds = [0, 1, 2, 3, 4];
const CURATED_SPOTLIGHT_WEEKS = [1, 5, 10, 13, 15, 16];

export function ClipboardGrid({ weeks }: { weeks: WeekMeta[] }) {
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const copy = uiCopy[lang].clipboard;
  const toastCopy = uiCopy[lang].toast;
  const [selectedMonth, setSelectedMonth] = useState<number>(0);
  const [query, setQuery] = useState<string>("");

  const filteredWeeks = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return weeks.filter((item) => {
      const matchesMonth =
        selectedMonth === 0 || item.monthIndex === selectedMonth;
      if (!matchesMonth) return false;
      if (!normalized) return true;
      const haystack = [
        `minggu ${item.week}`,
        `week ${item.week}`,
        getWeekOrdinal(item.week, "id"),
        getWeekOrdinal(item.week, "en"),
        item.title,
        item.titleEn,
        item.summary,
        item.summaryEn,
        item.period,
        item.periodEn,
        ...item.focus,
        ...item.focusEn,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [weeks, selectedMonth, query]);

  const hasFilters = selectedMonth !== 0 || query.trim().length > 0;

  const spotlightPool = useMemo(() => {
    if (!hasFilters) {
      const curated = weeks.filter((item) =>
        CURATED_SPOTLIGHT_WEEKS.includes(item.week)
      );
      return curated.length > 0 ? curated : weeks;
    }
    return filteredWeeks;
  }, [weeks, filteredWeeks, hasFilters]);

  const spotlightPoolKey = `${selectedMonth}-${query.trim()}`;

  function resetFilters() {
    setSelectedMonth(0);
    setQuery("");
    showToast(toastCopy.filtersReset, "info");
  }

  return (
    <section
      id="papan-mingguan"
      aria-labelledby="clipboard-heading"
      className="defer-section scroll-mt-24 mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      {/* Realistic Crisp White Archival Press Sheet with Deep Navy Top Rule */}
      <div className="rounded-[6px] border border-[#353A4C]/18 border-t-[3px] border-t-[#353A4C] bg-white px-5 py-8 sm:px-9 sm:py-11 shadow-[0_14px_38px_rgba(35,44,74,0.08)]">
        {/* Masthead Header & Search */}
        <div className="flex flex-col gap-5 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="clipboard-heading"
              className="font-editorial text-[clamp(1.9rem,3.6vw,2.65rem)] font-semibold leading-[1.12] tracking-tight text-[#353A4C]"
            >
              {copy.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#353A4C]/85">
              {copy.description}
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label
              htmlFor="cari-logbook"
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-[#394988]"
            >
              {copy.searchLabel}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#394988]"
                aria-hidden="true"
              />
              <input
                id="cari-logbook"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                className="min-h-[44px] w-full rounded-[4px] border border-[#353A4C]/25 bg-[#FAFBFD] pl-9 pr-3 py-2 text-sm text-[#353A4C] placeholder:text-[#394988]/65 transition-colors focus:border-[#367ADF] focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Hairline Rubric Filter Strip (4 Months covering Weeks 1-16) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#353A4C]/18 py-3">
          <div
            role="group"
            aria-label={copy.filterAria}
            className="flex flex-wrap items-center gap-1.5"
          >
            {phaseIds.map((phaseId) => {
              const isActive = selectedMonth === phaseId;
              return (
                <button
                  key={phaseId}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedMonth(phaseId)}
                  className={`min-h-[44px] rounded-[4px] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                    isActive
                      ? "bg-[#353A4C] text-white"
                      : "text-[#353A4C] hover:bg-[#F4F7FB] hover:text-[#394988]"
                  }`}
                >
                  {getMonthLabel(phaseId, lang)}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="text-xs font-bold uppercase tracking-[0.08em] text-[#394988]"
          >
            {copy.showingPrefix} {filteredWeeks.length} {copy.showingMiddle}{" "}
            {weeks.length} {copy.showingSuffix}
          </p>
        </div>

        {/* Empty States */}
        {weeks.length === 0 ? (
          <div className="mt-8 border border-dashed border-[#353A4C]/25 bg-[#F8FAFD] p-8 text-center">
            <h3 className="font-editorial text-xl font-semibold text-[#353A4C]">
              {copy.emptyNoFilesTitle}
            </h3>
            <p className="mt-2 text-[15px] text-[#353A4C]">
              {copy.emptyNoFilesDesc}
            </p>
          </div>
        ) : filteredWeeks.length === 0 ? (
          <div className="mx-auto mt-8 max-w-lg border border-[#353A4C]/20 bg-[#F8FAFD] p-8 text-center">
            <h3 className="font-editorial text-xl font-semibold text-[#353A4C]">
              {copy.emptyFilterTitle}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#353A4C]">
              {copy.emptyFilterDescPrefix}{" "}
              <strong className="text-[#394988]">
                {query.trim() ? `"${query.trim()}"` : copy.emptyFilterActive}
              </strong>{" "}
              {copy.emptyFilterDescSuffix}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-[#353A4C] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#394988]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{copy.resetBtn}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="mt-8">
            {/* Isolated Looping Lead Spotlight */}
            <EditionSpotlight
              key={spotlightPoolKey}
              pool={spotlightPool}
              lang={lang}
            />

            {/* COMPLETE WEEKLY CATALOG BELOW (All 16 Weeks Through 14 Dec 2026) */}
            <div className="mt-8">
              <div className="flex items-baseline justify-between border-b border-[#353A4C]/16 pb-3">
                <h3 className="font-editorial text-xl font-semibold text-[#353A4C]">
                  {copy.catalogHeading}
                </h3>
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#394988]">
                  {filteredWeeks.length} {copy.showingSuffix}
                </span>
              </div>

              <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {filteredWeeks.map((week) => {
                  const weekLabel = getWeekOrdinal(week.week, lang);
                  const monthLabel = getMonthLabel(week.monthIndex, lang);
                  const localizedTitle =
                    lang === "en" ? week.titleEn : week.title;
                  const localizedSummary =
                    lang === "en" ? week.summaryEn : week.summary;
                  const localizedPeriod =
                    lang === "en" ? week.periodEn : week.period;
                  const leadPhoto = week.photos[0];
                  const photoCaption =
                    leadPhoto && lang === "en" && leadPhoto.captionEn
                      ? leadPhoto.captionEn
                      : leadPhoto?.caption ?? localizedTitle;

                  return (
                    <li
                      key={week.slug}
                      className="min-w-0 flex border-b border-[#353A4C]/14 md:max-lg:odd:border-r md:max-lg:odd:border-[#353A4C]/14 lg:border-r lg:border-[#353A4C]/14 lg:[&:nth-child(3n)]:border-r-0"
                    >
                      <Link
                        href={`/minggu/${week.slug}`}
                        className="group flex w-full flex-col justify-between px-0 py-6 md:px-5 lg:px-6 transition-colors hover:bg-[#F7FAFD]"
                      >
                        <div>
                          <EditorialPhotoPlate
                            src={leadPhoto?.src}
                            alt={photoCaption}
                            placeholderLabel={copy.thumbPlaceholder}
                          />

                          <p className="mt-4 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#394988]">
                            {weekLabel} &middot; {localizedPeriod}
                          </p>

                          <h4 className="mt-2 font-editorial text-[1.28rem] font-semibold leading-[1.24] tracking-tight text-[#353A4C] transition-colors duration-200 group-hover:text-[#367ADF]">
                            <EditorialText text={localizedTitle} />
                          </h4>

                          <p className="mt-2 text-sm leading-relaxed text-[#353A4C]/85 line-clamp-2">
                            <EditorialText text={localizedSummary} />
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#353A4C]/12 pt-3 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#394988]">
                          <span className="text-[#353A4C]/75">{monthLabel}</span>
                          <span className="inline-flex items-center gap-1 transition-colors group-hover:text-[#367ADF]">
                            <span>{copy.readLabel}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
