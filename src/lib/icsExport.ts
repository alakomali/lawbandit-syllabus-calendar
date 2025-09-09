import { createEvents } from 'ics';

export type EventLike = { title: string; start: Date; end?: Date; allDay?: boolean };

export function downloadICS(events: EventLike[], filename='syllabus.ics') {
  const icsEvents = events.map((e) => {
    const start = [e.start.getFullYear(), e.start.getMonth() + 1, e.start.getDate(), e.start.getHours(), e.start.getMinutes()];
    const endDate = e.end ?? new Date(e.start.getTime() + (e.allDay ? 24*60*60*1000 : 60*60*1000));
    const end = [endDate.getFullYear(), endDate.getMonth() + 1, endDate.getDate(), endDate.getHours(), endDate.getMinutes()];
    return { title: e.title || 'Class Task', start, end, status: 'CONFIRMED' as const, calName: 'Syllabus Calendar' };
  });
  const { error, value } = createEvents(icsEvents as any);
  if (error || !value) return;
  const blob = new Blob([value], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
