"use client";

import { useState } from "react";
import { BookOpen, Check, Copy, MapPin, RefreshCw } from "lucide-react";
import { uiCopy } from "@/lib/i18n";
import { studentProfiles } from "@/lib/site-data";
import { EditorialText } from "./EditorialText";
import { useLanguage } from "./LanguageProvider";
import { useToast } from "./ToastProvider";
import {
  CrumpledPaperSticker,
  IdBarcode,
  ScallopedPhotoFrame,
  SlimLanyardStrap,
  WashiTape,
} from "./ScrapbookChrome";

/**
 * Isolated portrait (3:4 / 4:6) hanging collage nametag card with offside photo popout,
 * natural pendulum sway (no pause button), and 3D click/flip back face.
 */
export function NametagCard() {
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const profile = studentProfiles[lang];
  const copy = uiCopy[lang].hero;
  const toastCopy = uiCopy[lang].toast;

  const [copied, setCopied] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  async function handleCopyProfile() {
    const summary = `${profile.name} | ${profile.major} (${profile.university}) | ${profile.role} - ${profile.organization} | ${profile.period}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      showToast(toastCopy.profileCopied, "success");
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
      showToast(toastCopy.copyFailed, "error");
    }
  }

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <div
        className="lanyard-sway w-full max-w-[366px] flex flex-col items-center"
        data-flipped={isFlipped ? "true" : "false"}
      >
        {/* Slim Woven Fabric Lanyard + Swivel Ring Hook */}
        <SlimLanyardStrap className="-mb-2.5 z-20 w-28 sm:w-32 h-auto" />

        {/* 3D Flip Scene */}
        <div className="card-3d-scene w-full">
          <div
            className="card-3d-inner w-full"
            data-flipped={isFlipped ? "true" : "false"}
          >
            {/* FRONT FACE: Portrait 3:4 - 4:6 Nametag */}
            <article
              aria-label={copy.frontAria}
              aria-hidden={isFlipped}
              className={`card-3d-face nametag-grid-bg relative w-full overflow-hidden rounded-[12px] border-2 border-[#353A4C] px-3.5 pt-3 pb-3.5 sm:px-4 sm:pt-3.5 sm:pb-4 paper-shadow-lg ${
                isFlipped ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              {/* Punched Oval Card Slot */}
              <div
                aria-hidden="true"
                className="mx-auto mb-2 h-2.5 w-14 rounded-full border-2 border-[#394988]/55 bg-[#F4F8FC] shadow-inner"
              />

              {/* Subtle Layered Paper Swatches in Background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 -left-6 h-16 w-20 -rotate-12 rounded-[3px] border border-[#394988]/20 bg-[#AED5F5]/55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-24 -right-6 h-16 w-20 rotate-6 rounded-[3px] border border-[#367ADF]/25 bg-[#4FACE5]/25"
              />

              {/* Top Strip: University & Faculty */}
              <div className="relative z-10 flex items-center justify-center">
                <div className="-rotate-[0.6deg] rounded-[4px] border border-[#394988]/35 bg-white px-2.5 py-1 text-center sticky-shadow">
                  <p className="text-[11px] font-bold leading-snug text-[#353A4C]">
                    {profile.university}
                  </p>
                  <p className="text-[10px] font-bold text-[#394988]">
                    {profile.faculty}
                  </p>
                </div>
              </div>

              {/* Center Dominant Photo Collage Stage with Offside Top Pop-Out */}
              <div className="relative z-10 mt-4 flex flex-col items-center">
                <div className="relative flex w-full items-center justify-center">
                  <div className="relative inline-flex items-center justify-center">
                    <WashiTape
                      tone="sky"
                      rotate={-9}
                      className="absolute -top-3 left-4 z-20 w-18 h-3.5"
                    />

                    <ScallopedPhotoFrame
                      src="/images/dini-profile.webp"
                      popoutSrc="/images/dini-popout.webp"
                      initials={profile.initials}
                      label={profile.name}
                    />

                    {/* Vertical Year Ribbon ("2026") */}
                    <div
                      aria-hidden="true"
                      className="absolute -top-1 -right-2 z-30 flex flex-col items-center justify-center rounded-[2px] border border-[#353A4C] bg-[#394988] px-1.5 py-1 text-white shadow-[2px_3px_0_rgba(53,58,76,0.25)]"
                    >
                      {["2", "0", "2", "6"].map((digit, idx) => (
                        <span
                          key={`${digit}-${idx}`}
                          className="text-[11px] font-bold leading-tight"
                        >
                          {digit}
                        </span>
                      ))}
                    </div>

                    <CrumpledPaperSticker className="absolute -bottom-3 -right-3 z-30 scale-70" />
                  </div>

                  {/* LEFT OVERLAPPING HORIZONTAL BADGE */}
                  <div className="absolute left-0 top-[56%] z-30 -rotate-[3deg] rounded-[5px] border-2 border-[#353A4C] bg-[#AED5F5] px-2 py-1 text-left sticky-shadow">
                    <p className="text-[10.5px] font-bold leading-tight text-[#353A4C] whitespace-nowrap">
                      <EditorialText text={profile.role} />
                    </p>
                    <p className="mt-0.5 font-hand text-[14px] font-bold leading-none text-[#394988]">
                      InviteU
                    </p>
                  </div>

                  {/* RIGHT OVERLAPPING HORIZONTAL BADGE */}
                  <div className="absolute right-0 top-[66%] z-30 rotate-[2.5deg] rounded-[5px] border-2 border-[#353A4C] bg-[#4FACE5] px-2 py-1 text-left sticky-shadow">
                    <p className="text-[10px] font-bold leading-tight text-[#141824] whitespace-nowrap">
                      <EditorialText text="UI/UX & Frontend" />
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold leading-tight text-[#141824] whitespace-nowrap">
                      <EditorialText text="Designer Workspace" />
                    </p>
                  </div>
                </div>

                {/* Overlapping Cutout Nameplate */}
                <div className="relative z-30 -mt-4.5 -rotate-[0.6deg] rounded-[5px] border-2 border-[#353A4C] bg-[#394988] px-3.5 py-1 text-center paper-shadow">
                  <p className="text-[15px] sm:text-base font-bold leading-tight text-white">
                    {profile.name}
                  </p>
                </div>

                {/* Compact Prodi + Instansi Strip */}
                <div className="mt-2 w-full rounded-[4px] border border-dashed border-[#394988]/40 bg-white/95 px-2.5 py-1.5 text-center">
                  <p className="text-[11px] font-bold text-[#353A4C]">
                    {profile.major}
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#394988]">
                    Kumtura Digital &middot; {profile.period}
                  </p>
                </div>
              </div>

              {/* Compact Bottom Row: Barcode + Salin & Balik Kartu Actions */}
              <div className="relative z-10 mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#394988]/30 pt-2">
                <IdBarcode
                  code={profile.badgeCode}
                  className="shrink-0 origin-left scale-85"
                />

                <div className="flex flex-1 items-center justify-end gap-1.5">
                  <button
                    type="button"
                    tabIndex={isFlipped ? -1 : 0}
                    onClick={handleCopyProfile}
                    className="tactile-btn inline-flex min-h-[44px] items-center justify-center gap-1 rounded-[6px] border-2 border-[#353A4C] bg-white px-2.5 py-1.5 text-xs font-bold text-[#353A4C] hover:bg-[#AED5F5]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{copy.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{copy.copyBtn}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    tabIndex={isFlipped ? -1 : 0}
                    onClick={() => setIsFlipped(true)}
                    aria-expanded={isFlipped}
                    className="tactile-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[6px] border-2 border-[#353A4C] bg-[#394988] px-3 py-1.5 text-xs font-bold text-white paper-shadow hover:bg-[#353A4C]"
                  >
                    <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.flipBtn}</span>
                  </button>
                </div>
              </div>
            </article>

            {/* BACK FACE OF PORTRAIT COLLAGE NAMETAG */}
            <article
              aria-label={copy.backAria}
              aria-hidden={!isFlipped}
              className={`card-3d-back nametag-grid-bg flex flex-col justify-between overflow-hidden rounded-[12px] border-2 border-[#353A4C] px-3.5 pt-3 pb-3.5 sm:px-4 sm:pt-3.5 sm:pb-4 paper-shadow-lg ${
                isFlipped ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div>
                <div
                  aria-hidden="true"
                  className="mx-auto mb-2 h-2.5 w-14 rounded-full border-2 border-[#394988]/55 bg-[#F4F8FC]"
                />

                <div className="-mx-3.5 sm:-mx-4 mb-3.5 flex items-center justify-between bg-[#353A4C] px-4 py-2">
                  <span className="font-hand text-lg font-bold text-[#AED5F5]">
                    {copy.backHeader}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-white">
                    {profile.badgeCode}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="relative -rotate-[0.6deg] rounded-[5px] border-2 border-[#353A4C] bg-[#AED5F5] p-3 sticky-shadow">
                    <WashiTape
                      tone="sky"
                      rotate={4}
                      className="absolute -top-2.5 right-4 w-14 h-3.5"
                    />
                    <div className="flex items-start gap-2">
                      <BookOpen
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#394988]"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-xs font-bold text-[#353A4C]">
                          <EditorialText text={copy.backInviteUTitle} />
                        </h3>
                        <p className="mt-1 text-[13px] leading-snug text-[#353A4C]">
                          <EditorialText text={copy.backInviteUDesc} />
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rotate-[0.5deg] rounded-[5px] border border-[#394988]/35 bg-white p-3 sticky-shadow">
                    <p className="font-hand text-lg font-bold text-[#367ADF]">
                      <EditorialText text={copy.backAgencyTitle} />
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#353A4C]">
                      <EditorialText text={copy.backAgencyDesc} />
                    </p>
                  </div>

                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#394988]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#367ADF]" aria-hidden="true" />
                    <span>
                      {profile.location} &middot; {profile.period}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-3 border-t border-dashed border-[#394988]/30 pt-2.5 flex items-center justify-between gap-2">
                <span className="font-hand text-base font-bold text-[#394988]">
                  UNDIKSHA &middot; FTK
                </span>
                <button
                  type="button"
                  tabIndex={isFlipped ? 0 : -1}
                  onClick={() => setIsFlipped(false)}
                  className="tactile-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[6px] border-2 border-[#353A4C] bg-[#394988] px-3.5 py-2 text-xs font-bold text-white paper-shadow hover:bg-[#353A4C]"
                >
                  <RefreshCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.frontBtn}</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
