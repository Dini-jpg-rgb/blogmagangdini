"use client";

import { Fragment } from "react";
import { parseEditorialSegments } from "@/lib/editorial-text";
import type { Lang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";

/**
 * Renders editorial prose with automatic italic (`<em>`) formatting for English terms
 * whenever the active language is Indonesian (`id`), while keeping English (`en`) text upright.
 */
export function EditorialText({
  text,
  lang: langOverride,
}: {
  text: string;
  lang?: Lang;
}) {
  const { lang: contextLang } = useLanguage();
  const activeLang = langOverride ?? contextLang;
  const segments = parseEditorialSegments(text, activeLang);

  return (
    <>
      {segments.map((seg, idx) =>
        seg.italic ? (
          <em key={idx} className="italic pr-[0.04em]">
            {seg.text}
          </em>
        ) : (
          <Fragment key={idx}>{seg.text}</Fragment>
        )
      )}
    </>
  );
}
