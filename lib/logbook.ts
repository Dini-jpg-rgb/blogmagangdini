import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { cacheLife, cacheTag } from "next/cache";
import { italicizeIndonesianHtml } from "./editorial-text";

export interface PolaroidPhoto {
  src?: string;
  figureCode?: string;
  caption: string;
  captionEn?: string;
  dateLabel?: string;
  dateLabelEn?: string;
  placeholderTag?: string;
  placeholderTagEn?: string;
}

export interface WeekMeta {
  slug: string;
  week: number;
  title: string;
  titleEn: string;
  period: string;
  periodEn: string;
  date: string;
  summary: string;
  summaryEn: string;
  focus: string[];
  focusEn: string[];
  tools: string[];
  monthIndex: number;
  photos: PolaroidPhoto[];
}

export interface WeekDetail extends WeekMeta {
  mainHtml: string;
  mainHtmlEn: string;
  notesTitle?: string;
  notesTitleEn?: string;
  notesHtml?: string;
  notesHtmlEn?: string;
  prevWeek: Pick<WeekMeta, "slug" | "week" | "title" | "titleEn"> | null;
  nextWeek: Pick<WeekMeta, "slug" | "week" | "title" | "titleEn"> | null;
}

function splitEditorialSections(renderedHtml: string): {
  mainHtml: string;
  notesTitle?: string;
  notesHtml?: string;
} {
  const match = renderedHtml.match(
    /<h3[^>]*>((?:Catatan|Notes)[^<]*)<\/h3>([\s\S]*)$/i
  );
  if (!match || typeof match.index !== "number") {
    return { mainHtml: renderedHtml };
  }
  const mainHtml = renderedHtml.slice(0, match.index).trim();
  const rawTitle = match[1]
    .replace(/&amp;/g, "&")
    .replace(/&#x26;/g, "&")
    .trim();
  const notesHtml = match[2].trim();
  return {
    mainHtml,
    notesTitle: rawTitle,
    notesHtml: notesHtml.length > 0 ? notesHtml : undefined,
  };
}

const CONTENT_DIR = path.join(process.cwd(), "content");

function normalizePublicImageSrc(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  let value = raw.trim().replace(/\\/g, "/");
  if (!value) return undefined;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith("public/")) {
    value = value.slice("public".length);
  }
  if (!value.startsWith("/")) {
    value = `/${value}`;
  }
  return value;
}

function parsePhotos(
  raw: unknown,
  period: string,
  periodEn: string,
  week: number
): PolaroidPhoto[] {
  if (Array.isArray(raw) && raw.length > 0) {
    return raw
      .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
      .map((item, idx) => ({
        src: normalizePublicImageSrc(item.src),
        figureCode:
          typeof item.figureCode === "string" && item.figureCode.trim().length > 0
            ? item.figureCode.trim()
            : `FIG ${week}.${idx + 1}`,
        caption:
          typeof item.caption === "string" && item.caption.trim().length > 0
            ? item.caption.trim()
            : `Dokumentasi kegiatan ${idx + 1}`,
        captionEn:
          typeof item.caption_en === "string" && item.caption_en.trim().length > 0
            ? item.caption_en.trim()
            : typeof item.caption === "string" && item.caption.trim().length > 0
            ? item.caption.trim()
            : `Activity documentation ${idx + 1}`,
        dateLabel:
          typeof item.dateLabel === "string" && item.dateLabel.trim().length > 0
            ? item.dateLabel.trim()
            : period,
        dateLabelEn:
          typeof item.dateLabel_en === "string" && item.dateLabel_en.trim().length > 0
            ? item.dateLabel_en.trim()
            : typeof item.dateLabel === "string" && item.dateLabel.trim().length > 0
            ? item.dateLabel.trim()
            : periodEn,
        placeholderTag:
          typeof item.placeholderTag === "string" && item.placeholderTag.trim().length > 0
            ? item.placeholderTag.trim()
            : `Dokumentasi ${idx + 1}`,
        placeholderTagEn:
          typeof item.placeholderTag_en === "string" && item.placeholderTag_en.trim().length > 0
            ? item.placeholderTag_en.trim()
            : `Documentation ${idx + 1}`,
      }));
  }

  return [
    {
      figureCode: `FIG ${week}.1`,
      caption: "Dokumentasi aktivitas utama minggu ini",
      captionEn: "Main activity documentation for this week",
      dateLabel: period,
      dateLabelEn: periodEn,
      placeholderTag: "Foto Kegiatan 1",
      placeholderTagEn: "Activity Photo 1",
    },
    {
      figureCode: `FIG ${week}.2`,
      caption: "Cuplikan progres atau diskusi tim minggu ini",
      captionEn: "Progress snapshot or team discussion this week",
      dateLabel: period,
      dateLabelEn: periodEn,
      placeholderTag: "Foto Kegiatan 2",
      placeholderTagEn: "Activity Photo 2",
    },
  ];
}

