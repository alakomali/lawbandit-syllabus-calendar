import * as chrono from 'chrono-node';

export type RawEvent = { title: string; start: Date; end?: Date; allDay?: boolean };

function inferYear(text: string): number | null {
  const m = text.match(/\b(20\d{2})\b/);
  return m ? Number(m[1]) : null;
}
function normalizeTitle(line: string) {
  return line.replace(/•/g, '').replace(/\s+/g, ' ').trim();
}
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const monthRegex = new RegExp(`\\b(?:${MONTHS.join('|')})\\b`, 'i');
const dateLike = (s: string) =>
  monthRegex.test(s) ||
  /\b(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/i.test(s) ||
  /\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\b/.test(s);

export function extractEventsFromText(text: string): RawEvent[] {
  const year = inferYear(text) ?? new Date().getFullYear();
  const lines = text.split(/\n|\.|;|—|–/).map(l => l.trim()).filter(Boolean);
  const events: RawEvent[] = [];

  for (const line of lines) {
    if (!dateLike(line)) continue;
    const ref = new Date(year, 0, 1);
    const results = chrono.parse(line, ref, { forwardDate: true });
    if (results.length === 0) continue;
    const r = results[0];
    const start = r.start?.date();
    const end = r.end?.date();
    if (!start) continue;
    let title = line.replace(r.text, '').trim();
    if (!title || title.length < 4) title = line.trim();
    title = normalizeTitle(title)
      .replace(/^Week\s*\d+\s*/i, '')
      .replace(/^Assignments?\s*:?/i, '')
      .replace(/\bRead\b:?/i, 'Read:')
      .replace(/\bWriting Assignment Due\b:?/i, 'Writing Assignment Due:')
      .replace(/\bNO CLASS\b/i, 'No Class');
    const allDay = /no class/i.test(line) || !/\d{1,2}:\d{2}\s*(?:am|pm|a\.m\.|p\.m\.)/i.test(line);
    events.push({ title, start, end, allDay });
  }

  const key = (e: RawEvent) => `${e.title}|${e.start.toISOString()}|${e.end?.toISOString() ?? ''}`;
  const unique = Array.from(new Map(events.map(e => [key(e), e])).values());
  unique.sort((a, b) => a.start.getTime() - b.start.getTime());
  return unique;
}
