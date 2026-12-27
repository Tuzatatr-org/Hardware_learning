// Test javobi. To'g'ri variant va izoh faqat javobdan keyin yuboriladi.
import { db, EndpointError } from 'sdk';
import { sql } from 'sdk/db';
import { KEYS, SIZES } from '../lib/keys.js';
import { POINTS } from '../lib/config.js';
import { requireMember } from '../lib/members.js';
import { ranking } from '../lib/scores.js';
import { now } from '../lib/time.js';

const pay = (userId, lesson, amount, at) =>
  db.run(sql`INSERT INTO points (user_id, lesson, amount, at) VALUES (${userId}, ${lesson}, ${amount}, ${at})`);

export default async function (input, ctx) {
  const me = await requireMember(ctx);
  const { question, choice } = input;
  const key = Object.hasOwn(KEYS, String(question)) ? KEYS[question] : null;
  if (!key) throw new EndpointError('Bunday savol yo‘q', { code: 'NO_QUESTION' });
  if (!Number.isInteger(choice) || choice < 0 || choice > 3) {
    throw new EndpointError('Javob varianti noto‘g‘ri', { code: 'BAD_CHOICE' });
  }

  const ok = choice === key.right;
  const t = now();
  let earned = 0;

  // Birinchi urinish: qator faqat bir marta yoziladi, ikki marta bosilsa ham ball takrorlanmaydi.
  const first = await db.run(sql`INSERT INTO answers (user_id, question, lesson, tries, first_ok, ok, at)
    VALUES (${me.id}, ${question}, ${key.lesson}, 1, ${ok ? 1 : 0}, ${ok ? 1 : 0}, ${t})
    ON CONFLICT (user_id, question) DO NOTHING RETURNING question`);
  if (first.rows.length) {
    if (ok) earned = POINTS.first;
  } else {
    const fixed = ok
      ? await db.run(sql`UPDATE answers SET ok = 1, at = ${t}
          WHERE user_id = ${me.id} AND question = ${question} AND ok = 0 RETURNING question`)
      : { rows: [] };
    if (fixed.rows.length) earned = POINTS.retry;
    await db.run(sql`UPDATE answers SET tries = tries + 1 WHERE user_id = ${me.id} AND question = ${question}`);
  }
  if (earned) await pay(me.id, key.lesson, earned, t);

  // Darsdagi hamma savolga javob berilgan bo'lsa, dars tugagan hisoblanadi.
  let bonus = 0;
  const { n } = await db.get(sql`SELECT COUNT(*) AS n FROM answers WHERE user_id = ${me.id} AND lesson = ${key.lesson}`);
  if (n >= SIZES[key.lesson]) {
    const done = await db.run(sql`INSERT INTO finished (user_id, lesson, at) VALUES (${me.id}, ${key.lesson}, ${t})
      ON CONFLICT (user_id, lesson) DO NOTHING RETURNING lesson`);
    if (done.rows.length) {
      bonus = POINTS.finish;
      await pay(me.id, key.lesson, bonus, t);
    }
  }

  const mine = (await ranking()).find((r) => r.id === me.id);
  return { ok, right: key.right, why: key.why, earned, bonus, points: mine.points, rank: mine.rank };
}
