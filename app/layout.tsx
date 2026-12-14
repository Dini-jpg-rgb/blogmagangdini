import type { Metadata } from "next";
import { Caveat, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Logbook Magang | Ni Putu Dini Anggreni",
    template: "%s | Logbook Magang",
  },
  description:
    "Blog logbook magang Ni Putu Dini Anggreni di Kumtura Digital Solutions, Bali: catatan mingguan, proyek akhir InviteU, dan refleksi pembelajaran.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${newsreader.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#353A4C] selection:bg-[#AED5F5] selection:text-[#141824]">
        <LanguageProvider>
          <ToastProvider>
            <a
              href="#konten-utama"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[#394988] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold text-white"
            >
              Lewati ke konten utama
            </a>
            {children}
          </ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
