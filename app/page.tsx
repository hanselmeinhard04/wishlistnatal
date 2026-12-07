import Link from "next/link";
import HolidayTreeEmblem from "./components/HolidayTreeEmblem";
import WinterSparkles from "./components/WinterSparkles";

export default function Home() {
  return (
    <main className="relative min-h-dvh winter-gala-bg text-white flex flex-col justify-between overflow-hidden px-4 sm:px-6 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:py-12">
      <WinterSparkles />

      {/* Warm golden candlelight glow behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-80 h-80 sm:w-[30rem] sm:h-[30rem] rounded-full bg-[#E8C872]/12 blur-3xl"
      />

      <section className="card-enter relative z-10 my-auto w-full max-w-xl mx-auto text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] backdrop-blur-md border border-[#E8C872]/35 text-[#F3D88B] text-xs font-medium">
          <svg
            className="w-3.5 h-3.5 text-[#E8C872]"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 1 L9.4 6.6 L15 8 L9.4 9.4 L8 15 L6.6 9.4 L1 8 L6.6 6.6 Z" />
          </svg>
          <span>KCU DPG</span>
        </span>

        <div className="relative flex items-center justify-center mt-3 mb-1 sm:mt-5 sm:mb-2">
          <div
            aria-hidden="true"
            className="absolute w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-[#E8C872]/15 blur-2xl"
          />
          <HolidayTreeEmblem variant="hero" className="relative" />
        </div>

        <h1 className="font-display text-[2.15rem] sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
          Christmas Wishlist
        </h1>

        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-300 max-w-md mx-auto leading-relaxed">
          Share the gift you&apos;re wishing for and discover thoughtful gift
          ideas for KCU DPG.
        </p>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-left">
          <Link
            href="/add"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#C4263B] via-[#9E1B2D] to-[#741120] p-4 sm:p-6 border border-white/20 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.55)] hover:-translate-y-1 hover:shadow-[0_22px_48px_-12px_rgba(196,38,59,0.5)] active:scale-[0.985] transition duration-200 flex flex-row items-center gap-3.5 sm:flex-col sm:items-stretch sm:justify-between sm:gap-5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E8C872]"
          >
            <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#F7DC88] shrink-0">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="8" width="18" height="4" rx="1" />
                <path d="M12 8v13" />
                <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
              </svg>
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="font-display text-lg sm:text-2xl font-semibold text-white">
                Write Your Wishlist
              </h2>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-rose-100/85 leading-relaxed">
                Share the gift you would love to receive.
              </p>
            </div>

            <span
              aria-hidden="true"
              className="shrink-0 sm:absolute sm:top-6 sm:right-6 text-white/75 group-hover:translate-x-1 group-hover:text-white transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </Link>

          <Link
            href="/get"
            className="group relative overflow-hidden rounded-2xl bg-white/[0.08] backdrop-blur-xl p-4 sm:p-6 border border-[#E8C872]/35 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.45)] hover:border-[#E8C872]/75 hover:bg-white/[0.12] hover:-translate-y-1 hover:shadow-[0_22px_48px_-12px_rgba(232,200,114,0.22)] active:scale-[0.985] transition duration-200 flex flex-row items-center gap-3.5 sm:flex-col sm:items-stretch sm:justify-between sm:gap-5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#E8C872]"
          >
            <div className="w-11 h-11 rounded-xl bg-[#E8C872]/15 border border-[#E8C872]/30 flex items-center justify-center text-[#F3D88B] shrink-0">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                <circle cx="11.5" cy="9.5" r="2.25" />
                <path d="m13.2 11.2 1.55 1.55" />
              </svg>
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="font-display text-lg sm:text-2xl font-semibold text-white">
                View a Wishlist
              </h2>
              <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Discover a colleague&apos;s Christmas gift wish.
              </p>
            </div>

            <span
              aria-hidden="true"
              className="shrink-0 sm:absolute sm:top-6 sm:right-6 text-[#E8C872]/75 group-hover:translate-x-1 group-hover:text-[#F3D88B] transition"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </Link>
        </div>
      </section>

      <footer className="relative z-10 mt-6 sm:mt-8 text-center text-xs text-slate-400/75">
        KCU DPG Christmas Celebration
      </footer>
    </main>
  );
}
