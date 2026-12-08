// The competitions table (data in src/data/competitions-2027.json). Moved here from CompetitionFinder.astro on
// 8 Dec 2026 so that the Deadlines page can read the same rows: a date is stored once, in the table, and shown
// in the table, on the post's Key dates box, on the Deadlines page and on the home strip (PRD Competitions, F1 and
// the add-on's "one stored date" rule).
import { z } from 'astro/zod';
import raw from '../data/competitions-2027.json';
import type { KeyDate } from './content';

export const areaLabel: Record<string, string> = {
  science: 'Science',
  maths: 'Maths',
  coding: 'Coding, tech and robotics',
  environment: 'Environment and climate',
  business: 'Business and entrepreneurship',
  essay: 'Essays, debate and policy',
  arts: 'Art, writing and film',
  research: 'Research projects',
};
export const entryLabel: Record<string, string> = {
  solo: 'On your own',
  team: 'As a team',
  'solo-or-team': 'On your own or in a team',
  school: 'Through your school',
  qualifier: 'Through a national round',
};
export const statusLabel: Record<string, string> = {
  open: 'Open now',
  upcoming: 'Opens later this cycle',
  closed: 'Closed for 2026-27',
  tba: '2027 dates not out yet',
};

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const schema = z.array(
  z.object({
    id: z.string(),
    title: z.string().min(3),
    org: z.string().min(2),
    type: z.enum(['competition', 'programme']),
    areas: z.array(z.enum(Object.keys(areaLabel) as [string, ...string[]])).min(1),
    entry: z.enum(['solo', 'team', 'solo-or-team', 'school', 'qualifier']),
    who: z.string().min(5).max(160),
    gmin: z.number().int().min(1).max(12),
    gmax: z.number().int().min(1).max(12),
    format: z.enum(['online', 'in-person', 'hybrid']),
    where: z.string().min(3).max(100),
    cost: z.enum(['free', 'paid']),
    cost_note: z.string().min(3).max(110),
    status: z.enum(['open', 'upcoming', 'closed', 'tba']),
    deadline: dateString.optional(),
    deadline_label: z.string().max(110).optional(),
    // Other hard dates in this cycle (a second deadline, a contest day). Each one goes on the Deadlines page too.
    key_dates: z.array(z.object({ date: dateString, label: z.string().min(5).max(110), note: z.string().max(170).optional() })).default([]),
    dates: z.array(z.string().min(3)).default([]),
    next_round: z.string().optional(),
    summary: z.string().min(30).max(200),
    prize: z.string().max(110).optional(),
    url: z.string().url(),
    post: z.string().optional(),
    // True when another post already lists this row's dates (RSI-India sits on the Summer Schools in India post).
    dates_elsewhere: z.boolean().default(false),
    // For "Through a national round" rows: the Indian round or partner a student enters through (add-on, section 4).
    india_route: z.object({ name: z.string().min(3).max(90), url: z.string().url() }).optional(),
    note: z.string().max(170).optional(),
    // The day every fact in the row was read on the organiser's own page (PRD Competitions, F6).
    checked: dateString,
    sources: z
      .array(z.object({ label: z.string().min(3), url: z.string().url(), publisher: z.string().min(2), year: z.string() }))
      .min(1),
  }),
);
export type CompetitionRow = z.infer<typeof schema>[number];

export const competitionRows: CompetitionRow[] = schema.parse(raw);

for (const r of competitionRows) {
  if (r.entry === 'qualifier' && !r.india_route) {
    throw new Error(`[competitions] ${r.id}: a "Through a national round" row must name its india_route`);
  }
}

/** Turn the first part of a deadline label into the "what": "Applications close (11:59 pm ET …)" -> "applications close". */
function what(label: string | undefined): string {
  return (label ?? 'deadline').split(' (')[0].trim().replace(/[.:]$/, '');
}

/**
 * Every hard date in the table, for the Deadlines page and the post's Key dates box. Rows with their own post
 * (Yale Young Global Scholars) or whose dates another post lists are left out, so each date appears once.
 */
export function competitionKeyDates(): KeyDate[] {
  const out: KeyDate[] = [];
  for (const r of competitionRows) {
    if (r.post || r.dates_elsewhere) continue;
    if (r.deadline && (r.status === 'open' || r.status === 'upcoming')) {
      out.push({ date: r.deadline, label: `${r.title}: ${what(r.deadline_label)}`, note: r.deadline_label, url: r.url });
    }
    for (const k of r.key_dates) out.push({ date: k.date, label: `${r.title}: ${k.label}`, note: k.note, url: r.url });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}
