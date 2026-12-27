// Ilova ochilganda bir marta chaqiriladi: kirishni qayd etadi va a'zoning o'z holatini qaytaradi.
import { db, EndpointError } from 'sdk';
import { sql } from 'sdk/db';
import { join, touch, inviteLink } from '../lib/members.js';
import { ranking } from '../lib/scores.js';

export default async function (input, ctx) {
  const user = ctx.initData?.user;
  if (!user) throw new EndpointError('Telegram foydalanuvchisi aniqlanmadi', { code: 'NO_USER' });

  const joined = await join(user, ctx.initData.start_param);
  if (!joined) throw new EndpointError('Kirish uchun taklif havolasi kerak', { code: 'NEED_INVITE' });
  const me = await touch(joined);

  const answers = await db.all(sql`SELECT question, first_ok, ok FROM answers WHERE user_id = ${me.id}`);
  const done = await db.all(sql`SELECT lesson FROM finished WHERE user_id = ${me.id}`);
  const board = await ranking();
  const mine = board.find((r) => r.id === me.id);

  return {
    me: {
      id: me.id,
      name: me.name,
      photo: me.photo,
      role: me.role,
      streak: me.streak,
      points: mine.points,
      rank: mine.rank,
      ahead: board.filter((r) => r.points > mine.points).at(-1)?.points ?? null,
    },
    team: board.length,
    done: done.map((r) => r.lesson),
    answers: Object.fromEntries(answers.map((r) => [r.question, { first: !!r.first_ok, ok: !!r.ok }])),
    invite: me.role === 'admin' ? await inviteLink() : null,
  };
}
