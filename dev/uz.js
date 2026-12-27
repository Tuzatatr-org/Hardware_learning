// Matndagi oddiy apostrofni o‘zbek harflariga aylantiradi: o' -> o‘, g' -> g‘, ma'no -> ma’no.
import fs from 'node:fs';
// Arduino'da kabi xorijiy nomlardan keyin tutuq belgisi keladi
const NAMES = /(Arduino|Uno|Nano|Pico|Studio|Pro|Video|Leonardo)'(?=\p{L})/gu;
export const uz = (s) => s.replace(NAMES, '$1’').replace(/([oOgG])'(?=[\p{L}\s.,:;!?<)”"’`-]|$)/gu, (m, c, i, all) => (/\p{L}/u.test(all[i + 2] || '') || /\p{L}/u.test(all[i - 1] || '') ? `${c}‘` : m)).replace(/(\p{L})'(?=\p{L})/gu, '$1’');
if (process.argv[1]?.endsWith('uz.js')) for (const f of process.argv.slice(2)) {
  const a = fs.readFileSync(f, 'utf8'), b = uz(a);
  if (a !== b) fs.writeFileSync(f, b);
  console.log(f, a === b ? "o'zgarmadi" : "aylantirildi", (b.match(/'/g) || []).length, "ta oddiy ' qoldi");
}
