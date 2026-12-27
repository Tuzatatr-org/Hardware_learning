const OFFSET = 5 * 3600; // Toshkent, UTC+5
const DAY = 86400;

export const now = () => Math.floor(Date.now() / 1000);

export const dayOf = (sec) => new Date((sec + OFFSET) * 1000).toISOString().slice(0, 10);

// Dushanba 00:00, Toshkent vaqti. 1970-01-01 payshanba bo'lgani uchun +3.
export function weekStart(sec) {
  const day = Math.floor((sec + OFFSET) / DAY);
  return (day - ((day + 3) % 7)) * DAY - OFFSET;
}

// Oxirgi n kun, eskisidan yangisiga
export const lastDays = (sec, n) =>
  Array.from({ length: n }, (_, i) => dayOf(sec - (n - 1 - i) * DAY));
