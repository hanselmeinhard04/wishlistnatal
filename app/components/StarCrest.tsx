interface StarCrestProps {
  variant?: "hero" | "mark" | "seal";
  className?: string;
}

const SIZE_MAP = {
  hero: "w-20 h-20 sm:w-24 sm:h-24",
  seal: "w-14 h-14",
  mark: "w-7 h-7",
} as const;

export default function StarCrest({
  variant = "hero",
  className = "",
}: StarCrestProps) {
  const sizeClass = SIZE_MAP[variant];

  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={`${sizeClass} ${className}`.trim()}
      >
        <circle
          cx="16"
          cy="16"
          r="13.5"
          stroke="#D6BA7C"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M16 4.5 L17.8 14.2 L27.5 16 L17.8 17.8 L16 27.5 L14.2 17.8 L4.5 16 L14.2 14.2 Z"
          fill="#D6BA7C"
        />
        <path
          d="M16 9.2 L17.2 14.8 L22.8 16 L17.2 17.2 L16 22.8 L14.8 17.2 L9.2 16 L14.8 14.8 Z"
          fill="#D6BA7C"
          fillOpacity="0.72"
          transform="rotate(45 16 16)"
        />
        <circle cx="16" cy="16" r="1.4" fill="#0B1A2B" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={`${sizeClass} ${className}`.trim()}
    >
      {/* Outer architectural filigree rings */}
      <circle
        cx="48"
        cy="48"
        r="43"
        stroke="#B89652"
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      <circle
        cx="48"
        cy="48"
        r="37"
        stroke="#B89652"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Four cardinal diamond markers */}
      <path d="M48 2.5 L50.2 5 L48 7.5 L45.8 5 Z" fill="#B89652" />
      <path d="M48 88.5 L50.2 91 L48 93.5 L45.8 91 Z" fill="#B89652" />
      <path d="M2.5 48 L5 45.8 L7.5 48 L5 50.2 Z" fill="#B89652" />
      <path d="M88.5 48 L91 45.8 L93.5 48 L91 50.2 Z" fill="#B89652" />

      {/* Diagonal secondary 4-point star */}
      <path
        d="M48 22 L51.4 44.6 L74 48 L51.4 51.4 L48 74 L44.6 51.4 L22 48 L44.6 44.6 Z"
        fill="#B89652"
        fillOpacity="0.38"
        stroke="#B89652"
        strokeWidth="1"
        strokeLinejoin="round"
        transform="rotate(45 48 48)"
      />

      {/* Primary 4-point Star of Bethlehem */}
      <path
        d="M48 12 L52.6 43.4 L84 48 L52.6 52.6 L48 84 L43.4 52.6 L12 48 L43.4 43.4 Z"
        fill="#B89652"
        stroke="#947435"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />

      {/* Fine inner facet lines */}
      <path
        d="M48 12 L48 84 M12 48 L84 48"
        stroke="#F7F8FA"
        strokeOpacity="0.45"
        strokeWidth="0.75"
      />

      {/* Center compass medallion */}
      <circle
        cx="48"
        cy="48"
        r="5.5"
        fill="#F7F8FA"
        stroke="#B89652"
        strokeWidth="1.25"
      />
      <circle cx="48" cy="48" r="2.2" fill="#7B1E2E" />
    </svg>
  );
}
