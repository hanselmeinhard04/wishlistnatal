import Link from "next/link";
import ChristmasLights from "./ChristmasLights";

interface FestiveHeaderProps {
  activeTab: "add" | "get";
}

export default function FestiveHeader({ activeTab }: FestiveHeaderProps) {
  return (
    <header className="relative z-10 w-full max-w-lg mx-auto pt-1 pb-5 px-4">
      <ChristmasLights />

      <div className="mt-1 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-full text-sm font-medium text-amber-100/90 hover:text-white hover:bg-white/10 active:scale-[0.97] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
        >
          <span aria-hidden="true">←</span>
          <span>Home</span>
        </Link>

        <nav
          aria-label="Wishlist Navigation"
          className="inline-flex items-center rounded-full bg-black/25 p-1 border border-white/10"
        >
          <Link
            href="/add"
            aria-current={activeTab === "add" ? "page" : undefined}
            className={`min-h-9 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-amber-300 ${
              activeTab === "add"
                ? "bg-[#B8252A] text-white shadow-sm"
                : "text-emerald-100/85 hover:text-white"
            }`}
          >
            Write Wishlist
          </Link>
          <Link
            href="/get"
            aria-current={activeTab === "get" ? "page" : undefined}
            className={`min-h-9 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-amber-300 ${
              activeTab === "get"
                ? "bg-[#1D5C3F] text-white shadow-sm"
                : "text-emerald-100/85 hover:text-white"
            }`}
          >
            View Wishlist
          </Link>
        </nav>
      </div>
    </header>
  );
}
