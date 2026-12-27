import { db, api, EndpointError } from 'sdk';
import { sql } from 'sdk/db';
import { now, dayOf } from './time.js';

const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
const newCode = () =>
  Array.from({ length: 12 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('');

const fullName = (user) =>
  [user.first_name, user.last_name].filter(Boolean).join(' ').slice(0, 64) || 'Nomsiz';

export async function getSetting(key) {
  const row = await db.get(sql`SELECT value FROM settings WHERE key = ${key}`);
  return row ? row.value : null;
}

export async function setSetting(key, value) {
  await db.run(sql`INSERT INTO settings (key, value) VALUES (${key}, ${value})
    ON CONFLICT (key) DO UPDATE SET value = excluded.value`);
}

export async function inviteCode({ renew = false } = {}) {
  const old = renew ? null : await getSetting('invite');
  if (old) return old;
  const code = newCode();
  await setSetting('invite', code);
  return code;
}

export async function inviteLink() {
  let username = await getSetting('bot');
  if (!username) {
    username = (await api.getMe()).username;
    await setSetting('bot', username);
  }
  return `https://t.me/${username}?start=${await inviteCode()}`;
}

/**
 * Telegram foydalanuvchisini a'zoga aylantiradi yoki null qaytaradi.
 * Birinchi kirgan odam rahbar bo'ladi. Qolganlarga taklif kodi kerak.
 */
export async function join(user, code) {
  const row = await db.get(sql`SELECT * FROM members WHERE id = ${user.id}`);
  const t = now();
  const name = fullName(user);
  if (row) {
    await db.run(sql`UPDATE members SET name = ${name}, username = ${user.username ?? null},
      photo = COALESCE(${user.photo_url ?? null}, photo) WHERE id = ${user.id}`);
    return { ...row, name };
  }

  // Bitta so'rovda tekshirib yozamiz: ikki kishi bir paytda kirsa ham rahbar bitta bo'ladi.
  await db.run(sql`INSERT INTO members (id, name, username, photo, role, joined_at, seen_at, streak)
    SELECT ${user.id}, ${name}, ${user.username ?? null}, ${user.photo_url ?? null}, 'admin', ${t}, ${t}, 0
    WHERE NOT EXISTS (SELECT 1 FROM members)`);
  const first = await db.get(sql`SELECT * FROM members WHERE id = ${user.id}`);
  if (first) return first;

  if (!code || code !== (await inviteCode())) return null;
  await db.run(sql`INSERT INTO members (id, name, username, photo, role, joined_at, seen_at, streak)
    VALUES (${user.id}, ${name}, ${user.username ?? null}, ${user.photo_url ?? null}, 'member', ${t}, ${t}, 0)
    ON CONFLICT (id) DO NOTHING`);
  return db.get(sql`SELECT * FROM members WHERE id = ${user.id}`);
}

// Kirishni qayd etadi: oxirgi vaqt, kun va ketma-ket kunlar soni
export async function touch(member) {
  const t = now();
  const today = dayOf(t);
  if (member.last_day === today) {
    await db.run(sql`UPDATE members SET seen_at = ${t} WHERE id = ${member.id}`);
    return { ...member, seen_at: t };
  }
  const streak = member.last_day === dayOf(t - 86400) ? member.streak + 1 : 1;
  await db.run(sql`UPDATE members SET seen_at = ${t}, last_day = ${today}, streak = ${streak} WHERE id = ${member.id}`);
  await db.run(sql`INSERT INTO visits (user_id, day) VALUES (${member.id}, ${today}) ON CONFLICT (user_id, day) DO NOTHING`);
  return { ...member, seen_at: t, last_day: today, streak };
}

// Endpointlar uchun: a'zo bo'lmasa, kirishga ruxsat yo'q
export async function requireMember(ctx) {
  const user = ctx.initData?.user;
  const row = user && (await db.get(sql`SELECT * FROM members WHERE id = ${user.id}`));
  if (!row) throw new EndpointError('Kirish uchun taklif havolasi kerak', { code: 'NEED_INVITE' });
  return row;
}
