import React from "react";

type TapeTone = "icy" | "sky" | "azure" | "french";

const tapeColorMap: Record<TapeTone, string> = {
  icy: "rgba(174, 213, 245, 0.85)",
  sky: "rgba(79, 172, 229, 0.58)",
  azure: "rgba(54, 122, 223, 0.34)",
  french: "rgba(57, 73, 136, 0.28)",
};

export function WashiTape({
  tone = "icy",
  className = "",
  rotate = -2,
}: {
  tone?: TapeTone;
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-6 w-24 select-none ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        backgroundColor: tapeColorMap[tone],
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.28) 0px, rgba(255,255,255,0.28) 4px, transparent 4px, transparent 8px)",
        clipPath:
          "polygon(2% 0%, 98% 2%, 100% 24%, 97% 50%, 100% 78%, 97% 100%, 2% 98%, 0% 76%, 3% 48%, 0% 20%)",
        boxShadow: "0 1px 2px rgba(53, 58, 76, 0.16)",
      }}
    />
  );
}

export function PushPin({
  color = "#367ADF",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      width="24"
      height="24"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="15.5" cy="16" r="8.5" fill="rgba(53, 58, 76, 0.24)" />
      <circle cx="14" cy="13.5" r="8.5" fill={color} stroke="#353A4C" strokeWidth="1.5" />
      <circle cx="11.5" cy="11" r="2.6" fill="rgba(255, 255, 255, 0.6)" />
      <circle cx="14" cy="13.5" r="2" fill="rgba(53, 58, 76, 0.22)" />
    </svg>
  );
}

