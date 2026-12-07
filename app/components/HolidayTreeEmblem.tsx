import { useId } from "react";

interface HolidayTreeEmblemProps {
  variant?: "hero" | "seal" | "mark";
  className?: string;
}

const SIZE_MAP = {
  hero: "w-24 h-28 sm:w-40 sm:h-44",
  seal: "w-16 h-20",
  mark: "w-7 h-7 sm:w-8 sm:h-8",
} as const;

export default function HolidayTreeEmblem({
  variant = "hero",
  className = "",
}: HolidayTreeEmblemProps) {
  const uid = useId().replace(/:/g, "");
  const sizeClass = SIZE_MAP[variant];

  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className={`${sizeClass} ${className}`.trim()}
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill="#0B1D35"
          stroke="#E8C872"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Star topper */}
        <path
          d="M18 5.2 L19 8.2 L22 9.2 L19 10.2 L18 13.2 L17 10.2 L14 9.2 L17 8.2 Z"
          fill="#F7DC88"
        />
        {/* 3-tier modern emerald tree */}
        <path d="M18 10.5 L24 17.5 H12 Z" fill="#1D8A6B" />
        <path d="M18 15 L26 22.5 H10 Z" fill="#136E55" />
        <path d="M18 19.5 L28 27.5 H8 Z" fill="#0E5240" />
        {/* Trunk */}
        <rect x="16.2" y="27.5" width="3.6" height="3.2" rx="0.8" fill="#CFA349" />
      </svg>
    );
  }

  const gradTopId = `tree-top-${uid}`;
  const gradMidId = `tree-mid-${uid}`;
  const gradBotId = `tree-bot-${uid}`;
  const starGlowId = `star-glow-${uid}`;
  const goldGradId = `gold-grad-${uid}`;

  return (
    <svg
      viewBox="0 0 160 180"
      fill="none"
      aria-hidden="true"
      className={`${sizeClass} ${variant === "hero" ? "tree-float" : ""} ${className}`.trim()}
    >
      <defs>
        <linearGradient id={gradTopId} x1="80" y1="30" x2="80" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26A682" />
          <stop offset="100%" stopColor="#12634D" />
        </linearGradient>
        <linearGradient id={gradMidId} x1="80" y1="58" x2="80" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D8A6B" />
          <stop offset="100%" stopColor="#0E5240" />
        </linearGradient>
        <linearGradient id={gradBotId} x1="80" y1="88" x2="80" y2="144" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#156E56" />
          <stop offset="100%" stopColor="#09362B" />
        </linearGradient>
        <linearGradient id={goldGradId} x1="56" y1="14" x2="104" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="50%" stopColor="#E8C872" />
          <stop offset="100%" stopColor="#C59B3E" />
        </linearGradient>
        <radialGradient id={starGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F7DC88" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#F7DC88" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient ground shadow */}
      <ellipse cx="80" cy="166" rx="44" ry="7" fill="#030A14" fillOpacity="0.65" />

      {/* Warm topper halo */}
      <circle cx="80" cy="24" r="22" fill={`url(#${starGlowId})`} />

      {/* Tapered metallic gold base */}
      <path
        d="M72 144 H88 L91 160 C91 161.6 89.6 163 88 163 H72 C70.4 163 69 161.6 69 160 L72 144 Z"
        fill={`url(#${goldGradId})`}
      />
      <rect x="65" y="159.5" width="30" height="3.5" rx="1.75" fill="#F3D88B" fillOpacity="0.85" />

      {/* Bottom tier (left & right facets for 3D depth) */}
      <path
        d="M80 86 L132 144 H28 Z"
        fill={`url(#${gradBotId})`}
        stroke="#F3D88B"
        strokeOpacity="0.4"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M80 86 L132 144 H80 Z" fill="#06261E" fillOpacity="0.28" />

      {/* Middle tier */}
      <path
        d="M80 56 L120 108 H40 Z"
        fill={`url(#${gradMidId})`}
        stroke="#F3D88B"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M80 56 L120 108 H80 Z" fill="#06261E" fillOpacity="0.24" />

      {/* Top tier */}
      <path
        d="M80 30 L107 75 H53 Z"
        fill={`url(#${gradTopId})`}
        stroke="#F3D88B"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M80 30 L107 75 H80 Z" fill="#06261E" fillOpacity="0.2" />

      {/* Champagne-gold curved garland ribbons */}
      <path
        d="M59 64 Q80 73 101 64"
        stroke="#F3D88B"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M48 94 Q80 106 112 94"
        stroke="#F3D88B"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M36 128 Q80 142 124 128"
        stroke="#F3D88B"
        strokeOpacity="0.6"
        strokeWidth="1.75"
        strokeLinecap="round"
        fill="none"
      />

      {/* 6 glowing miniature ornaments (velvet ruby & champagne gold) */}
      <g className="ornament-glow" style={{ animationDelay: "0s" }}>
        <circle cx="80" cy="54" r="3.6" fill="#E8455A" />
        <circle cx="79" cy="52.8" r="1.1" fill="#FFD5DB" />
      </g>
      <g className="ornament-glow" style={{ animationDelay: "0.7s" }}>
        <circle cx="64" cy="88" r="3.8" fill="#F7DC88" />
        <circle cx="62.8" cy="86.8" r="1.2" fill="#FFFFFF" />
      </g>
      <g className="ornament-glow" style={{ animationDelay: "1.4s" }}>
        <circle cx="97" cy="92" r="3.8" fill="#E8455A" />
        <circle cx="95.8" cy="90.8" r="1.2" fill="#FFD5DB" />
      </g>
      <g className="ornament-glow" style={{ animationDelay: "0.4s" }}>
        <circle cx="52" cy="124" r="4.2" fill="#E8455A" />
        <circle cx="50.6" cy="122.6" r="1.3" fill="#FFD5DB" />
      </g>
      <g className="ornament-glow" style={{ animationDelay: "1.8s" }}>
        <circle cx="80" cy="118" r="4.2" fill="#F7DC88" />
        <circle cx="78.6" cy="116.6" r="1.3" fill="#FFFFFF" />
      </g>
      <g className="ornament-glow" style={{ animationDelay: "1.1s" }}>
        <circle cx="109" cy="126" r="4.2" fill="#F7DC88" />
        <circle cx="107.6" cy="124.6" r="1.3" fill="#FFFFFF" />
      </g>

      {/* Radiant 4-point Star Topper */}
      <path
        d="M80 7 L83.5 20.5 L97 24 L83.5 27.5 L80 41 L76.5 27.5 L63 24 L76.5 20.5 Z"
        fill={`url(#${goldGradId})`}
        stroke="#FFF7D6"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
      <circle cx="80" cy="24" r="2.2" fill="#FFF7D6" />
    </svg>
  );
}
