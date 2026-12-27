import './hooks.js';
import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const { resetDatabase, sent, db } = await import('./sdk.js');
const { sql } = await import('./sdk-db.js');
const load = async (name) => (await import(`../tgcloud/${name}.js`)).default;
const api = Object.fromEntries(await Promise.all(['bootstrap', 'answer', 'rating', 'team', 'admin'].map(async (n) => [n, await load(`endpoints/${n}`)])));
const message = await load('handlers/message');
const { KEYS, SIZES } = await import('../tgcloud/lib/keys.js');
const time = await import('../tgcloud/lib/time.js');

const as = (id, start_param) => ({ initData: { user: { id, first_name: `Azo${id}` }, start_param } });
const right = (q) => KEYS[q].right;
const wrong = (q) => (KEYS[q].right + 1) % 4;
const code = (link) => new URL(link).searchParams.get('start');
const refused = (codeName) => (e) => e.parameters?.code === codeName;
async function team(n) {
  const { invite } = await api.bootstrap({}, as(1));
  for (let id = 2; id <= n; id++) await api.bootstrap({}, as(id, code(invite)));
  return code(invite);
}

beforeEach(async () => { await resetDatabase(); sent.length = 0; });

test('birinchi kirgan rahbar bo‘ladi, qolganlarga taklif kerak', async () => {
  const first = await api.bootstrap({}, as(1));
  assert.equal(first.me.role, 'admin');
  assert.match(first.invite, /^https:\/\/t\.me\/sinov_bot\?start=[a-z2-9]{12}$/);
  await assert.rejects(api.bootstrap({}, as(2)), refused('NEED_INVITE'));
  await assert.rejects(api.bootstrap({}, as(2, 'yolgon')), refused('NEED_INVITE'));
  const second = await api.bootstrap({}, as(2, code(first.invite)));
  assert.equal(second.me.role, 'member');
  assert.equal(second.invite, null);
  assert.equal((await api.bootstrap({}, as(2))).team, 2);
  await assert.rejects(api.bootstrap({}, {}), refused('NO_USER'));
});

test('a’zo bo‘lmagan odam hech qaysi amalni ishlata olmaydi', async () => {
  await team(1);
  for (const [name, input] of [['answer', { question: 'hw1-1', choice: 0 }], ['rating', {}], ['team', {}], ['admin', { action: 'renewInvite' }]]) {
    await assert.rejects(api[name](input, as(9)), refused('NEED_INVITE'), name);
    await assert.rejects(api[name](input, {}), refused('NEED_INVITE'), name);
  }
});

test('ball: birinchi urinish 10, tuzatish 5, dars yakuni 20', async () => {
  await team(1);
  let r = await api.answer({ question: 'hw1-1', choice: right('hw1-1') }, as(1));
  assert.deepEqual([r.ok, r.earned, r.bonus, r.points], [true, 10, 0, 10]);
  r = await api.answer({ question: 'hw1-1', choice: right('hw1-1') }, as(1));
  assert.deepEqual([r.earned, r.points], [0, 10], 'bir savol uchun ikki marta ball berilmaydi');
  r = await api.answer({ question: 'hw1-2', choice: wrong('hw1-2') }, as(1));
  assert.deepEqual([r.ok, r.earned, r.right, r.why], [false, 0, right('hw1-2'), KEYS['hw1-2'].why]);
  r = await api.answer({ question: 'hw1-3', choice: right('hw1-3') }, as(1));
  r = await api.answer({ question: 'hw1-4', choice: right('hw1-4') }, as(1));
  assert.deepEqual([r.earned, r.bonus, r.points], [10, 20, 50], 'hamma savolga javob berilganda dars tugaydi');
  r = await api.answer({ question: 'hw1-2', choice: right('hw1-2') }, as(1));
  assert.deepEqual([r.earned, r.bonus, r.points], [5, 0, 55]);
  r = await api.answer({ question: 'hw1-2', choice: right('hw1-2') }, as(1));
  assert.equal(r.earned, 0);
  const b = await api.bootstrap({}, as(1));
  assert.deepEqual(b.done, ['hw1']);
  assert.deepEqual(b.answers['hw1-2'], { first: false, ok: true });
});

test('ikki marta tez bosilsa ham ball bir marta yoziladi', async () => {
  await team(1);
  const r = await Promise.all([1, 2, 3].map(() => api.answer({ question: 'fw1-1', choice: right('fw1-1') }, as(1))));
  assert.equal(r.reduce((a, x) => a + x.earned, 0), 10);
  const fixed = await api.answer({ question: 'fw1-2', choice: wrong('fw1-2') }, as(1));
  assert.equal(fixed.earned, 0);
  const again = await Promise.all([1, 2, 3].map(() => api.answer({ question: 'fw1-2', choice: right('fw1-2') }, as(1))));
  assert.equal(again.reduce((a, x) => a + x.earned, 0), 5);
});

test('noto‘g‘ri so‘rovlar rad etiladi', async () => {
  await team(1);
  for (const q of ['yoq-1', '__proto__', 'constructor', undefined, null, {}]) await assert.rejects(api.answer({ question: q, choice: 0 }, as(1)), refused('NO_QUESTION'));
  for (const c of [-1, 4, 1.5, '1', null, undefined]) await assert.rejects(api.answer({ question: 'hw1-1', choice: c }, as(1)), refused('BAD_CHOICE'));
});

