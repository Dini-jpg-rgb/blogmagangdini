"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { getWeekOrdinal, uiCopy } from "@/lib/i18n";
import { showcaseProjectsByLang, type ShowcaseProject } from "@/lib/site-data";
import { EditorialText } from "./EditorialText";
import { useLanguage } from "./LanguageProvider";
import {
  LocalPhotoUploadHelper,
  type UploadResult,
  type UploadSlotOption,
} from "./LocalPhotoUploadHelper";

function ProjectSchematic({
  type,
  caption,
  thumbnailSrc,
}: {
  type: ShowcaseProject["visualType"];
  caption: string;
  thumbnailSrc?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasValidThumbnail = Boolean(thumbnailSrc && thumbnailSrc !== failedSrc);

  return (
    <figure className="group border border-[#353A4C]/16 bg-[#FAFBFD] p-3">
      <div
        className={`aspect-[16/10] w-full overflow-hidden border border-[#353A4C]/12 bg-white flex items-center justify-center ${
          hasValidThumbnail ? "" : "p-3"
        }`}
      >
        {hasValidThumbnail && thumbnailSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnailSrc}
            alt={caption}
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
            onError={() => setFailedSrc(thumbnailSrc)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <>
            {type === "interface" && (
          <svg
            viewBox="0 0 320 190"
            width="320"
            height="190"
            role="img"
            aria-label={caption}
            className="h-full w-full"
          >
            <rect x="8" y="8" width="304" height="174" rx="4" fill="#FFFFFF" stroke="#353A4C" strokeWidth="2" />
            <rect x="20" y="20" width="280" height="26" rx="2" fill="#E3EFFA" stroke="#353A4C" strokeWidth="1.5" />
            <rect x="28" y="29" width="76" height="8" rx="1" fill="#353A4C" />
            <rect x="234" y="27" width="56" height="12" rx="2" fill="#394988" />
            <rect x="20" y="58" width="128" height="110" rx="3" fill="#AED5F5" stroke="#353A4C" strokeWidth="1.5" />
            <rect x="32" y="72" width="84" height="10" rx="1" fill="#353A4C" />
            <rect x="32" y="90" width="102" height="7" rx="1" fill="#394988" />
            <rect x="32" y="104" width="90" height="7" rx="1" fill="#394988" />
            <rect x="32" y="138" width="70" height="18" rx="2" fill="#FFFFFF" stroke="#353A4C" strokeWidth="1.5" />
            <rect x="160" y="58" width="140" height="50" rx="3" fill="#FFFFFF" stroke="#353A4C" strokeWidth="1.5" />
            <rect x="172" y="70" width="96" height="8" rx="1" fill="#353A4C" />
            <rect x="172" y="85" width="114" height="7" rx="1" fill="#394988" />
            <rect x="160" y="118" width="140" height="50" rx="3" fill="#4FACE5" stroke="#353A4C" strokeWidth="1.5" />
            <rect x="172" y="130" width="82" height="8" rx="1" fill="#141824" />
            <rect x="172" y="145" width="108" height="7" rx="1" fill="#141824" />
          </svg>
        )}
        {type === "architecture" && (
          <svg
            viewBox="0 0 320 190"
            width="320"
            height="190"
            role="img"
            aria-label={caption}
            className="h-full w-full"
          >
            <rect x="14" y="64" width="76" height="62" rx="3" fill="#FFFFFF" stroke="#353A4C" strokeWidth="2" />
            <text x="52" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="#353A4C">Astro +</text>
            <text x="52" y="109" textAnchor="middle" fontSize="10" fill="#394988">Laravel</text>

            <path d="M90 95 L120 95" stroke="#367ADF" strokeWidth="2.5" />
            <path d="M114 89 L122 95 L114 101" fill="none" stroke="#367ADF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="122" y="54" width="80" height="82" rx="3" fill="#AED5F5" stroke="#353A4C" strokeWidth="2" />
            <text x="162" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#353A4C">Rental Mobil</text>
            <text x="162" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#353A4C">Catalog UI</text>

            <path d="M202 95 L230 95" stroke="#367ADF" strokeWidth="2.5" />
            <path d="M224 89 L232 95 L224 101" fill="none" stroke="#367ADF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="232" y="64" width="74" height="62" rx="3" fill="#394988" stroke="#353A4C" strokeWidth="2" />
            <text x="269" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Handover</text>
            <text x="269" y="109" textAnchor="middle" fontSize="10" fill="#AED5F5">Deployment</text>
          </svg>
        )}
        {type === "documentation" && (
          <svg
            viewBox="0 0 320 190"
            width="320"
            height="190"
            role="img"
            aria-label={caption}
            className="h-full w-full"
          >
            <rect x="24" y="16" width="272" height="158" rx="3" fill="#FFFFFF" stroke="#353A4C" strokeWidth="2" />
            <rect x="44" y="36" width="18" height="18" rx="2" fill="#AED5F5" stroke="#353A4C" strokeWidth="1.5" />
            <path d="M48 45 L52 49 L58 41" fill="none" stroke="#353A4C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="74" y="40" width="180" height="10" rx="1" fill="#353A4C" />

            <rect x="44" y="72" width="18" height="18" rx="2" fill="#AED5F5" stroke="#353A4C" strokeWidth="1.5" />
            <path d="M48 81 L52 85 L58 77" fill="none" stroke="#353A4C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="74" y="76" width="154" height="10" rx="1" fill="#394988" />

            <rect x="44" y="108" width="18" height="18" rx="2" fill="#4FACE5" stroke="#353A4C" strokeWidth="1.5" />
            <path d="M48 117 L52 121 L58 113" fill="none" stroke="#141824" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="74" y="112" width="194" height="10" rx="1" fill="#353A4C" />

            <rect x="44" y="142" width="136" height="16" rx="2" fill="#394988" />
            <text x="112" y="153" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">QA & MARKETING</text>
          </svg>
        )}
          </>
        )}
      </div>
      <figcaption className="mt-2.5 font-editorial text-sm italic leading-snug text-[#353A4C]/85">
        <EditorialText text={caption} />
      </figcaption>
    </figure>
  );
}

