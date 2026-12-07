// One Perfect Dish: The Indonesian Recipe Bounty
// main.ts — writes one concrete Indonesian recipe to /output/entry.txt.
// The recipe is a fixed, deterministic text: every run produces the same
// bytes, so the two grader runs are byte-identical by construction.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. The recipe below is kept well under 1000 chars.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `SOTO AYAM LAMONGAN
Sup ayam kuning Jawa Timur, 4 porsi, 45 menit.

BAHAN
1 ekor ayam kampung 1 kg, potong 4
2 L air
3 sdm minyak
Bumbu halus: 6 bawang merah, 4 bawang putih, 3 cm kunyit, 2 cm jahe, 1 sdt ketumbar, 1/2 sdt merica
2 serai geprek; 3 daun jeruk; 2 daun salam
1 sdt garam; 1 sdt gula
Pelengkap: 100 g soun, 2 telur rebus, 100 g tauge, daun bawang, bawang goreng, jeruk nipis, sambal

CARA
1. Rebus ayam dalam 2 L air api sedang 30 menit sampai empuk; angkat, suwir dagingnya.
2. Tumis bumbu halus, serai, daun jeruk, salam dengan minyak 3 menit api sedang sampai minyak terpisah.
3. Masukkan tumisan ke kaldu, beri garam dan gula, didihkan 10 menit api kecil.
4. Seduh soun air panas 2 menit, tiriskan.
5. Tata soun, ayam suwir, tauge, telur di mangkuk; siram kuah mendidih; taburi bawang goreng, daun bawang; peras jeruk nipis.

Kuahnya kuning keemasan, harum serai dan kunyit, gurih hangat; ayam lembut, soun licin, jeruk nipis membangunkan semuanya.`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = RECIPE.trim() + "\n";
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);
}

main();
