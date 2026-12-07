"use client";

import { useState } from "react";
import ExecutiveHeader from "../components/ExecutiveHeader";
import SearchableNameSelect from "../components/SearchableNameSelect";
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
    <main className="min-h-dvh executive-backdrop flex flex-col pb-10 overflow-x-hidden">
      <ExecutiveHeader activeTab="get" />

      <div className="folio-enter w-full max-w-xl mx-auto px-4 sm:px-6 flex-1 flex items-start sm:items-center">
        <div className="w-full rounded-xl bg-[#F7F8FA] text-[#16212E] p-2.5 sm:p-3 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.6)] border border-[#D6BA7C]/35">
          <div className="rounded-lg border border-[#B89652]/45 bg-[#F7F8FA] px-5 py-6 sm:px-8 sm:py-8">
            <div className="mb-6">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1A2B]">
                Find a Wishlist
              </h1>
              <p className="mt-1.5 text-sm text-[#526071] leading-relaxed">
                Select a colleague&apos;s name to view their Christmas gift
                preference.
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
                  placeholder="Select or search a name..."
                  required
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full min-h-12 px-6 py-3 rounded-lg bg-[#0B1A2B] text-white font-medium text-base shadow-xs hover:bg-[#142B44] active:scale-[0.99] transition duration-150 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1A2B]"
                >
                  {loading ? "Searching..." : "View Wishlist"}
                </button>
              </form>
            </search>

            {error && (
              <div
                role="alert"
                aria-live="polite"
                className="mt-5 p-3.5 rounded-lg bg-[#FDF2F4] border border-[#7B1E2E]/30 text-[#7B1E2E] text-sm font-medium"
              >
                {error}
              </div>
            )}

            {data && (
              <div className="folio-enter mt-6 p-5 sm:p-6 rounded-lg bg-white border border-slate-200 border-l-4 border-l-[#B89652] shadow-xs">
                <div className="pb-3 mb-3.5 border-b border-slate-200">
                  <p className="text-xs font-medium text-[#526071]">
                    Gift preference
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#0B1A2B] mt-0.5">
                    {data.name}
                  </h2>
                </div>

                {data.wishlist ? (
                  <p className="text-[#16212E] text-base leading-relaxed whitespace-pre-wrap">
                    {data.wishlist}
                  </p>
                ) : legacyItems.length > 1 ? (
                  <ul className="text-[#16212E] text-base space-y-2 list-decimal list-inside">
                    {legacyItems.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[#16212E] text-base leading-relaxed whitespace-pre-wrap">
                    {legacyItems[0] ?? "-"}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
