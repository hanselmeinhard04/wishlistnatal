import Link from "next/link";
import StarCrest from "./components/StarCrest";

export default function Home() {
  return (
    <main className="min-h-dvh executive-backdrop flex flex-col justify-between px-4 sm:px-6 py-8 sm:py-12">
      <section className="folio-enter my-auto w-full max-w-2xl mx-auto">
        <div className="rounded-xl bg-[#F7F8FA] text-[#16212E] p-2.5 sm:p-3.5 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.6)] border border-[#D6BA7C]/35">
          <div className="rounded-lg border border-[#B89652]/45 bg-[#F7F8FA] px-6 py-8 sm:px-11 sm:py-11">
            <div className="flex items-center justify-between gap-4 border-b border-[#B89652]/25 pb-5">
              <span className="text-sm font-semibold text-[#0B1A2B]">
                KCU DPG
              </span>
              <span className="text-sm text-[#526071]">
                Christmas Gift Registry
              </span>
            </div>

            <div className="text-center">
              <StarCrest variant="hero" className="mx-auto mt-7 mb-5" />

              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.015em] text-[#0B1A2B]">
                Christmas Wishlist
              </h1>

              <p className="mt-3 text-sm sm:text-base text-[#526071] max-w-md mx-auto leading-relaxed">
                Share your preferred Christmas gift or look up a colleague&apos;s
                wish list with ease.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/add"
                className="group rounded-lg bg-[#7B1E2E] text-white p-5 sm:p-6 border border-[#7B1E2E] hover:bg-[#631624] active:scale-[0.99] transition flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7B1E2E]"
              >
                <div className="w-10 h-10 rounded-md bg-white/10 border border-[#D6BA7C]/30 flex items-center justify-center text-[#D6BA7C]">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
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
                <div>
                  <h2 className="font-display text-2xl font-semibold text-white">
                    Write Your Wishlist
                  </h2>
                  <p className="mt-1 text-sm text-rose-100/90 leading-relaxed">
                    Record the gift you would like to receive.
                  </p>
                </div>
              </Link>

              <Link
                href="/get"
                className="group rounded-lg bg-white text-[#16212E] p-5 sm:p-6 border border-[#0B1A2B]/15 hover:border-[#B89652] hover:bg-[#FCFBF8] active:scale-[0.99] transition flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0B1A2B]"
              >
                <div className="w-10 h-10 rounded-md bg-[#0B1A2B]/[0.05] border border-[#0B1A2B]/10 flex items-center justify-center text-[#0B1A2B]">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
                    <circle cx="11.5" cy="9.5" r="2.25" />
                    <path d="m13.2 11.2 1.55 1.55" />
                  </svg>
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#0B1A2B]">
                    View a Wishlist
                  </h2>
                  <p className="mt-1 text-sm text-[#526071] leading-relaxed">
                    Find a colleague&apos;s gift preference.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-8 text-center text-xs text-slate-300/65">
        KCU DPG Christmas Gift Exchange
      </footer>
    </main>
  );
}
