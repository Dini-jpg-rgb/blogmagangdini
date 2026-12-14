"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { uiCopy } from "@/lib/i18n";
import { EditorialText } from "./EditorialText";
import { useLanguage } from "./LanguageProvider";

export type ToastTone = "info" | "success" | "error";

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastContextValue {
  showToast: (message: string, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

const TOAST_DURATION_MS = 3800;

export function ToastProvider({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const closeLabel = uiCopy[lang].nav.close;
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<Map<number, number>>(new Map());

  const dismissToast = useCallback((id: number) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastTone = "info") => {
      const id = nextIdRef.current++;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);

      const timer = window.setTimeout(() => {
        timersRef.current.delete(id);
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, TOAST_DURATION_MS);

      timersRef.current.set(id, timer);
    },
    []
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Internal UI Toast Viewport (zero browser alert/confirm/prompt pop-ups) */}
      <div
        aria-live="polite"
        aria-atomic="false"
        data-ui-toast-region="true"
        className="pointer-events-none fixed right-4 bottom-4 left-4 z-50 flex flex-col items-end gap-2.5 sm:left-auto sm:w-full sm:max-w-sm"
      >
        {toasts.map((toast) => {
          const isError = toast.tone === "error";
          const isSuccess = toast.tone === "success";

          const borderAccent = isError
            ? "border-l-[#B91C1C]"
            : isSuccess
            ? "border-l-[#367ADF]"
            : "border-l-[#394988]";

          const iconColor = isError
            ? "text-[#B91C1C]"
            : isSuccess
            ? "text-[#367ADF]"
            : "text-[#394988]";

          return (
            <div
              key={toast.id}
              role={isError ? "alert" : "status"}
              data-ui-toast="true"
              className={`pointer-events-auto flex w-full items-start gap-3 rounded-[6px] border border-[#353A4C]/18 border-l-4 ${borderAccent} bg-white px-4 py-3 text-[#353A4C] shadow-[0_14px_34px_rgba(35,44,74,0.16)]`}
            >
              {isError ? (
                <AlertCircle
                  className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`}
                  aria-hidden="true"
                />
              ) : isSuccess ? (
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`}
                  aria-hidden="true"
                />
              ) : (
                <Info
                  className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`}
                  aria-hidden="true"
                />
              )}

              <p className="flex-1 font-sans text-[13.5px] font-medium leading-snug text-[#353A4C]">
                <EditorialText text={toast.message} />
              </p>

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label={closeLabel}
                className="-mr-1 -mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] text-[#353A4C]/70 transition-colors hover:bg-[#F4F7FB] hover:text-[#353A4C]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
