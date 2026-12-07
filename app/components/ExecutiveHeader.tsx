import Link from "next/link";
import StarCrest from "./StarCrest";

interface ExecutiveHeaderProps {
  activeTab: "add" | "get";
}

export default function ExecutiveHeader({ activeTab }: ExecutiveHeaderProps) {
  return (
    <header className="relative z-10 w-full max-w-xl mx-auto px-4 sm:px-6 pt-6 pb-5">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 min-h-11 px-2.5 py-1.5 -ml-2 rounded-lg text-sm font-medium text-[#F7F8FA] hover:text-[#D6BA7C] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6BA7C]"
        >
          <StarCrest variant="mark" />
          <span className="tracking-wide font-semibold">KCU DPG</span>
        </Link>

        <nav
          aria-label="Wishlist Navigation"
          className="inline-flex items-center rounded-lg bg-white/[0.06] border border-[#D6BA7C]/25 p-1"
        >
          <Link
            href="/add"
            aria-current={activeTab === "add" ? "page" : undefined}
            className={`min-h-9 inline-flex items-center px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D6BA7C] ${
              activeTab === "add"
                ? "bg-[#7B1E2E] text-white shadow-xs"
                : "text-slate-200/85 hover:text-white"
            }`}
          >
            Write Wishlist
          </Link>
          <Link
            href="/get"
            aria-current={activeTab === "get" ? "page" : undefined}
            className={`min-h-9 inline-flex items-center px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D6BA7C] ${
              activeTab === "get"
                ? "bg-[#F7F8FA] text-[#0B1A2B] shadow-xs"
                : "text-slate-200/85 hover:text-white"
            }`}
          >
            View Wishlist
          </Link>
        </nav>
      </div>
    </header>
  );
}
