import Link from "next/link";
import HolidayTreeEmblem from "./HolidayTreeEmblem";

interface ExecutiveHeaderProps {
  activeTab: "add" | "get";
}

export default function ExecutiveHeader({ activeTab }: ExecutiveHeaderProps) {
  return (
    <header className="relative z-10 w-full max-w-xl mx-auto px-4 sm:px-6 pt-5 pb-4">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-11 px-2 py-1.5 -ml-2 rounded-xl whitespace-nowrap text-sm sm:text-base font-semibold text-white hover:text-[#F3D88B] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C872]"
        >
          <HolidayTreeEmblem variant="mark" />
          <span className="font-display tracking-wide">KCU DPG</span>
        </Link>

        <nav
          aria-label="Wishlist Navigation"
          className="inline-flex items-center rounded-xl bg-white/[0.07] backdrop-blur-md border border-white/15 p-1"
        >
          <Link
            href="/add"
            aria-current={activeTab === "add" ? "page" : undefined}
            className={`min-h-9 inline-flex items-center px-2.5 sm:px-3.5 py-1.5 rounded-lg whitespace-nowrap text-xs sm:text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E8C872] ${
              activeTab === "add"
                ? "bg-gradient-to-r from-[#C4263B] to-[#9E1B2D] text-white shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Write Wishlist
          </Link>
          <Link
            href="/get"
            aria-current={activeTab === "get" ? "page" : undefined}
            className={`min-h-9 inline-flex items-center px-2.5 sm:px-3.5 py-1.5 rounded-lg whitespace-nowrap text-xs sm:text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E8C872] ${
              activeTab === "get"
                ? "bg-gradient-to-r from-[#E8C872] to-[#CFA349] text-[#071426] font-semibold shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            View Wishlist
          </Link>
        </nav>
      </div>
    </header>
  );
}
