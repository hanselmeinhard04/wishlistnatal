"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FestiveHeader from "../components/FestiveHeader";
import SearchableNameSelect from "../components/SearchableNameSelect";
import Snowfall from "../components/Snowfall";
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
    <main className="relative min-h-dvh bg-[#0e3122] flex flex-col pb-8 overflow-x-hidden">
      <Snowfall />
      <FestiveHeader activeTab="add" />

      <div className="card-enter relative z-10 w-full max-w-lg mx-auto px-4 flex-1 flex items-start sm:items-center">
        <div className="relative w-full rounded-3xl bg-[#FBF6EE] text-[#1b241e] p-5 sm:p-8 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.55)] border-2 border-[#D8A648]/45">
          <div className="mb-6">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e3122]">
              Write Your Wishlist
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
              Select your name from the list and describe the Christmas gift you
              wish for.
            </p>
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
              placeholder="Search or select your name..."
              required
              invalid={nameInvalid}
            />

            <div>
              <label
                htmlFor="wishlist-gift"
                className="block text-sm font-semibold text-green-950 mb-1.5"
              >
                Desired Gift
                <span className="text-[#B8252A] ml-1" aria-hidden="true">
                  *
                </span>
              </label>
              <textarea
                id="wishlist-gift"
                name="wishlist"
                rows={5}
                maxLength={500}
                required
                aria-invalid={wishlistInvalid || undefined}
                aria-describedby="wishlist-hint"
                placeholder="Write your Christmas gift you wish for..."
                value={wishlist}
                onChange={(e) => {
                  setWishlist(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
                className={`w-full px-4 py-3 text-base rounded-2xl border bg-white text-stone-900 placeholder:text-stone-400 shadow-sm resize-y min-h-36 transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14452F] ${
                  wishlistInvalid
                    ? "border-red-600 ring-2 ring-red-200"
                    : "border-stone-300 hover:border-[#14452F]/60"
                }`}
              />

            </div>

            {errorMsg && (
              <div
                role="alert"
                aria-live="polite"
                className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm text-center font-medium"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-14 px-6 py-3.5 rounded-2xl bg-[#B8252A] text-white font-semibold text-base sm:text-lg shadow-md hover:bg-[#9e1e23] active:scale-[0.98] transition duration-150 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8252A]"
            >
              {loading ? "Saving..." : "🎁 Save Wishlist"}
            </button>
          </form>

          {success && (
            <div
              role="status"
              aria-live="polite"
              className="card-enter absolute inset-0 bg-[#0e3122]/75 flex items-center justify-center rounded-3xl backdrop-blur-xs p-6 z-20"
            >
              <div className="bg-[#FBF6EE] p-6 rounded-2xl shadow-2xl text-center max-w-xs w-full border-2 border-[#D8A648]">
                <div className="text-4xl mb-2" aria-hidden="true">
                  🎄
                </div>
                <p className="font-display text-[#0e3122] font-bold text-xl">
                  Wishlist Saved!
                </p>
                <p className="text-stone-600 text-sm mt-1">
                  Redirecting back to home...
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