function parseStringList(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function parseDateValue(raw: unknown): string {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  if (typeof raw === "string" && raw.trim().length > 0) {
    return raw.trim();
  }
  return "";
}

function parseWeekNumber(rawWeek: unknown, slug: string): number {
  if (typeof rawWeek === "number" && Number.isFinite(rawWeek)) {
    return rawWeek;
  }
  if (typeof rawWeek === "string") {
    const parsed = Number.parseInt(rawWeek, 10);
    if (!Number.isNaN(parsed)) return parsed;
  }
  const match = slug.match(/(\d+)/);
  return match ? Number.parseInt(match[1], 10) : 0;
}

export async function getAllWeeks(): Promise<WeekMeta[]> {
  "use cache";
  cacheLife("max");
  cacheTag("logbook");

  let files: string[];
  try {
    files = await fs.readdir(CONTENT_DIR);
  } catch {
    return [];
  }

  const mdFiles = files.filter((file) => file.endsWith(".md"));
  const entries = await Promise.all(
    mdFiles.map(async (filename) => {
      const slug = filename.replace(/\.md$/, "");
      const fullPath = path.join(CONTENT_DIR, filename);
      const raw = await fs.readFile(fullPath, "utf8");
      const { data } = matter(raw);
      const week = parseWeekNumber(data.week, slug);
      const monthIndex = Math.max(1, Math.min(4, Math.ceil(week / 4)));
      const focusList = parseStringList(data.focus ?? data.tools);
      const focusEnList = parseStringList(data.focus_en);
      const title =
        typeof data.title === "string" ? data.title : `Laporan Minggu ${week}`;
      const period =
        typeof data.period === "string" ? data.period : `Minggu ${week}`;
      const periodEn =
        typeof data.period_en === "string" ? data.period_en : period;
      const summary =
        typeof data.summary === "string"
          ? data.summary
          : "Ringkasan fokus mingguan belum ditambahkan.";

      return {
        slug,
        week,
        title,
        titleEn: typeof data.title_en === "string" ? data.title_en : title,
        period,
        periodEn,
        date: parseDateValue(data.date),
        summary,
        summaryEn:
          typeof data.summary_en === "string" ? data.summary_en : summary,
        focus: focusList,
        focusEn: focusEnList.length > 0 ? focusEnList : focusList,
        tools: focusList,
        monthIndex,
        photos: parsePhotos(data.images ?? data.docs ?? data.photos, period, periodEn, week),
      } satisfies WeekMeta;
    })
  );

  return entries.sort((a, b) => a.week - b.week);
}

export async function getAllWeekSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  cacheTag("logbook");

  const weeks = await getAllWeeks();
  return weeks.map((item) => item.slug);
}

export async function getWeekBySlug(slug: string): Promise<WeekDetail | null> {
  "use cache";
  cacheLife("max");
  cacheTag("logbook", `logbook-${slug}`);

  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  if (safeSlug !== slug) return null;

  const fullPath = path.join(CONTENT_DIR, `${safeSlug}.md`);
  let raw: string;
  try {
    raw = await fs.readFile(fullPath, "utf8");
  } catch {
    return null;
  }

  const { data, content } = matter(raw);
  const [idMarkdown, enMarkdownRaw] = content.split(/<!--\s*en\s*-->/i);
  const processedId = await remark().use(html).process(idMarkdown.trim());
  const contentHtml = italicizeIndonesianHtml(processedId.toString());

  let contentHtmlEn = processedId.toString();
  if (enMarkdownRaw && enMarkdownRaw.trim().length > 0) {
    const processedEn = await remark().use(html).process(enMarkdownRaw.trim());
    contentHtmlEn = processedEn.toString();
  }

  const allWeeks = await getAllWeeks();
  const currentIndex = allWeeks.findIndex((item) => item.slug === safeSlug);
  const prevItem = currentIndex > 0 ? allWeeks[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < allWeeks.length - 1
      ? allWeeks[currentIndex + 1]
      : null;

  const week = parseWeekNumber(data.week, safeSlug);
  const monthIndex = Math.max(1, Math.min(4, Math.ceil(week / 4)));
  const focusList = parseStringList(data.focus ?? data.tools);
  const focusEnList = parseStringList(data.focus_en);
  const title =
    typeof data.title === "string" ? data.title : `Laporan Minggu ${week}`;
  const period =
    typeof data.period === "string" ? data.period : `Minggu ${week}`;
  const periodEn =
    typeof data.period_en === "string" ? data.period_en : period;
  const summary =
    typeof data.summary === "string"
      ? data.summary
      : "Ringkasan fokus mingguan belum ditambahkan.";

  const idSections = splitEditorialSections(contentHtml);
  const enSections = splitEditorialSections(contentHtmlEn);

  return {
    slug: safeSlug,
    week,
    title,
    titleEn: typeof data.title_en === "string" ? data.title_en : title,
    period,
    periodEn,
    date: parseDateValue(data.date),
    summary,
    summaryEn: typeof data.summary_en === "string" ? data.summary_en : summary,
    focus: focusList,
    focusEn: focusEnList.length > 0 ? focusEnList : focusList,
    tools: focusList,
    monthIndex,
    photos: parsePhotos(data.images ?? data.docs ?? data.photos, period, periodEn, week),
    mainHtml: idSections.mainHtml,
    mainHtmlEn: enSections.mainHtml,
    notesTitle: idSections.notesTitle,
    notesTitleEn: enSections.notesTitle,
    notesHtml: idSections.notesHtml,
    notesHtmlEn: enSections.notesHtml,
    prevWeek: prevItem
      ? {
          slug: prevItem.slug,
          week: prevItem.week,
          title: prevItem.title,
          titleEn: prevItem.titleEn,
        }
      : null,
    nextWeek: nextItem
      ? {
          slug: nextItem.slug,
          week: nextItem.week,
          title: nextItem.title,
          titleEn: nextItem.titleEn,
        }
      : null,
  };
}