export function ProjectShowcase({
  thumbnails = {},
  isDev = false,
}: {
  thumbnails?: Record<string, string>;
  isDev?: boolean;
}) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].showcase;
  const projects = showcaseProjectsByLang[lang];

  const [uploadedThumbnails, setUploadedThumbnails] = useState<
    Record<string, string>
  >({});
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const mergedThumbnails: Record<string, string> = {
    ...thumbnails,
    ...uploadedThumbnails,
  };

  const slotOptions: UploadSlotOption[] = projects.map((project, idx) => ({
    value: project.id,
    label: `Proyek ${idx + 1}: ${project.title.replace(/\*/g, "").slice(0, 32)}`,
  }));

  function handleThumbnailUploaded(upload: UploadResult) {
    setUploadedThumbnails((prev) => ({
      ...prev,
      [upload.slot]: upload.path,
    }));
  }

  const activeProject =
    projects.find((item) => item.id === activeProjectId) ?? null;

  useEffect(() => {
    if (!activeProjectId) return;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveProjectId(null);
        lastTriggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProjectId]);

  function openModal(project: ShowcaseProject, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setActiveProjectId(project.id);
  }

  function closeModal() {
    setActiveProjectId(null);
    lastTriggerRef.current?.focus();
  }

  const [featured, ...secondaryProjects] = projects;

  return (
    <section
      id="karya"
      aria-labelledby="showcase-heading"
      className="defer-section scroll-mt-24 mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="rounded-[6px] border border-[#353A4C]/18 border-t-[3px] border-t-[#353A4C] bg-white px-5 py-8 sm:px-9 sm:py-11 shadow-[0_14px_38px_rgba(35,44,74,0.08)]">
        <div className="flex flex-col gap-3 border-b border-[#353A4C]/16 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="showcase-heading"
              className="font-editorial text-[clamp(1.9rem,3.6vw,2.65rem)] font-semibold leading-[1.12] tracking-tight text-[#353A4C]"
            >
              {copy.heading}
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#353A4C]/85">
            {copy.description}
          </p>
        </div>

        {/* Localhost-only project thumbnail uploader (omitted in production) */}
        {isDev && (
          <LocalPhotoUploadHelper
            contextSlug="proyek"
            targetHint="content/project-thumbnails.json"
            slotOptions={slotOptions}
            onUploaded={handleThumbnailUploaded}
          />
        )}

        {/* Featured Project Spread */}
        <article className="border-b border-[#353A4C]/16 py-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ProjectSchematic
                type={featured.visualType}
                caption={featured.visualCaption}
                thumbnailSrc={mergedThumbnails[featured.id]}
              />
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#394988]">
                <span className="bg-[#353A4C] px-2.5 py-0.5 text-white">
                  {featured.code}
                </span>
                <span>{featured.timeframe}</span>
                <span aria-hidden="true">&middot;</span>
                <span>
                  <EditorialText text={featured.category} />
                </span>
              </div>

              <h3 className="mt-3.5 font-editorial text-2xl sm:text-[1.85rem] font-semibold leading-[1.2] tracking-tight text-[#353A4C]">
                <EditorialText text={featured.title} />
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#353A4C]/90">
                <EditorialText text={featured.summary} />
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {featured.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-[#353A4C]/16 bg-[#F4F7FB] px-2.5 py-1 text-xs font-bold text-[#353A4C]"
                  >
                    <EditorialText text={tool} />
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={(event) => openModal(featured, event.currentTarget)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-[#353A4C] bg-[#353A4C] px-5 py-2 text-sm font-bold text-white transition-colors hover:border-[#394988] hover:bg-[#394988]"
                >
                  <span>{copy.detailProjectBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Projects in Editorial 2-Column Split */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {secondaryProjects.map((project, index) => (
            <article
              key={project.id}
              className={`flex flex-col justify-between pt-8 pb-2 ${
                index === 0
                  ? "border-b border-[#353A4C]/14 pb-8 md:border-b-0 md:border-r md:border-[#353A4C]/14 md:pr-8 md:pb-2"
                  : "md:pl-8"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#394988]">
                  <span className="bg-[#353A4C] px-2.5 py-0.5 text-white">
                    {project.code}
                  </span>
                  <span>{project.timeframe}</span>
                </div>

                <h3 className="mt-3 font-editorial text-xl sm:text-[1.4rem] font-semibold leading-[1.24] tracking-tight text-[#353A4C]">
                  <EditorialText text={project.title} />
                </h3>

                <div className="mt-4">
                  <ProjectSchematic
                    type={project.visualType}
                    caption={project.visualCaption}
                    thumbnailSrc={mergedThumbnails[project.id]}
                  />
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-[#353A4C]/90">
                  <EditorialText text={project.summary} />
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#353A4C]/16 bg-[#F4F7FB] px-2 py-0.5 text-xs font-bold text-[#353A4C]"
                    >
                      <EditorialText text={tool} />
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[#353A4C]/14 pt-4">
                <button
                  type="button"
                  onClick={(event) => openModal(project, event.currentTarget)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-[#353A4C] bg-[#353A4C] px-4 py-2 text-sm font-bold text-white transition-colors hover:border-[#394988] hover:bg-[#394988]"
                >
                  <span>{copy.detailProjectBtn}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Crisp White Archival Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2436]/65 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[6px] border border-[#353A4C]/20 border-t-4 border-t-[#394988] bg-white p-6 sm:p-8 shadow-[0_24px_56px_rgba(20,24,36,0.28)]">
            <div className="flex items-start justify-between gap-4 border-b border-[#353A4C]/16 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#394988]">
                  {activeProject.code} &middot; {activeProject.timeframe}
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-1.5 font-editorial text-2xl sm:text-[1.75rem] font-semibold leading-snug text-[#353A4C]"
                >
                  <EditorialText text={activeProject.title} />
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label={copy.closeAria}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[4px] border border-[#353A4C]/22 bg-[#F4F7FB] text-[#353A4C] transition-colors hover:border-[#394988] hover:bg-[#AED5F5]/50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-[15px] leading-relaxed text-[#353A4C]">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
                  {copy.modalSummary}
                </h4>
                <p className="mt-1.5">
                  <EditorialText text={activeProject.summary} />
                </p>
              </div>

              <div className="border-l-4 border-l-[#394988] bg-[#F4F8FC] px-4 py-3.5">
                <h4 className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
                  {copy.modalRole}
                </h4>
                <p className="mt-1.5">
                  <EditorialText text={activeProject.roleSummary} />
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
                  {copy.modalProblem}
                </h4>
                <p className="mt-1.5">
                  <EditorialText text={activeProject.problem} />
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
                  {copy.modalApproach}
                </h4>
                <p className="mt-1.5">
                  <EditorialText text={activeProject.approach} />
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.09em] text-[#394988]">
                  {copy.modalTools}
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-[#353A4C]/18 bg-[#F4F7FB] px-2.5 py-1 text-xs font-bold text-[#353A4C]"
                    >
                      <EditorialText text={tool} />
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-[#394988]/25 bg-[#EAF2FB] p-4">
                <h4 className="text-xs font-bold uppercase tracking-[0.09em] text-[#353A4C]">
                  {copy.modalOutcome}
                </h4>
                <p className="mt-1.5">
                  <EditorialText text={activeProject.outcome} />
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#353A4C]/16 pt-4">
              <Link
                href={`/minggu/${activeProject.relatedWeekSlug}`}
                onClick={() => setActiveProjectId(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-[#353A4C] bg-[#353A4C] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#394988]"
              >
                {copy.relatedWeekPrefix}{" "}
                {getWeekOrdinal(activeProject.relatedWeekNumber, lang)}
              </Link>
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-[#353A4C]/22 bg-[#F4F7FB] px-4 py-2 text-sm font-bold text-[#353A4C] transition-colors hover:border-[#394988] hover:bg-[#AED5F5]/45"
              >
                {copy.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
