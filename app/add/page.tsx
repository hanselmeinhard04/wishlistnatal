"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface WishlistForm {
  name: string;
  w1: string;
  w2: string;
  w3: string;
}

export default function AddPage() {
  const [form, setForm] = useState<WishlistForm>({
    name: "",
    w1: "",
    w2: "",
    w3: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const router = useRouter();

  const submit = async () => {
    setLoading(true);

    const res = await fetch("/api/add", {
      method: "POST",
      body: JSON.stringify(form),
    });

    setLoading(false);

    if (res.ok) {
      setSuccess(true);
      setForm({ name: "", w1: "", w2: "", w3: "" });

      // Redirect otomatis
      setTimeout(() => {
        router.push("/");
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ivory">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-gray-200 relative">

        <h1 className="text-2xl font-semibold text-center text-forest mb-6">
          Masukkan <br/><span className="font-bold text-2xl">WISHLIST NATAL🎁</span>
        </h1>

        {(["name", "w1", "w2", "w3"] as (keyof WishlistForm)[]).map((field) => (
          <div key={field} className="mb-4">
            <input
              className="w-full p-3 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-green-700 focus:outline-none"
              placeholder={
                field === "name"
                  ? "Nama"
                  : `Wishlist ${field[1]}`
              }
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            />
          </div>
        ))}

        <button
          onClick={submit}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-red-700 text-white font-semibold shadow-md hover:bg-red-600 transition disabled:opacity-50"
        >
          {loading ? "Menyimpan..." : "Simpan Wishlist"}
        </button>

        {/* Success Alert */}
        {success && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-2xl backdrop-blur-sm">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <p className="text-green-700 font-semibold text-lg">
                Wishlist berhasil disimpan!
              </p>
              <p className="text-gray-600 text-sm mt-1">
                Mengarahkan kembali ke halaman utama...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