export function SlimLanyardStrap({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 156 76"
      width="156"
      height="76"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <pattern
          id="slim-lanyard-weave"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <rect width="8" height="8" fill="#394988" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="#367ADF" strokeWidth="3" />
          <line x1="4" y1="0" x2="4" y2="8" stroke="rgba(174, 213, 245, 0.35)" strokeWidth="1.2" />
        </pattern>
      </defs>

      {/* Left & Right woven lanyard ribbons */}
      <path
        d="M44 0 L66 0 L80 44 L62 44 Z"
        fill="url(#slim-lanyard-weave)"
        stroke="#353A4C"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M112 0 L90 0 L76 44 L94 44 Z"
        fill="url(#slim-lanyard-weave)"
        stroke="#353A4C"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line x1="50" y1="3" x2="66" y2="41" stroke="#AED5F5" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="106" y1="3" x2="90" y2="41" stroke="#AED5F5" strokeWidth="1" strokeDasharray="3 3" />

      {/* Slim metal collar joining the strap */}
      <rect
        x="63"
        y="40"
        width="30"
        height="10"
        rx="3"
        fill="#CBD5E1"
        stroke="#353A4C"
        strokeWidth="1.8"
      />

      {/* Slender swivel ring + hook threading cleanly into card slot (no bulky clamp) */}
      <circle
        cx="78"
        cy="57"
        r="5.5"
        fill="none"
        stroke="#353A4C"
        strokeWidth="3.2"
      />
      <circle
        cx="78"
        cy="57"
        r="5.5"
        fill="none"
        stroke="#E2E8F0"
        strokeWidth="1.2"
      />
      <path
        d="M78 62.5 L78 73"
        stroke="#353A4C"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M78 62.5 L78 73"
        stroke="#CBD5E1"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LanyardHardware({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 96"
      width="180"
      height="96"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <pattern
          id="lanyard-weave-blue"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <rect width="8" height="8" fill="#394988" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="#367ADF" strokeWidth="3" />
          <line x1="4" y1="0" x2="4" y2="8" stroke="rgba(174, 213, 245, 0.3)" strokeWidth="1.2" />
        </pattern>
        <linearGradient id="metal-sheen-blue" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="45%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
      </defs>

      {/* Left & Right angled fabric lanyard straps */}
      <path
        d="M52 0 L76 0 L92 50 L72 50 Z"
        fill="url(#lanyard-weave-blue)"
        stroke="#353A4C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M128 0 L104 0 L88 50 L108 50 Z"
        fill="url(#lanyard-weave-blue)"
        stroke="#353A4C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Stitching lines along fabric edges */}
      <line x1="59" y1="3" x2="77" y2="47" stroke="#AED5F5" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="121" y1="3" x2="103" y2="47" stroke="#AED5F5" strokeWidth="1" strokeDasharray="3 3" />

      {/* Metal crimp clamp holding the straps */}
      <rect
        x="70"
        y="44"
        width="40"
        height="14"
        rx="3"
        fill="url(#metal-sheen-blue)"
        stroke="#353A4C"
        strokeWidth="2"
      />
      <circle cx="80" cy="51" r="2" fill="#353A4C" />
      <circle cx="100" cy="51" r="2" fill="#353A4C" />

      {/* Swivel metal ring */}
      <circle
        cx="90"
        cy="66"
        r="7"
        fill="none"
        stroke="#353A4C"
        strokeWidth="4.5"
      />
      <circle
        cx="90"
        cy="66"
        r="7"
        fill="none"
        stroke="#E2E8F0"
        strokeWidth="1.8"
      />

      {/* Realistic metal bulldog/lobster clasp hooking into ID card slot */}
      <path
        d="M78 72 L102 72 L106 88 C106 92 103 94 99 94 L81 94 C77 94 74 92 74 88 Z"
        fill="url(#metal-sheen-blue)"
        stroke="#353A4C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="81" y="77" width="18" height="4" rx="1.5" fill="#394988" />
      <rect x="83" y="85" width="14" height="5" rx="2" fill="#353A4C" />
    </svg>
  );
}

export function CampusHologramStamp({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 88 88"
      width="74"
      height="74"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="foil-seal-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#AED5F5" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#4FACE5" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <g transform="rotate(-11 44 44)">
        <circle
          cx="44"
          cy="44"
          r="38"
          fill="url(#foil-seal-blue)"
          stroke="#394988"
          strokeWidth="2.2"
        />
        <circle
          cx="44"
          cy="44"
          r="32"
          fill="none"
          stroke="#367ADF"
          strokeWidth="1.2"
          strokeDasharray="3 2.5"
        />
        <text
          x="44"
          y="34"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill="#394988"
          letterSpacing="0.8"
        >
          VERIFIKASI
        </text>
        <line x1="20" y1="40" x2="68" y2="40" stroke="#394988" strokeWidth="1" />
        <text
          x="44"
          y="51"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="#353A4C"
        >
          KAMPUS
        </text>
        <line x1="20" y1="56" x2="68" y2="56" stroke="#394988" strokeWidth="1" />
        <text
          x="44"
          y="66"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="700"
          fill="#394988"
        >
          UNDIKSHA
        </text>
      </g>
    </svg>
  );
}

export function IdBarcode({
  code,
  className = "",
}: {
  code: string;
  className?: string;
}) {
  const barWidths = [3, 1.5, 2, 4, 1.5, 3, 1.5, 2, 1.5, 3.5, 2, 1.5, 4, 2, 1.5, 3, 2, 3.5, 1.5, 2.5, 3];
  let cursor = 4;

  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 140 34"
        width="136"
        height="32"
        className="block"
      >
        {barWidths.map((w, idx) => {
          const x = cursor;
          cursor += w + (idx % 2 === 0 ? 2.4 : 3.2);
          return (
            <rect
              key={idx}
              x={x}
              y="2"
              width={w}
              height="30"
              fill="#353A4C"
              rx="0.4"
            />
          );
        })}
      </svg>
      <span className="mt-0.5 text-[11px] font-bold tracking-[0.14em] text-[#353A4C]">
        {code}
      </span>
    </div>
  );
}

export function ClipboardClip({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 68"
      width="220"
      height="68"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M84 22 C84 6, 136 6, 136 22"
        fill="none"
        stroke="#353A4C"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M84 22 C84 8, 136 8, 136 22"
        fill="none"
        stroke="#AED5F5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="20" y="26" width="184" height="38" rx="7" fill="rgba(53, 58, 76, 0.22)" />
      <rect
        x="18"
        y="21"
        width="184"
        height="38"
        rx="7"
        fill="#CBD5E1"
        stroke="#353A4C"
        strokeWidth="2"
      />
      <rect x="24" y="26" width="172" height="7" rx="3" fill="rgba(255,255,255,0.65)" />
      <rect
        x="38"
        y="46"
        width="144"
        height="11"
        rx="4"
        fill="#94A3B8"
        stroke="#353A4C"
        strokeWidth="1.5"
      />
      <circle cx="44" cy="37" r="4.5" fill="#394988" stroke="#353A4C" strokeWidth="1.5" />
      <circle cx="176" cy="37" r="4.5" fill="#394988" stroke="#353A4C" strokeWidth="1.5" />
      <circle cx="110" cy="34" r="3.5" fill="#353A4C" stroke="#353A4C" strokeWidth="1.5" />
    </svg>
  );
}

export function PaperClip({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 74"
      width="28"
      height="58"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 22V56C12 63.1797 17.8203 69 25 69C32.1797 69 33 63.1797 33 56V14C33 7.92487 28.0751 3 22 3C15.9249 3 11 7.92487 11 14V51C11 55.4183 14.5817 59 19 59C23.4183 59 27 55.4183 27 51V19"
        stroke="#353A4C"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M12 22V56C12 63.1797 17.8203 69 25 69C32.1797 69 33 63.1797 33 56V14C33 7.92487 28.0751 3 22 3C15.9249 3 11 7.92487 11 14V51C11 55.4183 14.5817 59 19 59C23.4183 59 27 55.4183 27 51V19"
        stroke="#AED5F5"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SpiralBindingRow({ count = 10 }: { count?: number }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-between px-4 sm:px-8 pt-3 pb-2 select-none"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="relative flex flex-col items-center">
          <span className="h-4 w-1.5 rounded-full bg-[#394988] border border-[#353A4C] -mb-1.5 z-10" />
          <span className="h-3.5 w-3.5 rounded-full bg-[#F4F8FC] border-2 border-[#353A4C]/45 shadow-inner" />
        </div>
      ))}
    </div>
  );
}

