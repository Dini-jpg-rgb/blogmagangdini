"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { EditorialText } from "./EditorialText";
import { uiCopy, type Lang } from "@/lib/i18n";
import { reflectionDataByLang } from "@/lib/site-data";
import { SpiralBindingRow, SpiralSpineVertical } from "./ScrapbookChrome";

const TAB_STYLES = [
  { bgClass: "bg-[#AED5F5]", textClass: "text-[#141824]" },
  { bgClass: "bg-[#4FACE5]", textClass: "text-[#141824]" },
  { bgClass: "bg-[#394988]", textClass: "text-white" },
  { bgClass: "bg-[#353A4C]", textClass: "text-white" },
];

function LeftPageContent({
  spreadIndex,
  lang,
}: {
  spreadIndex: number;
  lang: Lang;
}) {
  const t = uiCopy[lang].reflection;
  const data = reflectionDataByLang[lang];

  if (spreadIndex === 0) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#353A4C]/20 pb-3 text-[11px] font-bold uppercase tracking-[0.1em]">
            <span className="text-[#394988]">{t.ch1Tag}</span>
            <span className="text-[#353A4C]/75">{t.pagePrefix} 01</span>
          </div>
          <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-[#353A4C]">
            {t.ch1Title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#353A4C]/90">
            <EditorialText text={t.ch1Desc} lang={lang} />
          </p>
          <ul className="mt-5 space-y-3.5">
            {data.hardSkills.slice(0, 2).map((item) => (
              <li
                key={item.skill}
                className="border-l-2 border-l-[#394988] border border-[#353A4C]/15 bg-[#F6F9FC] p-4"
              >
                <p className="text-sm font-bold text-[#353A4C]">
                  <EditorialText text={item.skill} lang={lang} />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#353A4C]/90">
                  <EditorialText text={item.note} lang={lang} />
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#394988]/22 bg-white px-2 py-0.5 text-[11px] font-bold text-[#394988]"
                    >
                      <EditorialText text={tool} lang={lang} />
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (spreadIndex === 1) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#353A4C]/20 pb-3 text-[11px] font-bold uppercase tracking-[0.1em]">
            <span className="text-[#394988]">{t.ch2Tag}</span>
            <span className="text-[#353A4C]/75">{t.pagePrefix} 03</span>
          </div>
          <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-[#353A4C]">
            {t.ch2Title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#353A4C]/90">
            {t.ch2Desc}
          </p>
          <ul className="mt-5 space-y-3.5">
            {data.softSkills.slice(0, 2).map((item) => (
              <li
                key={item.skill}
                className="border-l-2 border-l-[#394988] border border-[#353A4C]/15 bg-[#F6F9FC] p-4"
              >
                <span className="inline-block bg-[#AED5F5] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#141824]">
                  {item.context}
                </span>
                <p className="mt-2 text-sm font-bold text-[#353A4C]">
                  <EditorialText text={item.skill} lang={lang} />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#353A4C]/90">
                  <EditorialText text={item.note} lang={lang} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (spreadIndex === 2) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#353A4C]/20 pb-3 text-[11px] font-bold uppercase tracking-[0.1em]">
            <span className="text-[#394988]">{t.ch3Tag}</span>
            <span className="text-[#353A4C]/75">{t.pagePrefix} 05</span>
          </div>
          <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-[#353A4C]">
            {t.ch3Title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#353A4C]/90">
            {t.ch3Desc}
          </p>
          <div className="mt-5 space-y-3.5">
            {data.challenges.slice(0, 2).map((entry, idx) => (
              <div
                key={entry.challenge}
                className="border-l-2 border-l-[#353A4C] border border-[#353A4C]/15 bg-[#F6F9FC] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.07em]">
                  <span className="text-[#394988]">
                    {t.ch3ChallengePrefix} 0{idx + 1}
                  </span>
                  <span className="text-[#353A4C]/75">{entry.weekRef}</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#353A4C]">
                  <EditorialText text={entry.challenge} lang={lang} />
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#353A4C]/90">
                  <strong className="font-bold text-[#394988]">
                    {t.ch3SolutionLabel}
                  </strong>{" "}
                  <EditorialText text={entry.solution} lang={lang} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-[#353A4C]/20 pb-3 text-[11px] font-bold uppercase tracking-[0.1em]">
          <span className="text-[#394988]">{t.ch4Tag}</span>
          <span className="text-[#353A4C]/75">{t.pagePrefix} 07</span>
        </div>
        <h3 className="mt-4 font-editorial text-2xl font-semibold leading-snug text-[#353A4C]">
          {t.ch4Title}
        </h3>
        <p className="mt-3 font-editorial text-[1.06rem] leading-relaxed text-[#353A4C]">
          <EditorialText text={data.conclusion} lang={lang} />
        </p>

        <div className="mt-5 border-l-4 border-l-[#394988] border border-[#353A4C]/16 bg-[#F4F8FC] p-4">
          <p className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
            {t.ch4HighlightsTitle}
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm font-medium text-[#353A4C]">
            {t.ch4Highlights.map((item) => (
              <li key={item}>
                <EditorialText text={item} lang={lang} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function RightPageContent({
  spreadIndex,
  lang,
}: {
  spreadIndex: number;
  lang: Lang;
}) {
  const t = uiCopy[lang].reflection;
  const data = reflectionDataByLang[lang];

  if (spreadIndex === 0) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#353A4C]/20 pb-3 text-[11px] font-bold uppercase tracking-[0.1em]">
            <span className="text-[#394988]">{t.ch1RightTag}</span>
            <span className="text-[#353A4C]/75">{t.pagePrefix} 02</span>
          </div>

          <ul className="mt-5 space-y-3.5">
            {data.hardSkills.slice(2).map((item) => (
              <li
                key={item.skill}
                className="border-l-2 border-l-[#394988] border border-[#353A4C]/15 bg-[#F6F9FC] p-4"
              >
                <p className="text-sm font-bold text-[#353A4C]">
                  <EditorialText text={item.skill} lang={lang} />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#353A4C]/90">
                  <EditorialText text={item.note} lang={lang} />
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#394988]/22 bg-[#AED5F5]/45 px-2 py-0.5 text-[11px] font-bold text-[#353A4C]"
                    >
                      <EditorialText text={tool} lang={lang} />
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-l-4 border-l-[#353A4C] border border-[#353A4C]/16 bg-[#EDF4FC] p-4">
            <p className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
              {t.ch1NoteTitle}
            </p>
            <p className="mt-1.5 font-editorial text-base italic leading-relaxed text-[#353A4C]">
              <EditorialText text={t.ch1NoteDesc} lang={lang} />
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (spreadIndex === 1) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#353A4C]/20 pb-3 text-[11px] font-bold uppercase tracking-[0.1em]">
            <span className="text-[#394988]">{t.ch2RightTag}</span>
            <span className="text-[#353A4C]/75">{t.pagePrefix} 04</span>
          </div>

          <ul className="mt-5 space-y-3.5">
            {data.softSkills.slice(2).map((item) => (
              <li
                key={item.skill}
                className="border-l-2 border-l-[#394988] border border-[#353A4C]/15 bg-[#F6F9FC] p-4"
              >
                <span className="inline-block bg-[#4FACE5]/75 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#141824]">
                  {item.context}
                </span>
                <p className="mt-2 text-sm font-bold text-[#353A4C]">
                  <EditorialText text={item.skill} lang={lang} />
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#353A4C]/90">
                  <EditorialText text={item.note} lang={lang} />
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-l-4 border-l-[#353A4C] border border-[#353A4C]/16 bg-[#EDF4FC] p-4">
            <p className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
              {t.ch2NoteTitle}
            </p>
            <p className="mt-1.5 font-editorial text-base italic leading-relaxed text-[#353A4C]">
              {t.ch2NoteDesc}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (spreadIndex === 2) {
    const thirdChallenge = data.challenges[2];
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#353A4C]/20 pb-3 text-[11px] font-bold uppercase tracking-[0.1em]">
            <span className="text-[#394988]">{t.ch3RightTag}</span>
            <span className="text-[#353A4C]/75">{t.pagePrefix} 06</span>
          </div>

          {thirdChallenge && (
            <div className="mt-5 border-l-4 border-l-[#353A4C] border border-[#353A4C]/18 bg-[#F6F9FC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.07em]">
                <span className="text-[#394988]">
                  {t.ch3ChallengePrefix} 03
                </span>
                <span className="text-[#353A4C]/75">
                  {thirdChallenge.weekRef}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-[#353A4C]">
                <EditorialText text={thirdChallenge.challenge} lang={lang} />
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#353A4C]/90">
                <strong className="font-bold text-[#394988]">
                  {t.ch3SolutionLabel}
                </strong>{" "}
                <EditorialText text={thirdChallenge.solution} lang={lang} />
              </p>
            </div>
          )}

          <div className="mt-5 border border-[#353A4C]/16 bg-[#EDF4FC] p-4">
            <p className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
              {t.ch3PatternTitle}
            </p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm text-[#353A4C]">
              {t.ch3Patterns.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-[#353A4C]/20 pb-3 text-[11px] font-bold uppercase tracking-[0.1em]">
          <span className="text-[#394988]">{t.ch4RightTag}</span>
          <span className="text-[#353A4C]/75">{t.pagePrefix} 08</span>
        </div>

        <div className="mt-5 border-l-4 border-l-[#394988] border border-[#353A4C]/18 bg-[#F4F8FC] p-5">
          <h3 className="font-editorial text-xl font-semibold text-[#353A4C]">
            {t.ch4AdviceTitle}
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-4 text-sm leading-relaxed text-[#353A4C]">
            {data.adviceForNextStudents.map((tip) => (
              <li key={tip}>
                <EditorialText text={tip} lang={lang} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ReflectionSpread() {
  const { lang } = useLanguage();
  const t = uiCopy[lang].reflection;
  const bookTabs = t.tabs.map((tab, idx) => ({
    id: idx,
    ...tab,
    ...TAB_STYLES[idx],
  }));

  const [activeSpread, setActiveSpread] = useState(0);
  const [flipState, setFlipState] = useState<{
    from: number;
    to: number;
    direction: "forward" | "backward";
  } | null>(null);
  const [mobileAnimDir, setMobileAnimDir] = useState<"next" | "prev" | null>(
    null
  );
  const flipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  function goToSpread(targetIndex: number) {
    if (
      targetIndex < 0 ||
      targetIndex >= bookTabs.length ||
      targetIndex === activeSpread
    ) {
      return;
    }

    const direction = targetIndex > activeSpread ? "forward" : "backward";

    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setActiveSpread(targetIndex);
      setFlipState(null);
      setMobileAnimDir(null);
      return;
    }

    setFlipState({ from: activeSpread, to: targetIndex, direction });
    setMobileAnimDir(direction === "forward" ? "next" : "prev");

    flipTimerRef.current = window.setTimeout(() => {
      setActiveSpread(targetIndex);
      setFlipState(null);
      flipTimerRef.current = null;
    }, 560);
  }

  const displayedSpread = flipState ? flipState.to : activeSpread;
  const staticLeftIndex = flipState
    ? flipState.direction === "forward"
      ? flipState.from
      : flipState.to
    : activeSpread;
  const staticRightIndex = flipState
    ? flipState.direction === "forward"
      ? flipState.to
      : flipState.from
    : activeSpread;

  const leafFrontIndex = flipState
    ? flipState.direction === "forward"
      ? flipState.from
      : flipState.to
    : activeSpread;
  const leafBackIndex = flipState
    ? flipState.direction === "forward"
      ? flipState.to
      : flipState.from
    : activeSpread;

  const currentTab = bookTabs[displayedSpread];

  return (
    <section
      id="refleksi"
      aria-labelledby="reflection-heading"
      className="defer-section scroll-mt-24 mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2
            id="reflection-heading"
            className="font-editorial text-[clamp(1.9rem,3.6vw,2.65rem)] font-semibold leading-[1.12] tracking-tight text-[#353A4C]"
          >
            {t.heading}
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-[#353A4C]/85">
          <EditorialText text={t.description} lang={lang} />
        </p>
      </div>

      {/* Protruding Colored Editorial Index Tabs along Top Edge of Deep Navy Hardcover */}
      <div
        role="tablist"
        aria-label={t.tabListAria}
        className="flex flex-wrap items-end gap-1.5 px-2 sm:px-5 -mb-[1px] relative z-20"
      >
        {bookTabs.map((tab) => {
          const isSelected = displayedSpread === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`book-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls="reflection-book-panel"
              onClick={() => goToSpread(tab.id)}
              className={`min-h-[44px] rounded-t-[6px] border border-b-0 border-[#353A4C]/35 px-3.5 sm:px-4 py-2 text-left transition-transform duration-200 ${tab.bgClass} ${tab.textClass} ${
                isSelected
                  ? "-translate-y-1 font-bold pb-3"
                  : "opacity-92 font-semibold hover:-translate-y-0.5"
              }`}
            >
              <span className="block text-[10.5px] uppercase tracking-[0.1em] opacity-90">
                {tab.shortLabel}
              </span>
              <span className="mt-0.5 block text-xs sm:text-sm leading-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Realistic Deep Charcoal-Navy Hardcover Holding Crisp Warm-White Lined Pages */}
      <div
        id="reflection-book-panel"
        role="tabpanel"
        aria-labelledby={`book-tab-${currentTab.id}`}
        className="relative rounded-[10px] rounded-tl-[4px] border border-[#242938] bg-[#353A4C] p-3 sm:p-5 shadow-[0_20px_48px_rgba(33,43,74,0.18)]"
      >
        {/* Mobile Single-Page View (< lg) */}
        <div className="lg:hidden">
          <SpiralBindingRow count={9} />
          <div
            key={`mobile-spread-${displayedSpread}`}
            className={`lined-paper rounded-[4px] border border-[#353A4C]/25 p-5 sm:p-7 space-y-7 ${
              mobileAnimDir === "next"
                ? "mobile-turn-next"
                : mobileAnimDir === "prev"
                ? "mobile-turn-prev"
                : ""
            }`}
          >
            <LeftPageContent spreadIndex={displayedSpread} lang={lang} />
            <div className="border-t border-[#353A4C]/18 pt-6">
              <RightPageContent spreadIndex={displayedSpread} lang={lang} />
            </div>

            {/* Inside-page flip controls on mobile */}
            <div className="border-t border-[#353A4C]/16 pt-4 flex flex-wrap items-center justify-between gap-2">
              {displayedSpread > 0 ? (
                <button
                  type="button"
                  onClick={() => goToSpread(displayedSpread - 1)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[#353A4C]/28 bg-[#F4F7FB] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#353A4C] transition-colors hover:border-[#394988] hover:bg-[#AED5F5]/55"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{t.flipPrevBtn}</span>
                </button>
              ) : (
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#394988]">
                  {currentTab.pagePair}
                </span>
              )}

              {displayedSpread < bookTabs.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToSpread(displayedSpread + 1)}
                  className="page-corner-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[#353A4C]/45 bg-white pl-3.5 pr-8 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#353A4C] transition-colors hover:bg-[#AED5F5]/55"
                >
                  <span>{t.flipNextBtn}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToSpread(0)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[#353A4C] bg-[#353A4C] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#394988]"
                >
                  <span>{t.backToFirstChapter}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Desktop 2-Page Open Book Spread with True 3D Page-Flip Leaf (lg+) */}
        <div className="hidden lg:block book-scene relative">
          <div className="relative grid grid-cols-[1fr_auto_1fr] items-stretch min-h-[540px]">
            {/* Left Stationary Lined Page */}
            <div className="relative lined-paper book-gutter-left rounded-l-[4px] border border-[#353A4C]/25 p-7 xl:p-8 flex flex-col justify-between">
              <LeftPageContent spreadIndex={staticLeftIndex} lang={lang} />

              {/* Bottom-left page-back trigger */}
              <div className="mt-6 pt-3 border-t border-[#353A4C]/16 flex items-center justify-between">
                {displayedSpread > 0 ? (
                  <button
                    type="button"
                    onClick={() => goToSpread(displayedSpread - 1)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[#353A4C]/28 bg-[#F4F7FB] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#353A4C] transition-colors hover:border-[#394988] hover:bg-[#AED5F5]/55"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>{t.flipPrevBtn}</span>
                  </button>
                ) : (
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#394988]">
                    {t.bookStartLabel}
                  </span>
                )}
              </div>
            </div>

            {/* Center Spiral Spine */}
            <SpiralSpineVertical count={11} />

            {/* Right Stationary Lined Page with Curled Corner Trigger */}
            <div className="relative lined-paper book-gutter-right rounded-r-[4px] border border-[#353A4C]/25 p-7 xl:p-8 flex flex-col justify-between">
              <RightPageContent spreadIndex={staticRightIndex} lang={lang} />

              {/* Bottom-right curled corner page-next trigger */}
              <div className="mt-6 pt-3 border-t border-[#353A4C]/16 flex items-center justify-end">
                {displayedSpread < bookTabs.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToSpread(displayedSpread + 1)}
                    className="page-corner-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[#353A4C]/45 bg-white pl-3.5 pr-8 py-2 text-xs font-bold uppercase tracking-[0.06em] text-[#353A4C] transition-colors hover:bg-[#AED5F5]/55"
                  >
                    <span>{t.flipNextBtn}</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => goToSpread(0)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[#353A4C] bg-[#353A4C] px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#394988]"
                  >
                    <span>{t.backToFirstChapter}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Animated 3D Turning Page Leaf across the Center Spine */}
            {flipState && (
              <div
                aria-hidden="true"
                className={`book-flip-leaf ${
                  flipState.direction === "forward"
                    ? "book-flip-leaf-forward"
                    : "book-flip-leaf-backward"
                }`}
              >
                <div className="book-leaf-front lined-paper book-gutter-right border border-[#353A4C]/25 p-7 xl:p-8">
                  <RightPageContent spreadIndex={leafFrontIndex} lang={lang} />
                </div>

                <div className="book-leaf-back lined-paper book-gutter-left border border-[#353A4C]/25 p-7 xl:p-8">
                  <LeftPageContent spreadIndex={leafBackIndex} lang={lang} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quiet live-region page status for screen readers */}
        <p aria-live="polite" className="sr-only">
          {currentTab.shortLabel}: {currentTab.label} ({currentTab.pagePair})
        </p>
      </div>
    </section>
  );
}
