"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Check, Copy, ImagePlus, Upload, Wrench } from "lucide-react";
import { uiCopy } from "@/lib/i18n";
import { EditorialText } from "./EditorialText";
import { useLanguage } from "./LanguageProvider";
import { useToast } from "./ToastProvider";

export interface UploadResult {
  filename: string;
  path: string;
  slot: string;
  slotIndex?: number;
  synced?: boolean;
  syncedTarget?: string;
  frontmatterSnippet: string;
  markdownSnippet: string;
}

export interface UploadSlotOption {
  value: string;
  label: string;
}

const DEFAULT_SLOT_OPTIONS: UploadSlotOption[] = [
  { value: "foto-01", label: "Foto 01" },
  { value: "foto-02", label: "Foto 02" },
];

/**
 * Localhost-only photo upload helper for saving documentation images directly into
 * `public/images/logbook/`, auto-syncing them into Markdown/JSON content files,
 * and refreshing the active page immediately.
 * Completely omitted when `NODE_ENV !== "development"` (production / hosting).
 */
export function LocalPhotoUploadHelper({
  contextSlug,
  targetHint,
  slotOptions = DEFAULT_SLOT_OPTIONS,
  onUploaded,
}: {
  contextSlug: string;
  targetHint: string;
  slotOptions?: UploadSlotOption[];
  onUploaded?: (result: UploadResult) => void;
}) {
  const router = useRouter();
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const t = uiCopy[lang].localUpload;
  const toastCopy = uiCopy[lang].toast;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [slot, setSlot] = useState(slotOptions[0]?.value ?? "foto-01");
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Hard production guard in addition to server-side conditional rendering
  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  async function handleUpload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      setErrorMsg(t.selectFileFirst);
      showToast(t.selectFileFirst, "error");
      return;
    }

    setUploading(true);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("context", contextSlug);
      formData.append("slot", slot);

      const response = await fetch("/api/local-upload", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as UploadResult & { error?: string };
      if (!response.ok) {
        const message = data.error ?? t.uploadFailed;
        setErrorMsg(message);
        showToast(message, "error");
        setUploading(false);
        return;
      }

      setResult(data);
      onUploaded?.(data);
      router.refresh();

      const activeSlotLabel =
        slotOptions.find((opt) => opt.value === slot)?.label ?? slot;
      const toastMessage = data.synced
        ? lang === "en"
          ? `Photo saved and applied to ${activeSlotLabel}.`
          : `Foto berhasil disimpan dan langsung tampil pada ${activeSlotLabel}.`
        : toastCopy.uploadSuccess;
      showToast(toastMessage, "success");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch {
      setErrorMsg(t.uploadFailed);
      showToast(toastCopy.uploadError, "error");
    } finally {
      setUploading(false);
    }
  }

  async function copySnippet(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(toastCopy.snippetCopied, "success");
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setCopiedKey(null);
      showToast(toastCopy.copyFailed, "error");
    }
  }

  return (
    <aside
      aria-label={t.panelAria}
      data-local-upload-helper="true"
      className="my-6 rounded-[6px] border border-dashed border-[#367ADF]/55 bg-[#F4F8FC] px-4 py-3.5 sm:px-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#353A4C] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#AED5F5]">
            <Wrench className="h-3 w-3" aria-hidden="true" />
            <span>
              <EditorialText text={t.devOnlyBadge} />
            </span>
          </span>
          <p className="text-xs sm:text-sm font-semibold text-[#353A4C]">
            <EditorialText text={t.panelTitle} />
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] border border-[#394988]/30 bg-white px-3 py-1.5 text-xs font-bold text-[#394988] transition-colors hover:border-[#367ADF] hover:bg-[#AED5F5]/40"
        >
          <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isOpen ? t.hideBtn : t.openBtn}</span>
        </button>
      </div>

      {isOpen && (
        <div className="mt-4 border-t border-[#394988]/18 pt-4">
          <p className="text-xs leading-relaxed text-[#353A4C]/90">
            <EditorialText text={t.helperDesc} />{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-[#394988] border border-[#394988]/20">
              {targetHint}
            </code>
          </p>

          <form
            onSubmit={handleUpload}
            className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1">
              <label
                htmlFor={`local-file-${contextSlug}`}
                className="mb-1 block text-xs font-bold text-[#353A4C]"
              >
                {t.fileLabel}
              </label>
              <input
                ref={fileInputRef}
                id={`local-file-${contextSlug}`}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="block w-full rounded-[4px] border border-[#353A4C]/25 bg-white px-2.5 py-2 text-xs text-[#353A4C] file:mr-3 file:rounded-[3px] file:border-0 file:bg-[#353A4C] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#394988]"
              />
            </div>

            <div className="w-full sm:w-48">
              <label
                htmlFor={`local-slot-${contextSlug}`}
                className="mb-1 block text-xs font-bold text-[#353A4C]"
              >
                {t.slotLabel}
              </label>
              <select
                id={`local-slot-${contextSlug}`}
                value={slot}
                onChange={(event) => setSlot(event.target.value)}
                className="min-h-[42px] w-full rounded-[4px] border border-[#353A4C]/25 bg-white px-2.5 py-2 text-xs font-semibold text-[#353A4C]"
              >
                {slotOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-[4px] bg-[#394988] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#353A4C] disabled:opacity-60"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{uploading ? t.uploadingBtn : t.uploadBtn}</span>
            </button>
          </form>

          {errorMsg && (
            <p
              role="alert"
              className="mt-3 rounded-[4px] border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800"
            >
              {errorMsg}
            </p>
          )}

          {result && (
            <div className="mt-4 rounded-[4px] border border-[#394988]/25 bg-white p-3.5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={result.path}
                  alt={result.filename}
                  width={120}
                  height={80}
                  className="h-20 w-28 shrink-0 rounded-[2px] border border-[#353A4C]/20 object-cover"
                />

                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-xs font-bold text-[#394988]">
                    {t.savedSuccess}{" "}
                    {result.syncedTarget && (
                      <code className="rounded bg-[#F4F8FC] px-1.5 py-0.5 text-[11px] font-semibold text-[#353A4C]">
                        {result.syncedTarget}
                      </code>
                    )}
                  </p>
                  <p className="truncate rounded bg-[#F4F8FC] px-2.5 py-1.5 font-mono text-xs text-[#353A4C] border border-[#353A4C]/15">
                    {result.path}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => copySnippet("path", result.path)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-[4px] border border-[#353A4C]/25 bg-[#F4F8FC] px-2.5 py-1 text-[11px] font-bold text-[#353A4C] hover:bg-[#AED5F5]/55"
                    >
                      {copiedKey === "path" ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        <EditorialText
                          text={copiedKey === "path" ? t.copied : t.copyPath}
                        />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        copySnippet("frontmatter", result.frontmatterSnippet)
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-[4px] border border-[#353A4C]/25 bg-[#F4F8FC] px-2.5 py-1 text-[11px] font-bold text-[#353A4C] hover:bg-[#AED5F5]/55"
                    >
                      {copiedKey === "frontmatter" ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        <EditorialText
                          text={
                            copiedKey === "frontmatter"
                              ? t.copied
                              : t.copyFrontmatter
                          }
                        />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        copySnippet("markdown", result.markdownSnippet)
                      }
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-[4px] border border-[#353A4C]/25 bg-[#F4F8FC] px-2.5 py-1 text-[11px] font-bold text-[#353A4C] hover:bg-[#AED5F5]/55"
                    >
                      {copiedKey === "markdown" ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {copiedKey === "markdown" ? t.copied : t.copyMarkdown}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
