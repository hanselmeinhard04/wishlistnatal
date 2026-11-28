"use client";

import { useState } from "react";
import FestiveHeader from "../components/FestiveHeader";
import SearchableNameSelect from "../components/SearchableNameSelect";
import Snowfall from "../components/Snowfall";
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

      if (!res.ok) {
        setError("No wishlist found for this name yet.");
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
    <main className="relative min-h-dvh bg-[#0e3122] flex flex-col pb-8 overflow-x-hidden">
      <Snowfall />
      <FestiveHeader activeTab="get" />

      <div className="card-enter relative z-10 w-full max-w-lg mx-auto px-4 flex-1 flex items-start sm:items-center">
        <div className="w-full rounded-3xl bg-[#FBF6EE] text-[#1b241e] p-5 sm:p-8 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.55)] border-2 border-[#D8A648]/45">
          <div className="mb-6">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e3122]">
              Find a Wishlist
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
              Choose a friend&apos;s name to see the Christmas gift they&apos;re
              wishing for.
            </p>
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
                placeholder="Search or select a name..."
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-14 px-6 py-3.5 rounded-2xl bg-[#14452F] text-white font-semibold text-base sm:text-lg shadow-md hover:bg-[#19573b] active:scale-[0.98] transition duration-150 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F]"
              >
                {loading ? "Searching..." : "🔍 View Wishlist"}
              </button>
            </form>
          </search>

          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="mt-5 p-3.5 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-sm text-center font-medium"
            >
              {error}
            </div>
          )}

          {data && (
            <div className="card-enter mt-6 p-5 rounded-2xl border-2 border-[#D8A648]/50 bg-white shadow-sm">
              <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-stone-200">
                <span className="text-2xl" aria-hidden="true">
                  🎁
                </span>
                <div>
                  <p className="text-xs font-medium text-stone-500">
                    Christmas Wishlist
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0e3122]">
                    {data.name}
                  </h2>
                </div>
              </div>

              {data.wishlist ? (
                <p className="text-stone-800 text-base leading-relaxed whitespace-pre-wrap">
                  {data.wishlist}
                </p>
              ) : legacyItems.length > 1 ? (
                <ul className="text-stone-800 text-base space-y-2 list-decimal list-inside">
                  {legacyItems.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-stone-800 text-base leading-relaxed whitespace-pre-wrap">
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
