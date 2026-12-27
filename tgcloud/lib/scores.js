import { db } from 'sdk';
import { sql } from 'sdk/db';

/** Reyting: ball ko'pi yuqorida, teng bo'lsa shu ballga birinchi yetgani yuqorida. */
export async function ranking(from = 0) {
  const rows = await db.all(sql`
    SELECT m.id, m.name, m.photo,
      COALESCE(SUM(p.amount), 0) AS points,
      MAX(p.at) AS last_at,
      (SELECT COUNT(*) FROM finished f WHERE f.user_id = m.id AND f.at >= ${from}) AS lessons
    FROM members m
    LEFT JOIN points p ON p.user_id = m.id AND p.at >= ${from}
    GROUP BY m.id
    ORDER BY points DESC, last_at ASC, m.name ASC`);
  let rank = 0;
  return rows.map((r, i) => {
    if (i === 0 || r.points !== rows[i - 1].points) rank = i + 1;
    return { id: r.id, name: r.name, photo: r.photo, points: r.points, lessons: r.lessons, rank };
  });
}
