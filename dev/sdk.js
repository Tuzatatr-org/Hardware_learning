// Telegram'dagi "sdk" ning kichik nusxasi: test va mahalliy server uchun.
import { DatabaseSync } from 'node:sqlite';

let base;
export async function resetDatabase() {
  base = new DatabaseSync(':memory:');
  const schema = await import('../tgcloud/schema.js');
  for (const t of Object.values(schema)) for (const q of t.ddl) base.exec(q);
}

const plain = (row) => (row ? { ...row } : row);
export const db = {
  get: async ({ text, values }) => plain(base.prepare(text).get(...values)),
  all: async ({ text, values }) => base.prepare(text).all(...values).map(plain),
  run: async ({ text, values }) => {
    const q = base.prepare(text);
    if (/\bRETURNING\b/i.test(text)) return { rows: q.all(...values).map(plain) };
    const r = q.run(...values);
    return { rowsAffected: Number(r.changes), lastInsertRowid: Number(r.lastInsertRowid), rows: [] };
  },
};

export const sent = []; // botning Telegram'ga yuborgan so'rovlari
export const api = new Proxy({}, {
  get: (_, method) => async (params) => {
    sent.push({ method, params });
    return method === 'getMe' ? { id: 1, is_bot: true, username: 'sinov_bot' } : true;
  },
});

export class EndpointError extends Error {
  constructor(message, parameters) { super(message); this.parameters = parameters; }
}
