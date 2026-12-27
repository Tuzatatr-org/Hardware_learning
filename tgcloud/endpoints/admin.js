// Faqat rahbar uchun: taklif havolasini yangilash va a'zoni chiqarish.
import { db, EndpointError } from 'sdk';
import { sql } from 'sdk/db';
import { requireMember, inviteCode, inviteLink } from '../lib/members.js';

export default async function (input, ctx) {
  const me = await requireMember(ctx);
  if (me.role !== 'admin') throw new EndpointError('Bu amal faqat rahbar uchun', { code: 'NOT_ADMIN' });

  if (input.action === 'renewInvite') {
    await inviteCode({ renew: true });
    return { invite: await inviteLink() };
  }

  if (input.action === 'remove') {
    if (!Number.isInteger(input.id) || input.id === me.id) {
      throw new EndpointError('Bu a’zoni chiqarib bo‘lmaydi', { code: 'BAD_MEMBER' });
    }
    // Avval natijalar, keyin a'zoning o'zi. Kod yangilanadi: eski havola bilan qaytib kira olmaydi.
    await db.run(sql`DELETE FROM points WHERE user_id = ${input.id}`);
    await db.run(sql`DELETE FROM finished WHERE user_id = ${input.id}`);
    await db.run(sql`DELETE FROM answers WHERE user_id = ${input.id}`);
    await db.run(sql`DELETE FROM visits WHERE user_id = ${input.id}`);
    await db.run(sql`DELETE FROM members WHERE id = ${input.id}`);
    await inviteCode({ renew: true });
    return { invite: await inviteLink() };
  }

  throw new EndpointError('Noma’lum amal', { code: 'BAD_ACTION' });
}
