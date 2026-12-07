// Daftar nama peserta Wishlist Natal KCU DPG.
// Ganti atau tambahkan nama di array RAW_NAMES di bawah ini;
// daftar akan otomatis diurutkan sesuai alfabet (A-Z).

const RAW_NAMES: string[] = [
  "LJ Nyap",
  "Rita",
  "Lauw Lily",
  "Vivi",
  "Henny",
  "Listijowati",
  "Budi",
  "Jap Chen-Chen",
  "Sherly",
  "Djefri",
  "Jimmy",
  "Stefhanie",
  "Dheka",
  "Yessica",
  "Bena",
  "Vinda",
  "Flo",
  "Shinta",
  "Ilma",
  "Michael",
  "Yenny",
  "Anna AIA",
  "Marcelino BCAi",
  "Vemy AIA",
];

export const SORTED_NAMES: string[] = [...RAW_NAMES].sort((a, b) =>
  a.localeCompare(b, "id", { sensitivity: "base" })
);
