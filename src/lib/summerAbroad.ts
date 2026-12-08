// Summer Programmes Abroad 2027 (data in src/data/summer-abroad-2027.json). Rows of two kinds: full rows for
// programmes described only here, and reference rows ({ ref }) that point at a programme already in the
// competitions table, so its facts and dates are stored once (add-on PRD, G2).
import { z } from 'astro/zod';
import raw from '../data/summer-abroad-2027.json';
import { competitionRows, type CompetitionRow } from './competitions';
import type { KeyDate } from './content';

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const fullRow = z.object({
  id: z.string(),
  name: z.string().min(3), // programme name
  host: z.string().min(2), // university or organiser
  country: z.string().min(2).max(40),
  who: z.string().min(5).max(170),
  gmin: z.number().int().min(1).max(12),
  gmax: z.number().int().min(1).max(12),
  dates: z.array(z.string().min(3)).min(1), // programme dates and place, one line each
  cost: z.string().min(5).max(200), // fee as published, with the year
  aid: z.string().min(5).max(200), // financial aid, and whether students from India can get it
  deadline: dateString.optional(), // IST date
  deadline_label: z.string().max(140).optional(),
  key_dates: z.array(z.object({ date: dateString, label: z.string().min(5).max(110), note: z.string().max(170).optional() })).default([]),
  status: z.enum(['open', 'upcoming', 'closed', 'tba']),
  next_round: z.string().max(170).optional(),
  how: z.string().min(5).max(200), // how to apply
  summary: z.string().min(30).max(220),
  url: z.string().url(),
  post: z.string().optional(),
  note: z.string().max(200).optional(),
  checked: dateString,
  sources: z.array(z.object({ label: z.string().min(3), url: z.string().url(), publisher: z.string().min(2), year: z.string() })).min(1),
});
const refRow = z.object({ ref: z.string() });
const schema = z.array(z.union([fullRow, refRow]));

export type SummerAbroadRow = z.infer<typeof fullRow>;
export type SummerAbroadEntry = { kind: 'own'; row: SummerAbroadRow } | { kind: 'ref'; row: CompetitionRow };

const parsed = schema.parse(raw);
export const summerAbroadEntries: SummerAbroadEntry[] = parsed.map((r) => {
  if ('ref' in r) {
    const row = competitionRows.find((c) => c.id === r.ref);
    if (!row) throw new Error(`[summer-abroad] unknown competitions row "${r.ref}"`);
    return { kind: 'ref', row };
  }
  return { kind: 'own', row: r };
});

/** Dates from the programmes described only here. Reference rows keep their dates in the competitions table. */
export function summerAbroadKeyDates(): KeyDate[] {
  const out: KeyDate[] = [];
  for (const e of summerAbroadEntries) {
    if (e.kind !== 'own' || e.row.post) continue;
    const r = e.row;
    if (r.deadline && (r.status === 'open' || r.status === 'upcoming')) {
      const head = (r.deadline_label ?? 'Applications close').split(' (')[0].trim().replace(/[.:]$/, '');
      out.push({ date: r.deadline, label: `${r.name}: ${head}`, note: r.deadline_label, url: r.url });
    }
    for (const k of r.key_dates) out.push({ date: k.date, label: `${r.name}: ${k.label}`, note: k.note, url: r.url });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}
