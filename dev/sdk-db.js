// Telegram'dagi "sdk/db" ning kichik nusxasi: test va mahalliy server uchun, node:sqlite ustida.
class Column {
  constructor(type, name) { Object.assign(this, { type, name, rules: [] }); }
  primaryKey({ autoIncrement } = {}) { this.rules.push(`PRIMARY KEY${autoIncrement ? ' AUTOINCREMENT' : ''}`); return this; }
  notNull() { this.rules.push('NOT NULL'); return this; }
  default(v) { this.rules.push(`DEFAULT ${typeof v === 'number' ? v : `'${v}'`}`); return this; }
}
export const integer = (name) => new Column('INTEGER', name);
export const text = (name) => new Column('TEXT', name);
export const primaryKey = ({ columns }) => ({ inline: `PRIMARY KEY (${columns.map((c) => c.name).join(', ')})` });
export const index = (name) => ({ on: (...columns) => ({ after: (table) => `CREATE INDEX ${name} ON ${table} (${columns.map((c) => c.name).join(', ')})` }) });

export function table(name, columns, extra = () => ({})) {
  const more = Object.values(extra(columns));
  const body = [...Object.values(columns).map((c) => [c.name, c.type, ...c.rules].join(' ')), ...more.map((m) => m.inline).filter(Boolean)];
  return { ddl: [`CREATE TABLE ${name} (${body.join(', ')})`, ...more.map((m) => m.after?.(name)).filter(Boolean)] };
}

export const sql = (parts, ...values) => ({ text: parts.join('?'), values });
