import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";

const PROJECT_THUMBNAILS_PATH = path.join(
  process.cwd(),
  "content",
  "project-thumbnails.json"
);

export async function getProjectThumbnails(): Promise<Record<string, string>> {
  "use cache";
  cacheLife("max");
  cacheTag("project-thumbnails");

  try {
    const raw = await fs.readFile(PROJECT_THUMBNAILS_PATH, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(
      parsed as Record<string, unknown>
    )) {
      if (typeof value === "string" && value.trim().length > 0) {
        let normalized = value.trim().replace(/\\/g, "/");
        if (normalized.startsWith("public/")) {
          normalized = normalized.slice("public".length);
        }
        if (!/^https?:\/\//i.test(normalized) && !normalized.startsWith("/")) {
          normalized = `/${normalized}`;
        }
        result[key] = normalized;
      }
    }
    return result;
  } catch {
    return {};
  }
}
