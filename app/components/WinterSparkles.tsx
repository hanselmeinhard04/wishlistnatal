const SPARKLES = [
  { left: "6%", size: 4, duration: "13s", delay: "-1s", opacity: 0.4, gold: false },
  { left: "14%", size: 3, duration: "16s", delay: "-5s", opacity: 0.45, gold: true },
  { left: "22%", size: 5, duration: "14s", delay: "-8s", opacity: 0.3, gold: false },
  { left: "30%", size: 3, duration: "17s", delay: "-3s", opacity: 0.5, gold: true },
  { left: "38%", size: 4, duration: "12.5s", delay: "-10s", opacity: 0.35, gold: false },
  { left: "46%", size: 5, duration: "15s", delay: "-6s", opacity: 0.4, gold: true },
  { left: "54%", size: 3, duration: "14.5s", delay: "-2s", opacity: 0.35, gold: false },
  { left: "62%", size: 6, duration: "18s", delay: "-11s", opacity: 0.28, gold: false },
  { left: "70%", size: 4, duration: "13.5s", delay: "-4s", opacity: 0.5, gold: true },
  { left: "77%", size: 3, duration: "16.5s", delay: "-9s", opacity: 0.35, gold: false },
  { left: "84%", size: 5, duration: "14s", delay: "-7s", opacity: 0.42, gold: true },
  { left: "90%", size: 4, duration: "15.5s", delay: "-3.5s", opacity: 0.32, gold: false },
  { left: "95%", size: 3, duration: "12s", delay: "-6.5s", opacity: 0.45, gold: true },
  { left: "10%", size: 5, duration: "19s", delay: "-12s", opacity: 0.25, gold: false },
];

export default function WinterSparkles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {SPARKLES.map((item, idx) => (
        <span
          key={idx}
          className="sparkle-drift"
          style={{
            left: item.left,
            width: `${item.size}px`,
            height: `${item.size}px`,
            backgroundColor: item.gold ? "#F3D88B" : "#E2EEFF",
            boxShadow: item.gold
              ? "0 0 10px rgba(243, 216, 139, 0.7)"
              : "0 0 8px rgba(226, 238, 255, 0.55)",
            animationDuration: item.duration,
            animationDelay: item.delay,
            opacity: item.opacity,
          }}
        />
      ))}
    </div>
  );
}
