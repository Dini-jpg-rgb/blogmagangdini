import type { Lang } from "./i18n";

export interface EditorialSegment {
  text: string;
  italic: boolean;
}

/**
 * Curated list of English words/phrases that may appear inside Indonesian copy
 * (ordered longest-first so multi-word phrases italicize as a single clean span).
 * Standard Indonesian / KBBI terms (e.g. digital, platform, sistem, desain,
 * proyek, konten, klien, mitra, katalog, media, draf) are intentionally excluded.
 */
const ENGLISH_TERMS_FOR_ID = [
  "Inline Canvas Editing",
  "Designer Workspace",
  "Designer Dashboard",
  "Template Management",
  "Frontend Developer",
  "UI/UX Designer",
  "Project Manager",
  "Digital Marketing",
  "Digital Agency",
  "Software House",
  "Acceptance Criteria",
  "Image Enhancement",
  "Direct Booking",
  "Channel Manager",
  "Booking Engine",
  "Business Rules",
  "Video Greeting",
  "Theme Tokens",
  "Check-in Online",
  "User Persona",
  "Daily Progress",
  "Landing Page",
  "Page Builder",
  "Import/Export",
  "Drag-and-Drop",
  "End-to-End",
  "Fetching API",
  "Front Office",
  "Hero Section",
  "Google Review",
  "Google Ads",
  "Voice Over",
  "Search Bar",
  "Use Case",
  "Test Case",
  "Bug Report",
  "Pull Request",
  "Task Manager",
  "Localhost Only",
  "Responsive UI",
  "Hero Video",
  "Follow-up",
  "Follow up",
  "Multi-role",
  "Undo/Redo",
  "Add-on",
  "Endpoint",
  "Snapshot",
  "Spreadsheet",
  "Website",
  "Frontend",
  "Backend",
  "Design",
  "Designer",
  "Testing",
  "Marketing",
  "Template",
  "Partner",
  "Upload",
  "Draft",
  "Review",
  "Onboarding",
  "Briefing",
  "Brief",
  "Responsive",
  "Deployment",
  "Handover",
  "Workflow",
  "Mockup",
  "Layout",
  "Feedback",
  "Sprint",
  "Branch",
  "Merge",
  "Commit",
  "Push",
  "Hosting",
  "Localhost",
  "Import",
  "Export",
  "Database",
  "Framework",
  "Meeting",
  "Deadline",
  "Dashboard",
  "Mobile",
  "Desktop",
  "Tablet",
  "Client",
  "User",
  "Portfolio",
  "Pitching",
  "Timeline",
  "Backlog",
  "Wireframe",
  "Wireframing",
  "Prototype",
  "Benchmarking",
  "Outreach",
  "Carousel",
  "Flowchart",
  "Metadata",
  "Filtering",
  "Searching",
  "Filter",
  "Snippet",
  "Frontmatter",
  "Path",
  "File",
  "Folder",
  "Project",
  "Showcase",
  "Develop",
  "Fastboat",
  "Copywriting",
  "Storytelling",
  "Browser",
  "DevTools",
  "Offline",
  "Service",
  "Widget",
  "Section",
  "Role",
  "Bug",
  "Tools",
  "Tool",
  "Log",
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const ENGLISH_TERM_REGEX = new RegExp(
  `(?<![\\p{L}\\p{N}/._-])(${ENGLISH_TERMS_FOR_ID.map(escapeRegex).join("|")})(?![\\p{L}\\p{N}/._-])`,
  "giu"
);

/**
 * Splits a string into upright and italic segments for Indonesian (`id`) editorial rendering.
 * - Supports explicit `*term*` markers in Indonesian strings.
 * - Also auto-italicizes kept English words/phrases in `id` mode (skipping paths/URLs).
 * - In `en` mode, strips any accidental `*...*` wrappers and returns plain upright text.
 */
export function parseEditorialSegments(
  input: string,
  lang: Lang
): EditorialSegment[] {
  if (!input) return [];

  if (lang === "en") {
    return [{ text: input.replace(/\*([^*]+)\*/g, "$1"), italic: false }];
  }

  // First honor explicit *...* markers
  const explicitParts = input.split(/(\*[^*]+\*)/g);
  const result: EditorialSegment[] = [];

  for (const part of explicitParts) {
    if (!part) continue;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      result.push({ text: part.slice(1, -1), italic: true });
      continue;
    }

    // For plain chunks, auto-italicize English terms cleanly
    let lastIndex = 0;
    ENGLISH_TERM_REGEX.lastIndex = 0;
    let match = ENGLISH_TERM_REGEX.exec(part);
    while (match !== null) {
      if (match.index > lastIndex) {
        result.push({
          text: part.slice(lastIndex, match.index),
          italic: false,
        });
      }
      result.push({ text: match[0], italic: true });
      lastIndex = match.index + match[0].length;
      match = ENGLISH_TERM_REGEX.exec(part);
    }
    if (lastIndex < part.length) {
      result.push({ text: part.slice(lastIndex), italic: false });
    }
  }

  return result;
}

/**
 * Safely wraps un-italicized English terms inside compiled Indonesian HTML in <em>...</em>,
 * leaving HTML tags, <em>, <i>, <code>, and <pre> spans untouched.
 */
export function italicizeIndonesianHtml(html: string): string {
  if (!html) return html;

  const tokens = html.split(/(<[^>]+>)/g);
  let skipDepth = 0;

  return tokens
    .map((token) => {
      if (!token) return token;
      if (token.startsWith("<") && token.endsWith(">")) {
        const lower = token.toLowerCase();
        if (/^<(em|i|code|pre|script|style)(\s|>)/i.test(lower)) {
          skipDepth += 1;
        } else if (/^<\/(em|i|code|pre|script|style)\s*>/i.test(lower)) {
          skipDepth = Math.max(0, skipDepth - 1);
        }
        return token;
      }

      if (skipDepth > 0) {
        return token;
      }

      ENGLISH_TERM_REGEX.lastIndex = 0;
      return token.replace(ENGLISH_TERM_REGEX, "<em>$1</em>");
    })
    .join("");
}

