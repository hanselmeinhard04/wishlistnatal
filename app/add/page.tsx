"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ExecutiveHeader from "../components/ExecutiveHeader";
import SearchableNameSelect from "../components/SearchableNameSelect";
import StarCrest from "../components/StarCrest";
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
    <main className="min-h-dvh executive-backdrop flex flex-col pb-10 overflow-x-hidden">
      <ExecutiveHeader activeTab="add" />

      <div className="folio-enter w-full max-w-xl mx-auto px-4 sm:px-6 flex-1 flex items-start sm:items-center">
        <div className="relative w-full rounded-xl bg-[#F7F8FA] text-[#16212E] p-2.5 sm:p-3 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.6)] border border-[#D6BA7C]/35">
          <div className="relative rounded-lg border border-[#B89652]/45 bg-[#F7F8FA] px-5 py-6 sm:px-8 sm:py-8">
            <div className="mb-6">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1A2B]">
                Write Your Wishlist
              </h1>
              <p className="mt-1.5 text-sm text-[#526071] leading-relaxed">
                Select your name and describe the Christmas gift you wish to
                receive.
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
                placeholder="Select or search your name..."
                required
                invalid={nameInvalid}
              />

              <div>
                <label
                  htmlFor="wishlist-gift"
                  className="block text-sm font-medium text-[#16212E] mb-1.5"
                >
                  Desired Gift
                  <span className="text-[#7B1E2E] ml-1" aria-hidden="true">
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
                  placeholder="Describe the gift you would like to receive..."
                  value={wishlist}
                  onChange={(e) => {
                    setWishlist(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  className={`w-full px-4 py-3 text-base rounded-lg border bg-white text-[#16212E] placeholder:text-slate-400 shadow-xs resize-y min-h-36 transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1A2B] ${
                    wishlistInvalid
                      ? "border-[#7B1E2E] ring-2 ring-[#7B1E2E]/15"
                      : "border-slate-300 hover:border-[#0B1A2B]/50"
                  }`}
                />
                <div
                  id="wishlist-hint"
                  className="mt-1.5 flex items-center justify-between gap-4 text-xs text-[#526071]"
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
                  className="p-3.5 rounded-lg bg-[#FDF2F4] border border-[#7B1E2E]/30 text-[#7B1E2E] text-sm font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-12 px-6 py-3 rounded-lg bg-[#7B1E2E] text-white font-medium text-base shadow-xs hover:bg-[#631624] active:scale-[0.99] transition duration-150 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B1E2E]"
              >
                {loading ? "Saving..." : "Save Wishlist"}
              </button>
            </form>

            {success && (
              <div
                role="status"
                aria-live="polite"
                className="folio-enter absolute inset-0 bg-[#0B1A2B]/80 flex items-center justify-center rounded-lg backdrop-blur-xs p-6 z-20"
              >
                <div className="bg-[#F7F8FA] p-7 rounded-lg shadow-2xl text-center max-w-xs w-full border border-[#B89652]">
                  <StarCrest variant="seal" className="mx-auto mb-3" />
                  <p className="font-display text-[#0B1A2B] font-semibold text-2xl">
                    Wishlist saved
                  </p>
                  <p className="text-[#526071] text-sm mt-1">
                    Returning to home...
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
