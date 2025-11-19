import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-ivory flex items-center justify-center p-6">
      <div className="relative w-full max-w-3xl mx-auto">
        <div className="border-4 border-red-700 rounded-lg p-6">
          <div className="border-4 border-green-800 rounded-md p-8 bg-ivory">

            <div className="relative z-20 flex flex-col items-center text-center">
              <p className="text-lg tracking-widest text-green-900 uppercase">
                PBC DPG
              </p>

              <div className="w-full flex justify-center">
                <img
                  src="/bell.png"
                  alt="bell"
                  className="max-w-xs w-48 sm:w-64"
                />
              </div>

              <h1
                className="mt-4 text-6xl sm:text-8xl text-green-900 leading-13"
                style={{ fontFamily: "var(--font-playball)" }}
              >
                Christmas Celebration
              </h1>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
                <Link
                  href="/add"
                  className="w-55 py-3 bg-red-700 text-white rounded-full shadow-lg hover:bg-red-600 transition text-lg font-semibold"
                >
                  🎁 Tambah Wishlist
                </Link>

                <Link
                  href="/get"
                  className="w-55 py-3 bg-green-800 text-white rounded-full shadow-lg hover:bg-green-700 transition text-lg font-semibold"
                >
                  🔍 Lihat Wishlist
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
