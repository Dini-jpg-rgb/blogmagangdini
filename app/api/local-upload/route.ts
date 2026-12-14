import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

const UPLOAD_DIR = path.join(process.cwd(), "public", "images", "logbook");
const CONTENT_DIR = path.join(process.cwd(), "content");
const PROJECT_THUMBNAILS_PATH = path.join(
  CONTENT_DIR,
  "project-thumbnails.json"
);
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

function isLocalDevelopmentRequest(request: Request): boolean {
  if (process.env.NODE_ENV !== "development") {
    return false;
  }
  const host = (request.headers.get("host") ?? "").toLowerCase();
  return (
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("[::1]")
  );
}

function sanitizeSegment(raw: string, fallback: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  return cleaned.length > 0 ? cleaned : fallback;
}

interface SyncResult {
  synced: boolean;
  syncedTarget?: string;
  slotIndex?: number;
}

/**
 * Automatically updates `images[slotIndex].src` inside `content/minggu-XX.md`
 * so the uploaded image renders immediately in DOKUMENTASI KEGIATAN without manual copy-paste.
 */
async function syncWeeklyMarkdownPhoto(
  weekSlug: string,
  slot: string,
  publicPath: string
): Promise<SyncResult> {
  if (!/^minggu-\d{2}$/i.test(weekSlug)) {
    return { synced: false };
  }

  const mdPath = path.join(CONTENT_DIR, `${weekSlug}.md`);
  const resolvedContentDir = path.resolve(CONTENT_DIR);
  const resolvedMdPath = path.resolve(mdPath);
  if (!resolvedMdPath.startsWith(resolvedContentDir + path.sep)) {
    return { synced: false };
  }

  let raw: string;
  try {
    raw = await fs.readFile(resolvedMdPath, "utf8");
  } catch {
    return { synced: false };
  }

  const parsed = matter(raw);
  const data = parsed.data as Record<string, unknown>;
  const period = typeof data.period === "string" ? data.period : "";
  const periodEn = typeof data.period_en === "string" ? data.period_en : period;

  const existingImages: Record<string, unknown>[] = Array.isArray(data.images)
    ? data.images
        .filter(
          (item): item is Record<string, unknown> =>
            typeof item === "object" && item !== null
        )
        .map((item) => ({ ...item }))
    : [];

  // Keep exactly two standard slots (Foto 01 & Foto 02)
  const trimmedImages = existingImages.slice(0, 2);
  while (trimmedImages.length < 2) {
    const idx = trimmedImages.length;
    trimmedImages.push({
      src: "",
      caption:
        idx === 0
          ? "Dokumentasi aktivitas utama minggu ini"
          : "Cuplikan progres atau diskusi tim minggu ini",
      caption_en:
        idx === 0
          ? "Main activity documentation for this week"
          : "Progress snapshot or team discussion this week",
      dateLabel: period,
      dateLabel_en: periodEn,
    });
  }

  let slotIndex = 0;
  if (slot === "foto-02") {
    slotIndex = 1;
    trimmedImages[1] = { ...trimmedImages[1], src: publicPath };
  } else {
    slotIndex = 0;
    trimmedImages[0] = { ...trimmedImages[0], src: publicPath };
  }

  data.images = trimmedImages;

  const updatedMarkdown = matter.stringify(parsed.content, data);
  await fs.writeFile(resolvedMdPath, updatedMarkdown, "utf8");

  revalidateTag("logbook", { expire: 0 });
  revalidateTag(`logbook-${weekSlug}`, { expire: 0 });
  revalidatePath("/");
  revalidatePath(`/minggu/${weekSlug}`);

  return {
    synced: true,
    syncedTarget: `content/${weekSlug}.md`,
    slotIndex,
  };
}

/**
 * Automatically updates the selected project thumbnail path inside
 * `content/project-thumbnails.json` when uploading from Karya & Proyek on localhost.
 */
async function syncProjectThumbnail(
  projectId: string,
  publicPath: string
): Promise<SyncResult> {
  let existing: Record<string, string> = {};
  try {
    const raw = await fs.readFile(PROJECT_THUMBNAILS_PATH, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        if (typeof v === "string") {
          existing[k] = v;
        }
      }
    }
  } catch {
    existing = {};
  }

  existing[projectId] = publicPath;

  await fs.writeFile(
    PROJECT_THUMBNAILS_PATH,
    `${JSON.stringify(existing, null, 2)}\n`,
    "utf8"
  );

  revalidateTag("project-thumbnails", { expire: 0 });
  revalidatePath("/");

  return {
    synced: true,
    syncedTarget: "content/project-thumbnails.json",
  };
}

export async function GET(request: Request) {
  if (!isLocalDevelopmentRequest(request)) {
    return NextResponse.json(
      { error: "Not available in production." },
      { status: 404 }
    );
  }

  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const entries = await fs.readdir(UPLOAD_DIR);
    const images = entries
      .filter((name) => /\.(jpg|jpeg|png|webp|gif)$/i.test(name))
      .sort()
      .reverse()
      .slice(0, 12)
      .map((filename) => ({
        filename,
        path: `/images/logbook/${filename}`,
      }));
    return NextResponse.json({ images });
  } catch {
    return NextResponse.json({ images: [] });
  }
}

export async function POST(request: Request) {
  if (!isLocalDevelopmentRequest(request)) {
    return NextResponse.json(
      { error: "Upload endpoint is disabled outside localhost development." },
      { status: 404 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Pilih berkas gambar terlebih dahulu." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_MIME_TO_EXT[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Format gambar harus JPG, PNG, WebP, atau GIF." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Ukuran gambar maksimal 10 MB." },
        { status: 400 }
      );
    }

    const rawContext = String(formData.get("context") ?? "logbook");
    const rawSlot = String(formData.get("slot") ?? "foto-01");
    const safeContext = sanitizeSegment(rawContext, "logbook");
    const safeSlot = sanitizeSegment(rawSlot, "foto-01");
    const stamp = Date.now().toString(36);
    const filename = `${safeContext}-${safeSlot}-${stamp}.${ext}`;

    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const destination = path.join(UPLOAD_DIR, filename);

    // Ensure resolved destination stays strictly inside UPLOAD_DIR
    const resolvedUploadDir = path.resolve(UPLOAD_DIR);
    const resolvedDestination = path.resolve(destination);
    if (!resolvedDestination.startsWith(resolvedUploadDir + path.sep)) {
      return NextResponse.json({ error: "Invalid file path." }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    await fs.writeFile(resolvedDestination, Buffer.from(arrayBuffer));

    const publicPath = `/images/logbook/${filename}`;

    // Automatically sync into the corresponding Markdown or JSON content file
    let syncResult: SyncResult = { synced: false };
    if (/^minggu-\d{2}$/i.test(safeContext)) {
      syncResult = await syncWeeklyMarkdownPhoto(
        safeContext,
        safeSlot,
        publicPath
      );
    } else if (safeContext === "proyek") {
      syncResult = await syncProjectThumbnail(safeSlot, publicPath);
    }

    return NextResponse.json({
      filename,
      path: publicPath,
      slot: safeSlot,
      slotIndex: syncResult.slotIndex,
      synced: syncResult.synced,
      syncedTarget: syncResult.syncedTarget,
      frontmatterSnippet: `src: "${publicPath}"`,
      markdownSnippet: `![Dokumentasi kegiatan](${publicPath})`,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan berkas gambar di localhost." },
      { status: 500 }
    );
  }
}
