const SNOWFLAKES = [
  { left: "6%", size: 5, duration: "11s", delay: "0s", opacity: 0.45 },
  { left: "14%", size: 4, duration: "14s", delay: "-4s", opacity: 0.35 },
  { left: "23%", size: 6, duration: "12s", delay: "-7s", opacity: 0.4 },
  { left: "34%", size: 3, duration: "15s", delay: "-2s", opacity: 0.35 },
  { left: "45%", size: 5, duration: "10s", delay: "-5s", opacity: 0.45 },
  { left: "56%", size: 4, duration: "13s", delay: "-9s", opacity: 0.3 },
  { left: "68%", size: 6, duration: "11.5s", delay: "-3s", opacity: 0.45 },
  { left: "77%", size: 3, duration: "16s", delay: "-6s", opacity: 0.35 },
  { left: "86%", size: 5, duration: "12.5s", delay: "-1s", opacity: 0.4 },
  { left: "93%", size: 4, duration: "13.5s", delay: "-8s", opacity: 0.35 },
];

export default function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="snowflake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
          }}
        />
      ))}
    </div>
  );
}
