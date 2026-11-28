const BULBS = [
  { x: 28, y: 18, color: "#F6C967", delay: "0s" },
  { x: 76, y: 27, color: "#E24A4E", delay: "0.6s" },
  { x: 128, y: 20, color: "#6CD4A0", delay: "1.2s" },
  { x: 180, y: 28, color: "#F6C967", delay: "1.8s" },
  { x: 232, y: 20, color: "#E24A4E", delay: "0.4s" },
  { x: 284, y: 27, color: "#F6C967", delay: "1.0s" },
  { x: 334, y: 18, color: "#6CD4A0", delay: "1.6s" },
];

export default function ChristmasLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 360 40"
        className="w-full max-w-lg mx-auto h-9 sm:h-11 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0,10 Q90,34 180,18 T360,12"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        {BULBS.map((bulb, index) => (
          <g key={index}>
            <rect
              x={bulb.x - 2}
              y={bulb.y - 6}
              width="4"
              height="4"
              rx="1"
              fill="#274E3B"
            />
            <circle
              cx={bulb.x}
              cy={bulb.y}
              r="7"
              fill={bulb.color}
              opacity="0.22"
              className="bulb-twinkle"
              style={{ animationDelay: bulb.delay }}
            />
            <circle
              cx={bulb.x}
              cy={bulb.y}
              r="3.8"
              fill={bulb.color}
              className="bulb-twinkle"
              style={{ animationDelay: bulb.delay }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
