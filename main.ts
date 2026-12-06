// Baris Python final untuk bounty "Best One Line of Python".
// Satu baris ini membaca sebuah JWT dari stdin lalu mencetak payload-nya
// (klaim JSON di segmen tengah token) — hanya memakai pustaka standar Python.
// Triknya: JWT memakai base64url TANPA padding, sedangkan decoder base64 Python
// menuntut padding; `+ '=='` mengembalikan padding yang dipangkas standar JWT.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Baris yang dinilai juri: 90 karakter, satu baris fisik, Python 3 valid.
const BARIS_PYTHON =
  "import json,base64;print(json.loads(base64.urlsafe_b64decode(input().split('.')[1]+'==')))";

// Gerbang bounty: entry.txt harus 1-500 karakter. Gagal keras bila meleset,
// supaya tidak ada entri setengah jadi yang terkirim.
if (BARIS_PYTHON.length < 1 || BARIS_PYTHON.length > 500) {
  throw new Error(
    `baris entri ${BARIS_PYTHON.length} karakter, di luar gerbang 1-500`,
  );
}

// Satu baris FISIK: bila ada yang menyunting baris ini sampai mengandung
// newline, program harus gagal keras — bounty ini menilai satu baris, bukan dua.
if (BARIS_PYTHON.includes("\n") || BARIS_PYTHON.includes("\r")) {
  throw new Error("baris entri mengandung newline: bukan satu baris fisik");
}

// Tulis secara deterministik: tanpa acak, tanpa input, tanpa jaringan, tanpa jam.
const folderKeluaran = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folderKeluaran, { recursive: true });
writeFileSync(join(folderKeluaran, "entry.txt"), BARIS_PYTHON, "utf8");