test('reyting: haftalik va umumiy, teng ballda bir xil o‘rin', async () => {
  await team(4);
  await api.answer({ question: 'hw1-1', choice: right('hw1-1') }, as(2));
  await api.answer({ question: 'hw1-1', choice: right('hw1-1') }, as(3));
  await db.run(sql`INSERT INTO points (user_id, lesson, amount, at) VALUES (${4}, ${'sw1'}, ${60}, ${time.weekStart(time.now()) - 1})`);
  const week = (await api.rating({ period: 'week' }, as(1))).rows;
  assert.deepEqual(week.map((r) => [r.id, r.points, r.rank]), [[2, 10, 1], [3, 10, 1], [1, 0, 3], [4, 0, 3]]);
  const all = (await api.rating({ period: 'all' }, as(1))).rows;
  assert.deepEqual(all.map((r) => [r.id, r.points, r.rank]), [[4, 60, 1], [2, 10, 2], [3, 10, 2], [1, 0, 4]]);
  assert.equal((await api.bootstrap({}, as(1))).me.ahead, 10, 'keyingi o‘ringacha eng yaqin ball');
  assert.equal((await api.bootstrap({}, as(4))).me.ahead, null);
});

test('jamoa: tashriflar, aniqlik va qiyin savollar', async () => {
  await team(4);
  for (const id of [1, 2, 3]) await api.answer({ question: 'md1-1', choice: id === 1 ? right('md1-1') : wrong('md1-1') }, as(id));
  const t = await api.team({}, as(2));
  assert.equal(t.days.length, 14);
  assert.equal(t.days.at(-1).day, time.dayOf(time.now()));
  assert.equal(t.days.at(-1).n, 4);
  assert.deepEqual(t.hard, [{ question: 'md1-1', answers: 3, good: 33 }]);
  const one = t.members.find((m) => m.id === 1), four = t.members.find((m) => m.id === 4);
  assert.deepEqual([one.accuracy, one.visits, one.streak, one.lessons], [100, 1, 1, []]);
  assert.equal(four.accuracy, null);
});

test('ketma-ket kunlar: davom etadi, uzilsa boshidan boshlanadi', async () => {
  await team(2);
  const day = (n) => time.dayOf(time.now() - n * 86400);
  await db.run(sql`UPDATE members SET last_day = ${day(1)}, streak = 4 WHERE id = ${1}`);
  assert.equal((await api.bootstrap({}, as(1))).me.streak, 5);
  assert.equal((await api.bootstrap({}, as(1))).me.streak, 5, 'bir kunda bir marta sanaladi');
  await db.run(sql`UPDATE members SET last_day = ${day(3)}, streak = 9 WHERE id = ${2}`);
  assert.equal((await api.team({}, as(1))).members.find((m) => m.id === 2).streak, 0, 'uzilgan ketma-ketlik ko‘rsatilmaydi');
  assert.equal((await api.bootstrap({}, as(2))).me.streak, 1);
});

test('rahbar: havolani yangilash va a’zoni chiqarish', async () => {
  const old = await team(3);
  await api.answer({ question: 'hw1-1', choice: right('hw1-1') }, as(2));
  await assert.rejects(api.admin({ action: 'renewInvite' }, as(2)), refused('NOT_ADMIN'));
  await assert.rejects(api.admin({ action: 'remove', id: 1 }, as(1)), refused('BAD_MEMBER'));
  await assert.rejects(api.admin({ action: 'nimadir' }, as(1)), refused('BAD_ACTION'));
  const { invite } = await api.admin({ action: 'renewInvite' }, as(1));
  assert.notEqual(code(invite), old);
  await assert.rejects(api.bootstrap({}, as(8, old)), refused('NEED_INVITE'));
  const after = await api.admin({ action: 'remove', id: 2 }, as(1));
  assert.notEqual(after.invite, invite);
  await assert.rejects(api.bootstrap({}, as(2, code(invite))), refused('NEED_INVITE'));
  const { rows } = await api.rating({ period: 'all' }, as(1));
  assert.deepEqual(rows.map((r) => r.id).sort(), [1, 3]);
  for (const t of ['points', 'answers', 'visits', 'finished']) assert.equal((await db.get({ text: `SELECT COUNT(*) AS n FROM ${t} WHERE user_id = ?`, values: [2] })).n, 0, t);
});

test('bot: taklif bilan qo‘shadi, taklifsiz rad etadi', async () => {
  const c = await team(1);
  const from = (id, text, type = 'private') => ({ chat: { id, type }, from: { id, first_name: `Azo${id}` }, text });
  await message(from(5, '/start'));
  assert.match(sent.at(-1).params.text, /taklif havolasini/);
  await message(from(5, `/start ${c}`));
  assert.equal(sent.at(-1).params.reply_markup.inline_keyboard[0][0].web_app.url.startsWith('https://app'), true);
  assert.equal((await api.bootstrap({}, as(5))).me.role, 'member', 'botda qo‘shilgan odam ilovaga havolasiz kiradi');
  const n = sent.length;
  await message(from(-100, 'salom', 'group'));
  assert.equal(sent.length, n, 'guruhda javob bermaydi');
});

test('hafta dushanba 00:00 da, kun Toshkent vaqti bilan boshlanadi', () => {
  const at = (iso) => Date.parse(iso) / 1000;
  assert.equal(time.weekStart(at('2026-12-27T12:00:00Z')), at('2026-12-20T19:00:00Z'));
  assert.equal(time.weekStart(at('2026-12-27T19:00:00Z')), at('2026-12-27T19:00:00Z'));
  assert.equal(time.dayOf(at('2026-12-27T19:30:00Z')), '2026-12-28');
});

test('barcha darslarda javob kaliti bor', () => {
  for (const [lesson, n] of Object.entries(SIZES)) for (let i = 1; i <= n; i++) assert.equal(KEYS[`${lesson}-${i}`].lesson, lesson);
});
