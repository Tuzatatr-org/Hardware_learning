import { table, integer, text, primaryKey, index } from 'sdk/db';

// Barcha vaqtlar unix soniyada. Kun va hafta Toshkent vaqti bilan hisoblanadi (lib/time.js).

export const members = table('members', {
  id: integer('id').primaryKey(), // Telegram foydalanuvchi raqami
  name: text('name').notNull(),
  username: text('username'),
  photo: text('photo'),
  role: text('role').notNull().default('member'), // 'admin' yoki 'member'
  joinedAt: integer('joined_at').notNull(),
  seenAt: integer('seen_at').notNull(),
  streak: integer('streak').notNull().default(0),
  lastDay: text('last_day'),
});

// Kim qaysi kuni kirgan
export const visits = table('visits', {
  userId: integer('user_id').notNull(),
  day: text('day').notNull(),
}, (t) => ({
  pk: primaryKey({ columns: [t.userId, t.day] }),
  day: index('idx_visits_day').on(t.day),
}));

// Har bir savolga har bir a'zodan bitta qator
export const answers = table('answers', {
  userId: integer('user_id').notNull(),
  question: text('question').notNull(),
  lesson: text('lesson').notNull(),
  tries: integer('tries').notNull(),
  firstOk: integer('first_ok').notNull(), // birinchi urinishda to'g'ri bo'lsa 1
  ok: integer('ok').notNull(),
  at: integer('at').notNull(),
}, (t) => ({
  pk: primaryKey({ columns: [t.userId, t.question] }),
}));

export const finished = table('finished', {
  userId: integer('user_id').notNull(),
  lesson: text('lesson').notNull(),
  at: integer('at').notNull(),
}, (t) => ({
  pk: primaryKey({ columns: [t.userId, t.lesson] }),
}));

// Ballar daftari: reyting shu yozuvlar yig'indisi
export const points = table('points', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull(),
  lesson: text('lesson').notNull(),
  amount: integer('amount').notNull(),
  at: integer('at').notNull(),
}, (t) => ({
  user: index('idx_points_user').on(t.userId),
  at: index('idx_points_at').on(t.at),
}));

export const settings = table('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
