"use client";

import Link from "next/link";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { getMonthLabel, getWeekOrdinal, uiCopy, type Lang } from "@/lib/i18n";
import type { WeekMeta } from "@/lib/logbook";
import { EditorialText } from "./EditorialText";

const SPOTLIGHT_DURATION_MS = 5000;
const EXIT_DURATION_MS = 280;
const ENTER_DURATION_MS = 460;

type TransitionPhase = "idle" | "exiting" | "entering";
type TransitionDir = "next" | "prev";

export function EditorialPhotoPlate({
  src,
  alt,
  placeholderLabel,
  captionHint,
  isLead = false,
}: {
  src?: string;
  alt: string;
  placeholderLabel: string;
  captionHint?: string;
  isLead?: boolean;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#353A4C]/18 bg-[#F4F7FB]">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          width={isLead ? 720 : 480}
          height={isLead ? 450 : 300}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[linear-gradient(145deg,#FAFBFD_0%,#EDF3FA_100%)] p-5 text-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <div className="flex h-full w-full flex-col items-center justify-center border border-[#353A4C]/14 px-4 py-3">
            <Camera
              className={`${isLead ? "h-6 w-6" : "h-5 w-5"} text-[#367ADF]`}
              aria-hidden="true"
            />
            <span className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#394988]">
              {placeholderLabel}
            </span>
            {isLead && captionHint && (
              <span className="mt-1.5 max-w-xs font-editorial text-sm italic leading-snug text-[#353A4C]/80 line-clamp-2">
                {captionHint}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export const EditionSpotlight = memo(function EditionSpotlight({
  pool,
  lang,
}: {
  pool: WeekMeta[];
  lang: Lang;
}) {
  const copy = uiCopy[lang].clipboard;
  const [spotlightIndex, setSpotlightIndex] = useState<number>(0);
  const [spotlightPaused, setSpotlightPaused] = useState<boolean>(false);
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [direction, setDirection] = useState<TransitionDir>("next");
  const [cycleKey, setCycleKey] = useState<number>(0);

  const exitTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);

  const clearTransitionTimers = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
    };
  }, [clearTransitionTimers]);

  const poolLength = pool.length;
  const safeSpotlightIndex = poolLength > 0 ? spotlightIndex % poolLength : 0;
  const activeSpotlight = pool[safeSpotlightIndex] ?? null;

  const transitionToIndex = useCallback(
    (targetIdx: number, dir: TransitionDir) => {
      if (poolLength <= 1) return;
      const normalizedTarget =
        ((targetIdx % poolLength) + poolLength) % poolLength;
      if (normalizedTarget === safeSpotlightIndex && phase === "idle") return;

      clearTransitionTimers();

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        setSpotlightIndex(normalizedTarget);
        setPhase("idle");
        setCycleKey((k) => k + 1);
        return;
      }

      setDirection(dir);
      setPhase("exiting");

      exitTimerRef.current = window.setTimeout(() => {
        setSpotlightIndex(normalizedTarget);
        setPhase("entering");
        setCycleKey((k) => k + 1);
        exitTimerRef.current = null;

        enterTimerRef.current = window.setTimeout(() => {
          setPhase("idle");
          enterTimerRef.current = null;
        }, ENTER_DURATION_MS);
      }, EXIT_DURATION_MS);
    },
    [poolLength, safeSpotlightIndex, phase, clearTransitionTimers]
  );

  // Looping auto-advance timer (pauses cleanly on hover/focus/reduced-motion)
  useEffect(() => {
    if (spotlightPaused || poolLength <= 1 || phase !== "idle") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      transitionToIndex(safeSpotlightIndex + 1, "next");
    }, SPOTLIGHT_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [
    spotlightPaused,
    poolLength,
    phase,
    safeSpotlightIndex,
    cycleKey,
    transitionToIndex,
  ]);

  if (!activeSpotlight) return null;

  const weekLabel = getWeekOrdinal(activeSpotlight.week, lang);
  const monthLabel = getMonthLabel(activeSpotlight.monthIndex, lang);
  const localizedTitle =
    lang === "en" ? activeSpotlight.titleEn : activeSpotlight.title;
  const localizedSummary =
    lang === "en" ? activeSpotlight.summaryEn : activeSpotlight.summary;
  const localizedPeriod =
    lang === "en" ? activeSpotlight.periodEn : activeSpotlight.period;
  const localizedFocus =
    lang === "en" ? activeSpotlight.focusEn : activeSpotlight.focus;
  const leadPhoto = activeSpotlight.photos[0];
  const photoCaption =
    leadPhoto && lang === "en" && leadPhoto.captionEn
      ? leadPhoto.captionEn
      : leadPhoto?.caption ?? localizedTitle;

  const spotlightMotionClass =
    phase === "exiting"
      ? direction === "next"
        ? "spotlight-exit-next"
        : "spotlight-exit-prev"
      : phase === "entering"
      ? direction === "next"
        ? "spotlight-enter-next"
        : "spotlight-enter-prev"
      : "";

  return (
    <div
      data-spotlight-paused={spotlightPaused ? "true" : "false"}
      data-spotlight-phase={phase}
      onMouseEnter={() => setSpotlightPaused(true)}
      onMouseLeave={() => setSpotlightPaused(false)}
      onFocus={() => setSpotlightPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setSpotlightPaused(false);
        }
      }}
      className="border-b border-[#353A4C]/16 pb-8"
    >
      {/* Spotlight Top Bar: Badge + Prev/Next Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
          <span className="bg-[#353A4C] px-2.5 py-1 text-white">
            {copy.leadLabel}
          </span>
          <span className="text-[#353A4C]">{weekLabel}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{localizedPeriod}</span>
        </div>

        {poolLength > 1 && (
          <div
            role="group"
            aria-label={copy.spotlightControlsAria}
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => transitionToIndex(safeSpotlightIndex - 1, "prev")}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-[4px] border border-[#353A4C]/22 bg-white px-3 py-1.5 text-xs font-bold text-[#353A4C] transition-colors hover:border-[#394988] hover:bg-[#F4F7FB]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{copy.spotlightPrev}</span>
            </button>
            <button
              type="button"
              onClick={() => transitionToIndex(safeSpotlightIndex + 1, "next")}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-[4px] border border-[#353A4C]/22 bg-white px-3 py-1.5 text-xs font-bold text-[#353A4C] transition-colors hover:border-[#394988] hover:bg-[#F4F7FB]"
            >
              <span className="hidden sm:inline">{copy.spotlightNext}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Interactive Clickable Spotlight Stage with Realistic Archival Elevation */}
      <div className="relative overflow-x-clip px-1 py-2 -mx-1 -my-2">
        <article aria-live="polite" className={spotlightMotionClass}>
          <Link
            href={`/minggu/${activeSpotlight.slug}`}
            className="group relative block cursor-pointer overflow-hidden rounded-[6px] border border-[#353A4C]/18 bg-[#FAFBFD] shadow-[0_6px_20px_rgba(35,44,74,0.07)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#367ADF] hover:bg-white hover:shadow-[0_16px_34px_rgba(35,44,74,0.13)] active:translate-y-0 active:scale-[0.996]"
          >
            {/* Thin Editorial Loop Progress Hairline (pauses smoothly on hover/focus) */}
            {poolLength > 1 && (
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-[#E4ECF6] overflow-hidden"
              >
                <div
                  key={`progress-${safeSpotlightIndex}-${cycleKey}`}
                  className="spotlight-progress-bar h-full w-full bg-gradient-to-r from-[#394988] via-[#367ADF] to-[#4FACE5]"
                  style={{
                    animationPlayState:
                      spotlightPaused || phase !== "idle"
                        ? "paused"
                        : "running",
                  }}
                />
              </div>
            )}

            <div className="grid grid-cols-1 items-center gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:gap-9">
              <div className="lg:col-span-7">
                <EditorialPhotoPlate
                  src={leadPhoto?.src}
                  alt={photoCaption}
                  placeholderLabel={copy.thumbPlaceholder}
                  captionHint={photoCaption}
                  isLead
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center">
                <h3 className="font-editorial text-2xl sm:text-[1.95rem] lg:text-[2.1rem] font-semibold leading-[1.16] tracking-tight text-[#353A4C] transition-colors duration-200 group-hover:text-[#367ADF]">
                  <EditorialText text={localizedTitle} lang={lang} />
                </h3>

                <p className="mt-3.5 text-[15px] leading-relaxed text-[#353A4C]/90 line-clamp-3">
                  <EditorialText text={localizedSummary} lang={lang} />
                </p>

                {localizedFocus.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-[#394988]">
                    {localizedFocus.slice(0, 3).map((tag) => (
                      <span key={tag}>
                        #<EditorialText text={tag} lang={lang} />
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-[#353A4C]/14 pt-3.5 text-xs font-bold uppercase tracking-[0.08em] text-[#394988]">
                  <span>{monthLabel}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#353A4C] transition-colors group-hover:text-[#367ADF]">
                    <span>{copy.readLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </article>
      </div>

      {/* Selectable Ordinal Edition Tabs for Rotating Spotlight */}
      {poolLength > 1 && (
        <div
          role="tablist"
          aria-label={copy.spotlightSelectAria}
          className="mt-5 flex flex-wrap items-center gap-1.5"
        >
          {pool.map((item, idx) => {
            const isSelected = idx === safeSpotlightIndex;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  if (idx === safeSpotlightIndex) return;
                  transitionToIndex(idx, idx > safeSpotlightIndex ? "next" : "prev");
                }}
                className={`min-h-[44px] rounded-[4px] border px-3 py-1.5 text-xs font-bold transition-colors ${
                  isSelected
                    ? "border-[#353A4C] bg-[#353A4C] text-white"
                    : "border-[#353A4C]/18 bg-[#F4F7FB] text-[#353A4C] hover:border-[#394988] hover:bg-[#AED5F5]/45"
                }`}
              >
                {getWeekOrdinal(item.week, lang)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
});
