"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ExecutiveHeader from "../components/ExecutiveHeader";
import HolidayTreeEmblem from "../components/HolidayTreeEmblem";
import SearchableNameSelect from "../components/SearchableNameSelect";
import WinterSparkles from "../components/WinterSparkles";
import { SORTED_NAMES } from "../data/names";

export default function AddPage() {
  const [name, setName] = useState("");
  const [wishlist, setWishlist] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const router = useRouter();

  const nameInvalid = submitted && !name.trim();
  const wishlistInvalid = submitted && !wishlist.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setErrorMsg("");

    if (!name.trim() || !wishlist.trim()) {
      setErrorMsg("Please select your name and describe the gift you wish for.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          wishlist: wishlist.trim(),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(
          data.error || "Failed to save your wishlist. Please try again."
        );
        setLoading(false);
        return;
      }

      setLoading(false);
      setSuccess(true);
      setName("");
      setWishlist("");
      setSubmitted(false);

      setTimeout(() => {
        router.push("/");
      }, 1500);
    } catch {
      setLoading(false);
      setErrorMsg("Network error occurred. Please try again.");
    }
  };

  return (
    <main className="relative min-h-dvh winter-gala-bg text-white flex flex-col pb-20 sm:pb-10 overflow-x-hidden">
      <WinterSparkles />
      <ExecutiveHeader activeTab="add" />

      <div className="card-enter relative z-10 w-full max-w-xl mx-auto px-4 sm:px-6 flex-1 flex items-start sm:items-center">
        <div className="glass-card relative w-full rounded-2xl p-5 sm:p-8 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.65)]">
          {/* Subtle top metallic gold hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C872]/60 to-transparent"
          />

          <div className="mb-6 flex items-start gap-3.5 sm:gap-4">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#C4263B]/35 to-[#9E1B2D]/25 border border-[#E8C872]/30 flex items-center justify-center text-[#F3D88B] shrink-0 mt-0.5">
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
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                Write Your Wishlist
              </h1>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                Select your name and describe the Christmas gift you wish to
                receive.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Christmas Wishlist Form"
            className="space-y-5"
          >
            <SearchableNameSelect
              id="wishlist-name"
              name="name"
              label="Name"
              options={SORTED_NAMES}
              value={name}
              onChange={(val) => {
                setName(val);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Select or search your name..."
              required
              invalid={nameInvalid}
            />

            <div>
              <label
                htmlFor="wishlist-gift"
                className="block text-sm font-medium text-slate-100 mb-1.5"
              >
                Desired Gift
                <span className="text-[#F27482] ml-1" aria-hidden="true">
                  *
                </span>
              </label>
              <textarea
                id="wishlist-gift"
                name="wishlist"
                rows={4}
                maxLength={500}
                required
                aria-invalid={wishlistInvalid || undefined}
                aria-describedby="wishlist-hint"
                placeholder="Describe the gift you would like to receive..."
                value={wishlist}
                onChange={(e) => {
                  setWishlist(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
                className={`w-full px-4 py-3 text-base rounded-xl border bg-[#071324]/85 text-white placeholder:text-slate-400 shadow-inner resize-y min-h-32 sm:min-h-36 transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C872] ${
                  wishlistInvalid
                    ? "border-[#F27482] ring-2 ring-[#F27482]/20"
                    : "border-white/15 hover:border-[#E8C872]/50"
                }`}
              />
              <div
                id="wishlist-hint"
                className="mt-1.5 flex items-center justify-between gap-4 text-xs text-slate-400"
              >
                <span>
                  Include specifics such as size, color, or brand if helpful.
                </span>
                <span className="tabular-nums shrink-0">
                  {wishlist.length} / 500
                </span>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                aria-live="polite"
                className="p-3.5 rounded-xl bg-[#C4263B]/20 border border-[#F27482]/40 text-[#FFD5DB] text-sm font-medium"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-13 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C4263B] to-[#9E1B2D] hover:from-[#D42B42] hover:to-[#B01F33] text-white font-semibold text-base shadow-[0_12px_28px_-8px_rgba(196,38,59,0.55)] active:scale-[0.985] transition duration-150 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C872]"
            >
              {loading ? "Saving..." : "Save Wishlist"}
            </button>
          </form>

          {success && (
            <div
              role="status"
              aria-live="polite"
              className="card-enter absolute inset-0 bg-[#061121]/85 flex items-center justify-center rounded-2xl backdrop-blur-md p-6 z-20"
            >
              <div className="bg-[#0B1D35] p-7 rounded-2xl shadow-2xl text-center max-w-xs w-full border border-[#E8C872]/45">
                <HolidayTreeEmblem variant="seal" className="mx-auto mb-3" />
                <p className="font-display text-white font-bold text-2xl">
                  Wishlist Saved!
                </p>
                <p className="text-slate-300 text-sm mt-1.5">
                  Wishing you a joyful Christmas! Returning home...
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
