import { requireMember } from '../lib/members.js';
import { ranking } from '../lib/scores.js';
import { now, weekStart } from '../lib/time.js';

export default async function (input, ctx) {
  const me = await requireMember(ctx);
  const week = input.period === 'week';
  return { me: me.id, rows: await ranking(week ? weekStart(now()) : 0) };
}
