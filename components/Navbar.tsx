"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { uiCopy, type Lang } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { useToast } from "./ToastProvider";

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const { showToast } = useToast();
  const copy = uiCopy[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function handleLanguageChange(nextLang: Lang) {
    if (nextLang === lang) return;
    setLang(nextLang);
    showToast(
      nextLang === "id"
        ? uiCopy.id.toast.langSwitchedId
        : uiCopy.en.toast.langSwitchedEn,
      "info"
    );
  }

  const navItems = [
    { label: copy.nav.profile, href: "/#profil" },
    { label: copy.nav.board, href: "/#papan-mingguan" },
    { label: copy.nav.showcase, href: "/#karya" },
    { label: copy.nav.reflection, href: "/#refleksi" },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#353A4C]/12 bg-white/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded px-1 py-1 font-editorial text-xl font-semibold tracking-tight text-[#353A4C] transition-colors hover:text-[#394988]"
        >
          {copy.brandTitle}
        </Link>

        {/* Desktop Nav + Compact ID | EN Switch + Mulai Baca */}
        <div className="hidden md:flex items-center gap-1.5">
          <nav aria-label={copy.nav.mainAria} className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-[6px] px-3 py-2 text-[15px] font-semibold text-[#353A4C] transition-colors hover:bg-[#F4F7FB] hover:text-[#394988]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Language Switch (ID | EN) */}
          <div
            role="group"
            aria-label={copy.nav.langSwitchAria}
            className="ml-1 inline-flex items-center rounded-[8px] border border-[#353A4C]/20 bg-[#F4F7FB] p-0.5"
          >
            <button
              type="button"
              onClick={() => handleLanguageChange("id")}
              aria-pressed={lang === "id"}
              className={`min-h-[38px] min-w-[40px] rounded-[6px] px-2.5 text-xs font-bold transition-colors ${
                lang === "id"
                  ? "bg-[#353A4C] text-white"
                  : "text-[#353A4C] hover:bg-[#AED5F5]/55"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => handleLanguageChange("en")}
              aria-pressed={lang === "en"}
              className={`min-h-[38px] min-w-[40px] rounded-[6px] px-2.5 text-xs font-bold transition-colors ${
                lang === "en"
                  ? "bg-[#353A4C] text-white"
                  : "text-[#353A4C] hover:bg-[#AED5F5]/55"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/minggu/minggu-01"
            className="ml-1.5 inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-[#394988] bg-[#394988] px-4 py-2 text-sm font-semibold tracking-wide text-white shadow-[0_2px_8px_rgba(57,73,136,0.2)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#353A4C] active:translate-y-0"
          >
            {copy.nav.startReading}
          </Link>
        </div>

        {/* Mobile Controls: Compact ID | EN Switch + Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <div
            role="group"
            aria-label={copy.nav.langSwitchAria}
            className="inline-flex items-center rounded-[7px] border border-[#353A4C]/20 bg-[#F4F7FB] p-0.5"
          >
            <button
              type="button"
              onClick={() => handleLanguageChange("id")}
              aria-pressed={lang === "id"}
              className={`min-h-[38px] min-w-[36px] rounded-[5px] px-2 text-xs font-bold transition-colors ${
                lang === "id"
                  ? "bg-[#353A4C] text-white"
                  : "text-[#353A4C] hover:bg-[#AED5F5]/55"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => handleLanguageChange("en")}
              aria-pressed={lang === "en"}
              className={`min-h-[38px] min-w-[36px] rounded-[5px] px-2 text-xs font-bold transition-colors ${
                lang === "en"
                  ? "bg-[#353A4C] text-white"
                  : "text-[#353A4C] hover:bg-[#AED5F5]/55"
              }`}
            >
              EN
            </button>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-[6px] border border-[#353A4C]/30 bg-[#F4F7FB] px-3 py-2 text-sm font-bold text-[#353A4C] hover:bg-[#AED5F5]/45"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{menuOpen ? copy.nav.close : copy.nav.menu}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label={copy.nav.mobileAria}
          className="border-t border-[#353A4C]/12 bg-white px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-[6px] border border-[#353A4C]/15 bg-[#F4F7FB] px-4 py-2.5 text-[15px] font-semibold text-[#353A4C] hover:bg-[#AED5F5]/45"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link
                href="/minggu/minggu-01"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-[8px] border border-[#394988] bg-[#394988] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#353A4C]"
              >
                {copy.nav.startReading}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
