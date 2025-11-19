"use client";
import { useState } from "react";
import Link from "next/link";

interface WishlistData {
  name: string;
  w1: string;
  w2: string;
  w3: string;
}

export default function GetPage() {
  const [name, setName] = useState("");
  const [data, setData] = useState<WishlistData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setError("");
    setData(null);
    setLoading(true);

    const res = await fetch("/api/get", {
      method: "POST",
      body: JSON.stringify({ name }),
    });

    setLoading(false);

    if (!res.ok) {
      setError("Wishlist tidak ditemukan!");
      return;
    }

    const result: WishlistData = await res.json();
    setData(result);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ivory">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-gray-200 relative">

        <h1 className="text-2xl font-semibold text-center text-forest mb-6">
          🔍Cari Wishlist
        </h1>

        {/* Input */}
        <input
          className="w-full p-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-green-700 focus:outline-none"
          placeholder="Masukkan nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Search button */}
        <button
          onClick={search}
          disabled={loading}
          className="w-full mt-4 py-3 rounded-xl bg-green-800 text-white font-semibold shadow-md hover:bg-green-700 transition disabled:opacity-50"
        >
          {loading ? "Mencari..." : "Cari Wishlist"}
        </button>

        {/* Error */}
        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Data Result */}
        {data && (
          <div className="mt-6 p-2 rounded-xl border text-center bg-gray-50 shadow-sm">
            <p className="text-lg text-gray-700 font-normal mb-2">
              Wishlist {data.name}🎁
            </p>
            <ul className="text-forest font-semibold space-y-1">
              <li>1. {data.w1}</li>
              <li>2. {data.w2}</li>
              <li>3. {data.w3}</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
