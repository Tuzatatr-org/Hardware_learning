// Sinov nusxasi: server javoblarini brauzerning o'zida hisoblaydi (qoidalar tgcloud/endpoints bilan bir xil).
// Jamoadoshlar va ularning natijalari to'qima.
import { KEYS, SIZES } from "./keys.js";

const POINTS = { first: 10, retry: 5, finish: 20 };
const DAY = 86400;
const STORE = "organ-demo";

// [ism, oxirgi 14 kundagi tashriflar, darslar]. Darsdagi har belgi bitta savol:
// 1 birinchi urinishda to'g'ri, 2 keyin tuzatilgan, 0 xato. Boshida "*" bo'lsa, dars shu hafta o'tilgan.
const PEOPLE = [
  ["Sardor", "01101111011111", { hw1: "1111", fw1: "1111", sw1: "1111", hw5: "1110", sw4: "*1201", md1: "*1111" }],
  ["Dilnoza", "01111011101111", { hw1: "1111", fw1: "1121", sw1: "1111", hw5: "*1121", fw2: "*1111" }],
  ["Malika", "00110110011011", { md1: "1111", hw1: "1211", md7: "*1211" }],
  ["Jasur", "00011010011101", { hw1: "1111", fw1: "*1101" }],
  ["Otabek", "01100100110000", { hw1: "1111", sw1: "1011" }],
  ["Kamola", "00001101001011", { hw1: "1121", sw1: "*1201" }],
  ["Bekzod", "00010010010110", { fw1: "1101", hw1: "*1001" }],
  ["Nodira", "00000110100101", { md7: "1111", md1: "*12" }],
  ["Shahzoda", "00100100010000", { fw1: "0111" }],
  ["Aziz", "00010001000100", { hw1: "1120" }],
  ["Ulug‘bek", "00000000000010", {}],
];
const MINUTES = [6, 48, 95, 21, 0, 130, 0, 200, 0, 0, 0]; // bugun kirganlar necha daqiqa oldin ko'ringan

const now = () => Math.floor(Date.now() / 1000);
const midnight = () => new Date().setHours(0, 0, 0, 0) / 1000;
const weekStart = () => midnight() - ((new Date().getDay() + 6) % 7) * DAY;

let memory = { answers: {}, done: {}, log: [] };
try { memory = { ...memory, ...JSON.parse(localStorage.getItem(STORE)) }; } catch { /* xotira yopiq bo'lsa, shu ochilish uchun ishlaydi */ }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(memory)); } catch { /* yuqoridagi izoh */ } };

function worth(marks, lesson) {
  const sum = [...marks].reduce((a, c) => a + (c === "1" ? POINTS.first : c === "2" ? POINTS.retry : 0), 0);
  return sum + (marks.length === SIZES[lesson] ? POINTS.finish : 0);
}

function others() {
  return PEOPLE.map(([name, visits, lessons], i) => {
    const last = visits.lastIndexOf("1");
    const seenAt = last === 13 ? Math.max(midnight(), now() - MINUTES[i] * 60) : midnight() - (13 - last) * DAY + (9 + i) * 3600;
    const list = Object.entries(lessons).map(([lesson, raw]) => ({ lesson, week: raw[0] === "*", marks: raw.replace("*", "") }));
    return {
      id: i + 2, name, photo: null, role: "member", seenAt, visits,
      streak: last < 12 ? 0 : visits.slice(0, last + 1).match(/1*$/)[0].length,
      list, points: (week) => list.reduce((a, l) => a + (!week || l.week ? worth(l.marks, l.lesson) : 0), 0),
      lessons: (week) => list.filter((l) => l.marks.length === SIZES[l.lesson] && (!week || l.week)).map((l) => l.lesson),
    };
  });
}

function self() {
  const from = weekStart();
  const qs = Object.entries(memory.answers);
  return {
    id: 1, name: "Mehmon", photo: null, role: "admin", seenAt: now(), visits: "00000000000001", streak: 1,
    first: qs.filter(([, a]) => a.first).length, answered: qs.length,
    points: (week) => memory.log.reduce((a, p) => a + (!week || p.at >= from ? p.amount : 0), 0),
    lessons: (week) => Object.keys(memory.done).filter((l) => !week || memory.done[l] >= from),
  };
}

function ranking(week) {
  const rows = [self(), ...others()].map((m) => ({ id: m.id, name: m.name, photo: m.photo, points: m.points(week), lessons: m.lessons(week).length }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  let rank = 0;
  rows.forEach((r, i) => { if (!i || r.points !== rows[i - 1].points) rank = i + 1; r.rank = rank; });
  return rows;
}

const API = {
  bootstrap() {
    const board = ranking(), mine = board.find((r) => r.id === 1), me = self();
    return {
      me: { id: 1, name: me.name, photo: null, role: "admin", streak: 1, points: mine.points, rank: mine.rank, ahead: board.filter((r) => r.points > mine.points).at(-1)?.points ?? null },
      team: board.length, done: Object.keys(memory.done), answers: memory.answers, invite: null,
    };
  },
  answer({ question, choice }) {
    const key = KEYS[question], ok = choice === key.right, old = memory.answers[question], at = now();
    let earned = 0, bonus = 0;
    if (!old) earned = ok ? POINTS.first : 0;
    else if (ok && !old.ok) earned = POINTS.retry;
    memory.answers[question] = { first: old ? old.first : ok, ok: ok || !!old?.ok };
    const n = Object.keys(memory.answers).filter((q) => KEYS[q]?.lesson === key.lesson).length;
    if (n >= SIZES[key.lesson] && !memory.done[key.lesson]) { memory.done[key.lesson] = at; bonus = POINTS.finish; }
    if (earned + bonus) memory.log.push({ amount: earned + bonus, at });
    save();
    const mine = ranking().find((r) => r.id === 1);
    return { ok, right: key.right, why: key.why, earned, bonus, points: mine.points, rank: mine.rank };
  },
  rating: ({ period }) => ({ me: 1, rows: ranking(period === "week") }),
  team() {
    const me = self(), rest = others(), all = [me, ...rest];
    const tally = {};
    const count = (q, good) => { const t = (tally[q] ??= { n: 0, good: 0 }); t.n++; t.good += good ? 1 : 0; };
    for (const m of rest) {
      const marks = m.list.flatMap((l) => [...l.marks].map((c, i) => [`${l.lesson}-${i + 1}`, c === "1"]));
      marks.forEach(([q, good]) => count(q, good));
      m.answered = marks.length;
      m.first = marks.filter(([, good]) => good).length;
    }
    Object.entries(memory.answers).forEach(([q, a]) => count(q, a.first));
    return {
      me: 1,
      days: Array.from({ length: 14 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (13 - i));
        return { day: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, n: all.filter((m) => m.visits[i] === "1").length };
      }),
      members: all.sort((a, b) => b.seenAt - a.seenAt).map((m) => ({
        id: m.id, name: m.name, photo: null, role: m.role, seenAt: m.seenAt, streak: m.streak, points: m.points(), visits: m.visits.replaceAll("0", "").length,
        accuracy: m.answered ? Math.round((m.first / m.answered) * 100) : null, lessons: m.lessons(),
      })),
      hard: Object.entries(tally).filter(([, t]) => t.n >= 3 && t.good < t.n).sort(([, a], [, b]) => a.good / a.n - b.good / b.n || b.n - a.n).slice(0, 3)
        .map(([question, t]) => ({ question, answers: t.n, good: Math.round((t.good / t.n) * 100) })),
    };
  },
};

export const call = async (name, input) => API[name](input);
