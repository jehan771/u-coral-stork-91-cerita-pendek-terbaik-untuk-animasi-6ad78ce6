// Cerita Pendek Terbaik untuk Animasi AI
// u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
// "Radio Besok" — cerita orisinal, ditulis selama sesi ini.
// Deterministik: tanpa network, tanpa random, tanpa jam.
// Program menulis satu teks (1-1000 karakter) ke /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Paruh pertama cerita (paruh kedua menyusul di bawah).
const PART1 = `Alat bantu dengar Pak Harun rusak setelah jatuh ke selokan. Penggantinya — barang bekas dari pasar loak — menangkap siaran aneh: cuaca besok, skor pertandingan yang belum dimainkan, dan penyiar yang menyebut namanya. Pagi pertama, siaran itu berkata kucing tetangga yang hilang akan pulang — dan sore itu, kucing itu muncul di pagar. Suatu pagi ia mendengar: "Seorang pria tua menyelamatkan anak yang jatuh ke selokan di Jalan Melati." Pak Harun menjauhi Jalan Melati seharian: memutar lewat gang lain, menolak undangan tetangga, mengunci pintu. `;

// Paruh kedua cerita: penyelamatan, pengenalan, dan anggukan terakhir.
const PART2 = `Menjelang magrib, dari balik jendela, ia mendengar bunyi cipratan. Ia berlari, menyingsingkan celana, menarik bocah itu dari selokan. Bocah itu batuk — bocah yang sama yang selalu menirukan denging alat lamanya di depan teman-temannya. Ia menatap Pak Harun. "Kakek yang di radio bilang kakek akan datang — dan kakek akan mengajariku berenang." Pak Harun terpaku — suara penyiar itu adalah suaranya sendiri, sepuluh tahun lebih tua. Ia mengangguk.`;

const STORY = PART1 + PART2;

// Gate: UTF-8, 1-1000 karakter, bukan hanya whitespace.
if (STORY.length < 1 || STORY.length > 1000 || STORY.trim().length === 0) {
  throw new Error(`Cerita tidak valid: ${STORY.length} karakter (harus 1-1000).`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
