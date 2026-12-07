"use client";

import { useState } from "react";
import ExecutiveHeader from "../components/ExecutiveHeader";
import SearchableNameSelect from "../components/SearchableNameSelect";
import WinterSparkles from "../components/WinterSparkles";
import { SORTED_NAMES } from "../data/names";

interface WishlistData {
  name: string;
  wishlist?: string;
  w1?: string;
  w2?: string;
  w3?: string;
}

export default function GetPage() {
  const [name, setName] = useState("");
  const [data, setData] = useState<WishlistData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setData(null);

    if (!name.trim()) {
      setError("Please select a name first.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/get", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });

      setLoading(false);

      if (res.status === 404) {
        setError("No wishlist has been recorded for this name yet.");
        return;
      }

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setError(
          errData.error ||
            "Unable to retrieve wishlist right now. Please try again."
        );
        return;
      }

      const result: WishlistData = await res.json();
      setData(result);
    } catch {
      setLoading(false);
      setError("Network error occurred. Please try again.");
    }
  };

  const legacyItems = data
    ? [data.w1, data.w2, data.w3].filter(
        (item): item is string => Boolean(item && item.trim())
      )
    : [];

  return (
    <main className="relative min-h-dvh winter-gala-bg text-white flex flex-col pb-28 sm:pb-10 overflow-x-hidden">
      <WinterSparkles />
      <ExecutiveHeader activeTab="get" />

      <div className="card-enter relative z-10 w-full max-w-xl mx-auto px-4 sm:px-6 flex-1 flex items-start sm:items-center">
        <div className="glass-card relative w-full rounded-2xl p-5 sm:p-8 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.65)]">
          {/* Subtle top metallic gold hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C872]/60 to-transparent"
          />

          <div className="mb-6 flex items-start gap-3.5 sm:gap-4">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#E8C872]/15 border border-[#E8C872]/35 flex items-center justify-center text-[#F3D88B] shrink-0 mt-0.5">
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
            <div>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                Find a Wishlist
              </h1>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                Select a colleague&apos;s name to view their Christmas gift
                preference.
              </p>
            </div>
          </div>

          <search>
            <form
              onSubmit={handleSearch}
              noValidate
              aria-label="Search Wishlist Form"
              className="space-y-4"
            >
              <SearchableNameSelect
                id="search-name"
                name="name"
                label="Name"
                options={SORTED_NAMES}
                value={name}
                onChange={(val) => {
                  setName(val);
                  if (error) setError("");
                }}
                placeholder="Select or search a name..."
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-13 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#E8C872] to-[#CFA349] hover:from-[#F2D585] hover:to-[#DAB056] text-[#071426] font-semibold text-base shadow-[0_12px_28px_-8px_rgba(232,200,114,0.35)] active:scale-[0.985] transition duration-150 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C872]"
              >
                {loading ? "Searching..." : "View Wishlist"}
              </button>
            </form>
          </search>

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mt-5 p-3.5 rounded-xl bg-[#C4263B]/20 border border-[#F27482]/40 text-[#FFD5DB] text-sm font-medium"
            >
              {error}
            </div>
          )}

          {data && (
            <div className="card-enter mt-6 p-5 sm:p-6 rounded-xl bg-gradient-to-br from-[#122B4C] to-[#08172B] border border-[#E8C872]/45 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-3.5 pb-3.5 mb-4 border-b border-white/10">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C4263B]/35 to-[#E8C872]/20 border border-[#E8C872]/35 flex items-center justify-center text-[#F3D88B] shrink-0">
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
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Gift preference
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#F3D88B] mt-0.5">
                    {data.name}
                  </h2>
                </div>
              </div>

              {data.wishlist ? (
                <p className="text-[#F1F5F9] text-base leading-relaxed whitespace-pre-wrap">
                  {data.wishlist}
                </p>
              ) : legacyItems.length > 1 ? (
                <ul className="text-[#F1F5F9] text-base space-y-2 list-decimal list-inside">
                  {legacyItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#F1F5F9] text-base leading-relaxed whitespace-pre-wrap">
                  {legacyItems[0] ?? "-"}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
