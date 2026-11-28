// Daftar nama peserta Wishlist Natal.
// Ganti atau tambahkan nama di array RAW_NAMES di bawah ini;
// daftar akan otomatis diurutkan sesuai alfabet (A-Z).

const RAW_NAMES: string[] = [
  "Andreas",
  "Bella",
  "Caleb",
  "Daniel",
  "Ester",
  "Felicia",
  "Gabriel",
  "Hana",
  "Joshua",
  "Kevin",
  "Lidya",
  "Matthew",
  "Natasha",
  "Rachel",
  "Samuel",
  "Yohanes",
];

export const SORTED_NAMES: string[] = [...RAW_NAMES].sort((a, b) =>
  a.localeCompare(b, "id", { sensitivity: "base" })
);
