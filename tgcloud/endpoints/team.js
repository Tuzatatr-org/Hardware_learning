// Jamoa statistikasi: kim qachon kirdi, kunlik tashriflar, yo'nalishlar va qiyin savollar.
import { db } from 'sdk';
import { sql } from 'sdk/db';
import { requireMember } from '../lib/members.js';
import { now, lastDays } from '../lib/time.js';

export default async function (input, ctx) {
  const me = await requireMember(ctx);
  const days = lastDays(now(), 14);

  const members = await db.all(sql`
    SELECT m.id, m.name, m.photo, m.role, m.seen_at, m.streak, m.last_day,
      (SELECT COALESCE(SUM(amount), 0) FROM points p WHERE p.user_id = m.id) AS points,
      (SELECT COUNT(*) FROM visits v WHERE v.user_id = m.id) AS visits,
      (SELECT COUNT(*) FROM answers a WHERE a.user_id = m.id) AS answered,
      (SELECT COALESCE(SUM(first_ok), 0) FROM answers a WHERE a.user_id = m.id) AS first_ok
    FROM members m ORDER BY m.seen_at DESC`);
  const done = await db.all(sql`SELECT user_id, lesson FROM finished`);
  const visits = await db.all(sql`SELECT day, COUNT(*) AS n FROM visits WHERE day >= ${days[0]} GROUP BY day`);
  const hard = await db.all(sql`
    SELECT question, COUNT(*) AS n, SUM(first_ok) AS good FROM answers
    GROUP BY question HAVING COUNT(*) >= 3 AND SUM(first_ok) < COUNT(*)
    ORDER BY CAST(SUM(first_ok) AS REAL) / COUNT(*) ASC, n DESC LIMIT 3`);

  const byDay = Object.fromEntries(visits.map((v) => [v.day, v.n]));
  const lessons = {};
  for (const r of done) (lessons[r.user_id] ??= []).push(r.lesson);

  return {
    me: me.id,
    days: days.map((day) => ({ day, n: byDay[day] || 0 })),
    members: members.map((m) => ({
      id: m.id, name: m.name, photo: m.photo, role: m.role,
      seenAt: m.seen_at, points: m.points, visits: m.visits,
      streak: m.last_day >= days.at(-2) ? m.streak : 0, // kecha ham, bugun ham kirmagan bo'lsa uzilgan
      accuracy: m.answered ? Math.round((m.first_ok / m.answered) * 100) : null,
      lessons: lessons[m.id] || [],
    })),
    hard: hard.map((h) => ({ question: h.question, answers: h.n, good: Math.round((h.good / h.n) * 100) })),
  };
}
