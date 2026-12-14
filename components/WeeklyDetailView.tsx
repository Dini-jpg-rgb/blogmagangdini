"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Camera, Grid2x2, Quote } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { EditorialText } from "./EditorialText";
import {
  LocalPhotoUploadHelper,
  type UploadResult,
} from "./LocalPhotoUploadHelper";
import { getMonthLabel, getWeekOrdinal, uiCopy } from "@/lib/i18n";
import type { PolaroidPhoto, WeekDetail } from "@/lib/logbook";

/**
 * Splits the main article HTML right before the second <h3> heading so an editorial
 * newspaper-style photo can float cleanly beside/between report paragraphs.
 */
function splitHtmlForEditorialInset(html: string): {
  openingHtml: string;
  continuationHtml: string;
} {
  const matches = [...html.matchAll(/<h3\b[^>]*>/gi)];
  if (matches.length >= 2 && typeof matches[1].index === "number") {
    return {
      openingHtml: html.slice(0, matches[1].index).trim(),
      continuationHtml: html.slice(matches[1].index).trim(),
    };
  }
  return { openingHtml: html, continuationHtml: "" };
}

function PressFigure({
  photo,
  figureLabel,
  emptyLabel,
  lang,
  variant = "lead",
  floatSide = "right",
}: {
  photo: PolaroidPhoto;
  figureLabel: string;
  emptyLabel: string;
  lang: "id" | "en";
  variant?: "lead" | "inset";
  floatSide?: "left" | "right";
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const captionText =
    lang === "en" && photo.captionEn ? photo.captionEn : photo.caption;
  const dateText =
    lang === "en" && photo.dateLabelEn ? photo.dateLabelEn : photo.dateLabel;
  const placeholderTag =
    lang === "en" && photo.placeholderTagEn
      ? photo.placeholderTagEn
      : photo.placeholderTag;
  const hasValidImage = Boolean(photo.src && photo.src !== failedSrc);

  const isLead = variant === "lead";
  const floatClasses = isLead
    ? ""
    : floatSide === "right"
    ? "my-6 md:my-2 md:float-right md:ml-7 md:mb-5 md:w-[46%]"
    : "my-6 md:my-2 md:float-left md:mr-7 md:mb-5 md:w-[46%]";

  return (
    <figure className={`group ${floatClasses}`}>
      <div
        className={`relative w-full overflow-hidden rounded-[2px] border border-[#353A4C]/18 bg-[#F4F7FB] ${
          isLead ? "aspect-[16/9]" : "aspect-[16/9]"
        }`}
      >
        {hasValidImage && photo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo.src}
            alt={captionText}
            width={isLead ? 920 : 480}
            height={isLead ? 518 : 270}
            decoding="async"
            loading={isLead ? "eager" : "lazy"}
            fetchPriority={isLead ? "high" : "auto"}
            onError={() => setFailedSrc(photo.src ?? null)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[linear-gradient(145deg,#FAFBFD_0%,#EDF3FA_100%)] p-4 text-center">
            <div className="flex h-full w-full flex-col items-center justify-center border border-[#353A4C]/14 px-4 py-3">
              <Camera
                className={`${isLead ? "h-6 w-6" : "h-5 w-5"} text-[#367ADF]`}
                aria-hidden="true"
              />
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#394988]">
                {placeholderTag ?? emptyLabel}
              </p>
            </div>
          </div>
        )}
      </div>

      <figcaption className="mt-2 border-b border-[#353A4C]/14 pb-2">
        <div className="flex items-baseline justify-between gap-2 text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#394988]">
          <span>{figureLabel}</span>
          {dateText && <span className="text-[#353A4C]/70">{dateText}</span>}
        </div>
        <p className="mt-1 font-editorial text-[14.5px] italic leading-snug text-[#353A4C]">
          <EditorialText text={captionText} lang={lang} />
        </p>
      </figcaption>
    </figure>
  );
}

export function WeeklyDetailView({
  entry,
  isDev = false,
}: {
  entry: WeekDetail;
  isDev?: boolean;
}) {
  const { lang } = useLanguage();
  const t = uiCopy[lang].detail;

  // Instant client-side photo overrides keyed by week slug so uploaded photos appear immediately
  const [uploadedBySlug, setUploadedBySlug] = useState<
    Record<string, Record<number, string>>
  >({});

  const weekLabel = getWeekOrdinal(entry.week, lang);
  const monthLabel = getMonthLabel(entry.monthIndex, lang);
  const periodText = lang === "en" ? entry.periodEn : entry.period;
  const titleText = lang === "en" ? entry.titleEn : entry.title;
  const summaryText = lang === "en" ? entry.summaryEn : entry.summary;
  const focusList = lang === "en" ? entry.focusEn : entry.focus;
  const mainBodyHtml = lang === "en" ? entry.mainHtmlEn : entry.mainHtml;
  const notesHtml = lang === "en" ? entry.notesHtmlEn : entry.notesHtml;
  const notesTitle =
    (lang === "en" ? entry.notesTitleEn : entry.notesTitle) ??
    (lang === "en"
      ? "Notes, Challenges & Solutions"
      : "Catatan, Kendala & Solusi");

  const slugOverrides = uploadedBySlug[entry.slug] ?? {};
  const mergedPhotos: PolaroidPhoto[] = entry.photos
    .slice(0, 2)
    .map((photo, idx) =>
      slugOverrides[idx] ? { ...photo, src: slugOverrides[idx] } : photo
    );

  function handleLocalPhotoUploaded(upload: UploadResult) {
    const targetIdx =
      typeof upload.slotIndex === "number"
        ? Math.min(1, Math.max(0, upload.slotIndex))
        : upload.slot === "foto-02"
        ? 1
        : 0;

    setUploadedBySlug((prev) => ({
      ...prev,
      [entry.slug]: {
        ...(prev[entry.slug] ?? {}),
        [targetIdx]: upload.path,
      },
    }));
  }

  const leadPhoto = mergedPhotos[0];
  const insetPhoto = mergedPhotos[1];
  const { openingHtml, continuationHtml } =
    splitHtmlForEditorialInset(mainBodyHtml);
  const floatSide = entry.week % 2 === 1 ? "right" : "left";

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
      {/* Breadcrumb Back Navigation */}
      <nav aria-label={t.breadcrumbAria} className="mb-6">
        <Link
          href="/#papan-mingguan"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#353A4C]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#353A4C] shadow-[0_2px_8px_rgba(35,44,74,0.05)] transition-colors hover:border-[#394988] hover:bg-[#F4F7FB]"
        >
          <ArrowLeft className="h-4 w-4 text-[#394988]" aria-hidden="true" />
          <span>{t.backToBoard}</span>
        </Link>
      </nav>

      {/* Realistic White Archival Editorial Press Article Sheet */}
      <article className="rounded-[6px] border border-[#353A4C]/18 border-t-[3px] border-t-[#353A4C] bg-white px-5 py-8 sm:px-11 sm:py-11 shadow-[0_16px_42px_rgba(35,44,74,0.09)]">
        {/* 1. Editorial Article Masthead */}
        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#394988]">
            <span className="bg-[#353A4C] px-2.5 py-0.5 text-white">
              {weekLabel}
            </span>
            <span>{monthLabel}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{periodText}</span>
          </div>

          <h1 className="mt-4 font-editorial text-[clamp(1.95rem,4.3vw,2.9rem)] font-semibold leading-[1.13] tracking-tight text-[#353A4C]">
            <EditorialText text={titleText} lang={lang} />
          </h1>

          <p className="mt-4 font-editorial text-lg sm:text-[1.2rem] italic leading-relaxed text-[#353A4C]/85 text-justify">
            <EditorialText text={summaryText} lang={lang} />
          </p>

          {/* Single-Row Compact Byline ("Oleh : Dini Anggreni") + Focus Chips */}
          <div className="mt-6 flex flex-col gap-2.5 border-y border-[#353A4C]/16 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <p className="shrink-0 whitespace-nowrap text-xs sm:text-[13px] font-bold text-[#353A4C]">
              {t.bylineLabel}
            </p>

            {focusList.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-[#394988] sm:justify-end">
                <span className="shrink-0 uppercase tracking-[0.06em] text-[#353A4C]/75">
                  {t.focusLabel}
                </span>
                {focusList.map((tool) => (
                  <span
                    key={tool}
                    className="shrink-0 whitespace-nowrap border border-[#353A4C]/16 bg-[#F4F7FB] px-2 py-0.5 text-[11px] text-[#353A4C]"
                  >
                    <EditorialText text={tool} lang={lang} />
                  </span>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Localhost-only photo uploader helper (automatically omitted in production) */}
        {isDev && (
          <LocalPhotoUploadHelper
            contextSlug={entry.slug}
            targetHint={`content/${entry.slug}.md`}
            onUploaded={handleLocalPhotoUploaded}
          />
        )}

        {/* 2. Lead Press Photograph (Top Editorial Feature Image) */}
        {leadPhoto && (
          <section
            aria-labelledby="activity-docs-heading"
            className="mt-7 pb-2"
          >
            <h2
              id="activity-docs-heading"
              className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-[#394988]"
            >
              {t.docsHeading}
            </h2>

            <PressFigure
              photo={leadPhoto}
              figureLabel={leadPhoto.figureCode ?? `FIG ${entry.week}.1`}
              emptyLabel={t.polaroidEmptyLabel}
              lang={lang}
              variant="lead"
            />
          </section>
        )}

        {/* 3. Justified Editorial Article Body with Inline Newspaper Floating Photo */}
        <div className="mt-8">
          <div
            className="editorial-prose prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: openingHtml }}
          />

          {continuationHtml && (
            <div className="mt-8 flow-root border-t border-[#353A4C]/16 pt-7">
              {insetPhoto && (
                <PressFigure
                  photo={insetPhoto}
                  figureLabel={insetPhoto.figureCode ?? `FIG ${entry.week}.2`}
                  emptyLabel={t.polaroidEmptyLabel}
                  lang={lang}
                  variant="inset"
                  floatSide={floatSide}
                />
              )}

              <div
                className="editorial-prose prose prose-slate max-w-none"
                dangerouslySetInnerHTML={{ __html: continuationHtml }}
              />
            </div>
          )}

          {/* 4. Editorial Pull-Quote / Highlight Callout (Catatan, Kendala & Solusi) */}
          {notesHtml && (
            <aside
              aria-labelledby="editorial-notes-heading"
              className="mt-10 clear-both border-y border-[#353A4C]/18 border-l-4 border-l-[#394988] bg-[#F4F8FC] px-6 py-6 sm:px-8 sm:py-7"
            >
              <div className="flex items-center gap-2.5">
                <Quote
                  className="h-5 w-5 shrink-0 text-[#367ADF]"
                  aria-hidden="true"
                />
                <h2
                  id="editorial-notes-heading"
                  className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#394988]"
                >
                  {notesTitle}
                </h2>
              </div>

              <div
                className="editorial-highlight-prose mt-3.5 space-y-3"
                dangerouslySetInnerHTML={{ __html: notesHtml }}
              />
            </aside>
          )}
        </div>
      </article>

      {/* 5. Hairline Editorial Prev / Archive / Next Edition Navigation */}
      <nav
        aria-label={t.weekNavAria}
        className="mt-8 grid grid-cols-1 border-y border-[#353A4C]/18 bg-white sm:grid-cols-3"
      >
        {entry.prevWeek ? (
          <Link
            href={`/minggu/${entry.prevWeek.slug}`}
            className="group flex min-h-[72px] flex-col justify-center border-b border-[#353A4C]/14 px-5 py-4 transition-colors hover:bg-[#F4F7FB] sm:border-b-0 sm:border-r"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#394988]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.prevWeekLabel}</span>
            </span>
            <span className="mt-1 truncate font-editorial text-base font-semibold text-[#353A4C] transition-colors group-hover:text-[#367ADF]">
              {getWeekOrdinal(entry.prevWeek.week, lang)}:{" "}
              <EditorialText
                text={lang === "en" ? entry.prevWeek.titleEn : entry.prevWeek.title}
                lang={lang}
              />
            </span>
          </Link>
        ) : (
          <div className="flex min-h-[72px] flex-col justify-center border-b border-[#353A4C]/14 px-5 py-4 text-xs font-semibold text-[#394988] sm:border-b-0 sm:border-r">
            {t.firstWeekNotice}
          </div>
        )}

        <Link
          href="/#papan-mingguan"
          className="flex min-h-[72px] items-center justify-center gap-2 border-b border-[#353A4C]/14 bg-[#353A4C] px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#394988] sm:border-b-0 sm:border-r"
        >
          <Grid2x2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.allWeeksBtn}</span>
        </Link>

        {entry.nextWeek ? (
          <Link
            href={`/minggu/${entry.nextWeek.slug}`}
            className="group flex min-h-[72px] flex-col justify-center px-5 py-4 text-left transition-colors hover:bg-[#F4F7FB] sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#394988] sm:justify-end">
              <span>{t.nextWeekLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-1 truncate font-editorial text-base font-semibold text-[#353A4C] transition-colors group-hover:text-[#367ADF]">
              {getWeekOrdinal(entry.nextWeek.week, lang)}:{" "}
              <EditorialText
                text={lang === "en" ? entry.nextWeek.titleEn : entry.nextWeek.title}
                lang={lang}
              />
            </span>
          </Link>
        ) : (
          <div className="flex min-h-[72px] flex-col justify-center px-5 py-4 text-xs font-semibold text-[#394988] sm:text-right">
            {t.lastWeekNotice}
          </div>
        )}
      </nav>
    </div>
  );
}
