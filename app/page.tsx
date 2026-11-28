import Link from "next/link";
import ChristmasLights from "./components/ChristmasLights";
import Snowfall from "./components/Snowfall";

export default function Home() {
  return (
    <main className="relative min-h-dvh bg-[#0e3122] text-white flex flex-col justify-between overflow-hidden">
      <Snowfall />

      {/* Warm candlelight radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-amber-400/15 blur-3xl"
      />

      <div className="relative z-10 w-full pt-1">
        <ChristmasLights />
      </div>

      <section className="card-enter relative z-10 flex-1 flex flex-col items-center justify-center px-5 py-5 text-center max-w-lg mx-auto w-full">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-amber-300/30 text-amber-200 text-xs font-semibold tracking-[0.2em] uppercase">
          PBC DPG
        </span>

        <div className="mt-3 mb-1 relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-amber-300/20 blur-2xl"
          />
          <img
            src="/bell.png"
            alt="Christmas Bell"
            className="bell-sway relative w-28 sm:w-40 drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
          />
        </div>

        <h1 className="font-display mt-1 text-4xl sm:text-6xl font-bold tracking-tight text-[#FBF6EE] leading-[1.08]">
          Christmas
          <span className="block text-[#F6C967]">Wishlist</span>
        </h1>

        <p className="mt-2.5 text-sm sm:text-base text-emerald-100/85 max-w-sm leading-relaxed">
          Make Christmas gifting thoughtful and effortless for everyone.
        </p>

        {/* Interactive Holiday Choice Cards */}
        <div className="mt-7 w-full flex flex-col gap-3.5 text-left">
          <Link
            href="/add"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#C4282E] to-[#961B20] p-4 sm:p-5 border border-amber-200/35 shadow-[0_16px_38px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_44px_-10px_rgba(196,40,46,0.45)] hover:-translate-y-0.5 active:scale-[0.985] transition duration-150 flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber-300"
          >
            <div
              aria-hidden="true"
              className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-2xl sm:text-3xl shrink-0 shadow-inner"
            >
              🎁
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                Write My Wishlist
              </h2>
              <p className="text-xs sm:text-sm text-rose-100/90 mt-0.5 leading-snug">
                Share the gift you&apos;re hoping for this Christmas
              </p>
            </div>
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white/90 group-hover:translate-x-0.5 transition-transform shrink-0"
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
            className="group relative overflow-hidden rounded-3xl bg-[#FBF6EE] text-[#1b241e] p-4 sm:p-5 border-2 border-[#D8A648]/55 shadow-[0_16px_38px_-10px_rgba(0,0,0,0.45)] hover:border-[#D8A648] hover:-translate-y-0.5 active:scale-[0.985] transition duration-150 flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-amber-300"
          >
            <div
              aria-hidden="true"
              className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#14452F]/10 border border-[#14452F]/15 flex items-center justify-center text-2xl sm:text-3xl shrink-0"
            >
              🎄
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#0e3122] leading-snug">
                View a Wishlist
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-snug">
                Look up gift ideas
              </p>
            </div>
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-full bg-[#14452F]/10 flex items-center justify-center text-[#14452F] group-hover:translate-x-0.5 transition-transform shrink-0"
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

      <footer className="relative z-10 pb-5 pt-2 text-center text-xs text-emerald-200/60 px-4">
        Christmas Celebration • PBC DPG
      </footer>
    </main>
  );
}