export function SpiralSpineVertical({ count = 10 }: { count?: number }) {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex flex-col items-center justify-around py-6 px-0.5 select-none"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="flex items-center">
          <span className="h-3 w-3 rounded-full bg-[#F4F8FC] border border-[#353A4C]/45" />
          <span className="h-1.5 w-6 -mx-1 rounded-full bg-[#394988] border border-[#353A4C] z-10" />
          <span className="h-3 w-3 rounded-full bg-[#F4F8FC] border border-[#353A4C]/45" />
        </div>
      ))}
    </div>
  );
}

export function PaperclipCluster({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 84 96"
      width="74"
      height="84"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Top-right angled clip */}
      <g transform="translate(36, 2) rotate(14)">
        <path
          d="M8 14V36C8 40.4 11.6 44 16 44C20.4 44 21 40.4 21 36V9C21 5.1 17.9 2 14 2C10.1 2 7 5.1 7 9V32C7 34.8 9.2 37 12 37C14.8 37 17 34.8 17 32V12"
          stroke="#353A4C"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
      {/* Upper-left tilted clip */}
      <g transform="translate(8, 12) rotate(-32)">
        <path
          d="M8 14V36C8 40.4 11.6 44 16 44C20.4 44 21 40.4 21 36V9C21 5.1 17.9 2 14 2C10.1 2 7 5.1 7 9V32C7 34.8 9.2 37 12 37C14.8 37 17 34.8 17 32V12"
          stroke="#394988"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
      {/* Lower-left hooked clip */}
      <g transform="translate(6, 52) rotate(36)">
        <path
          d="M8 14V36C8 40.4 11.6 44 16 44C20.4 44 21 40.4 21 36V9C21 5.1 17.9 2 14 2C10.1 2 7 5.1 7 9V32C7 34.8 9.2 37 12 37C14.8 37 17 34.8 17 32V12"
          stroke="#353A4C"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function StarburstBadge({
  topText = "UNDIKSHA",
  bottomText = "FTK",
  className = "",
}: {
  topText?: string;
  bottomText?: string;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none inline-block select-none ${className}`}
      style={{ filter: "drop-shadow(2px 4px 0 rgba(53, 58, 76, 0.25))" }}
    >
      <div className="relative inline-flex items-center justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 96"
          width="108"
          height="86"
          className="block"
        >
          <polygon
            points="60,4 70,22 92,10 85,32 114,28 96,48 116,66 90,68 96,90 72,78 60,94 48,78 24,90 30,68 4,66 24,48 6,28 35,32 28,10 50,22"
            fill="#394988"
            stroke="#353A4C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="60,12 68,26 85,18 80,35 102,33 88,48 103,62 84,64 88,80 69,71 60,84 51,71 32,80 36,64 17,62 32,48 18,33 40,35 35,18 52,26"
            fill="#367ADF"
            fillOpacity="0.45"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center -rotate-6 text-center px-2">
          <span className="text-[11px] font-extrabold tracking-wider text-white leading-none">
            {topText}
          </span>
          <span className="font-hand text-xl font-bold leading-none text-[#AED5F5] mt-0.5">
            {bottomText}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CrumpledPaperSticker({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 76 74"
      width="62"
      height="60"
      className={`pointer-events-none select-none ${className}`}
      style={{ filter: "drop-shadow(2px 4px 0 rgba(53, 58, 76, 0.24))" }}
    >
      <polygon
        points="22,6 46,4 64,18 72,42 58,64 34,70 12,58 4,34 12,16"
        fill="#FFFFFF"
        stroke="#353A4C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Faceted crumpled paper folds in icy blue & cool shadows */}
      <polygon points="22,6 42,24 12,16" fill="#E3EFFA" />
      <polygon points="46,4 64,18 42,24" fill="#AED5F5" fillOpacity="0.65" />
      <polygon points="42,24 64,18 56,42" fill="#FFFFFF" />
      <polygon points="64,18 72,42 56,42" fill="#AED5F5" fillOpacity="0.8" />
      <polygon points="12,16 42,24 28,44 4,34" fill="#F4F8FC" />
      <polygon points="42,24 56,42 36,52 28,44" fill="#DCEBFB" />
      <polygon points="56,42 72,42 58,64 36,52" fill="#E3EFFA" />
      <polygon points="4,34 28,44 12,58" fill="#AED5F5" fillOpacity="0.55" />
      <polygon points="28,44 36,52 34,70 12,58" fill="#FFFFFF" />
      <polygon points="36,52 58,64 34,70" fill="#AED5F5" fillOpacity="0.7" />
      <path
        d="M22 6 L42 24 L64 18 M42 24 L28 44 L4 34 M28 44 L36 52 L56 42 L42 24 M36 52 L34 70 M56 42 L58 64"
        fill="none"
        stroke="#394988"
        strokeOpacity="0.38"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScallopedPhotoFrame({
  src,
  popoutSrc,
  initials,
  label,
  className = "",
}: {
  src?: string;
  popoutSrc?: string;
  initials: string;
  label: string;
  className?: string;
}) {
  const topDots = [16, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224];
  const sideDots = [16, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224, 240, 256];

  return (
    <div className={`relative inline-block select-none ${className}`}>
      {/* Tilted white paper backing sheet peeking behind the postage stamp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rotate-[5.5deg] rounded-[2px] border border-[#394988]/25 bg-white shadow-[3px_5px_0_rgba(57,73,136,0.18)]"
      />

      {/* Dominant Scalloped Postage-Stamp Outer SVG Backing */}
      <div
        className="relative z-10"
        style={{ filter: "drop-shadow(3px 5px 0 rgba(53, 58, 76, 0.24))" }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 240 272"
          width="240"
          height="272"
          className="block h-[276px] w-[244px] sm:h-[296px] sm:w-[260px]"
        >
          <defs>
            <mask id="postage-scallop-mask-v4">
              <rect x="0" y="0" width="240" height="272" fill="white" />
              {topDots.map((cx) => (
                <circle key={`t-${cx}`} cx={cx} cy="0" r="5.5" fill="black" />
              ))}
              {topDots.map((cx) => (
                <circle key={`b-${cx}`} cx={cx} cy="272" r="5.5" fill="black" />
              ))}
              {sideDots.map((cy) => (
                <circle key={`l-${cy}`} cx="0" cy={cy} r="5.5" fill="black" />
              ))}
              {sideDots.map((cy) => (
                <circle key={`r-${cy}`} cx="240" cy={cy} r="5.5" fill="black" />
              ))}
            </mask>
          </defs>
          <rect
            x="0"
            y="0"
            width="240"
            height="272"
            fill="#FFFFFF"
            mask="url(#postage-scallop-mask-v4)"
          />
        </svg>

        {/* Layer 1: Inner Clipped Original Photo inside Postage-Stamp Window */}
        <div className="absolute inset-[14px] overflow-hidden rounded-[2px] bg-[#AED5F5]">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={label}
              width={580}
              height={749}
              decoding="async"
              fetchPriority="high"
              className="absolute left-0 right-0 w-full object-cover object-top"
              style={{
                top: "-62px",
                height: "calc(100% + 62px)",
              }}
            />
          ) : (
            <div
              aria-label={label}
              className="flex h-full w-full items-center justify-center bg-[#AED5F5] text-[#353A4C]"
            >
              <span className="font-hand text-4xl font-bold">{initials}</span>
            </div>
          )}
        </div>
      </div>

      {/* Layer 2: Unclipped Top Pop-Out / Offside Subject Layer passing cleanly OVER the top scalloped edge */}
      {popoutSrc && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14px] z-20"
          style={{
            clipPath: "inset(-66px 0px 0px 0px)",
            filter: "drop-shadow(0 -2px 4px rgba(53, 58, 76, 0.14))",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={popoutSrc}
            alt=""
            width={580}
            height={749}
            decoding="async"
            fetchPriority="high"
            className="absolute left-0 right-0 w-full object-cover object-top"
            style={{
              top: "-62px",
              height: "calc(100% + 62px)",
            }}
          />
        </div>
      )}
    </div>
  );
}

export function PolaroidFrame({
  src,
  caption,
  dateLabel,
  placeholderTag,
  emptyLabel = "Slot Foto Dokumentasi Kegiatan",
  rotate = -1.2,
  tapeTone = "sky",
  priority = false,
}: {
  src?: string;
  caption: string;
  dateLabel?: string;
  placeholderTag?: string;
  emptyLabel?: string;
  rotate?: number;
  tapeTone?: TapeTone;
  priority?: boolean;
}) {
  return (
    <figure
      className="tactile-card relative bg-white p-3 pb-5 border border-[#353A4C]/25 rounded-[2px] paper-shadow"
      style={{ "--card-tilt": `${rotate}deg` } as React.CSSProperties}
    >
      <WashiTape
        tone={tapeTone}
        rotate={rotate > 0 ? -4 : 3}
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5"
      />
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E3EFFA] border border-[#353A4C]/18">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={caption}
            width={640}
            height={480}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-between p-4 text-center">
            <div className="w-full flex items-center justify-between text-xs text-[#353A4C]">
              <span className="font-hand text-lg font-bold text-[#353A4C]">
                {placeholderTag ?? "Dokumentasi"}
              </span>
              {dateLabel && (
                <span className="font-hand text-base font-bold text-[#394988]">
                  {dateLabel}
                </span>
              )}
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 120 72"
              width="120"
              height="72"
              className="my-2 text-[#353A4C]"
            >
              <rect
                x="6"
                y="6"
                width="108"
                height="60"
                rx="3"
                fill="#FFFFFF"
                stroke="#353A4C"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <path
                d="M22 52 L46 30 L64 46 L78 34 L98 52"
                fill="none"
                stroke="#367ADF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="84" cy="22" r="5" fill="#4FACE5" stroke="#353A4C" strokeWidth="1.2" />
            </svg>
            <p className="text-xs font-semibold text-[#353A4C]">
              {emptyLabel}
            </p>
          </div>
        )}
      </div>
      <figcaption className="mt-3 px-1">
        <p className="text-[15px] font-medium leading-snug text-[#353A4C]">{caption}</p>
        {dateLabel && (
          <p className="mt-1 font-hand text-base font-bold text-[#394988]">{dateLabel}</p>
        )}
      </figcaption>
    </figure>
  );
}
