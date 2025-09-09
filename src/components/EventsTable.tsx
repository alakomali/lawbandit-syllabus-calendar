'use client';
import React from 'react';

export type EventItem = { title: string; start: Date; end?: Date; allDay?: boolean };

function googleCalendarUrl(e: EventItem): string {
  const fmt = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const start = fmt(e.start);
  const end = fmt(e.end ?? new Date(e.start.getTime() + (e.allDay ? 24*60*60*1000 : 60*60*1000)));
  const params = new URLSearchParams({ action: 'TEMPLATE', text: e.title || 'Class Task', dates: `${start}/${end}` });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function EventsTable({ events }: { events: EventItem[] }) {
  if (!events?.length) return null;
  return (
    <div className="events">
      <h2>Parsed Events ({events.length})</h2>
      <ul>
        {events.map((e, i) => (
          <li key={i} style={{ margin: '8px 0' }}>
            <strong>
              {e.start.toLocaleDateString()}{" "}
              {e.allDay ? "" : e.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </strong>
            {e.end && !e.allDay ? ` – ${e.end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}
            <span style={{ marginLeft: 8 }}>{e.title}</span>
            <a href={googleCalendarUrl(e)} target="_blank" rel="noreferrer" style={{ marginLeft: 12 }}>Add to Google Calendar</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
