import { MapPin } from "lucide-react";
import { studentProfile } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#353A4C]/15 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="font-editorial text-lg font-semibold text-[#353A4C]">
          {studentProfile.name}
        </p>
        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#394988]">
          <MapPin className="h-4 w-4 shrink-0 text-[#367ADF]" aria-hidden="true" />
          <span>{studentProfile.location}</span>
        </p>
      </div>
    </footer>
  );
}
