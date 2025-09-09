'use client';

import React, { useState } from 'react';
import { pdfToText } from '../lib/pdf';                  // 👈 relative path
import { extractEventsFromText } from '../lib/extractEvents';
import EventsTable, { EventItem } from '../components/EventsTable';
import { downloadICS } from '../lib/icsExport';

export default function Page() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [rawPreview, setRawPreview] = useState<string>('');
  const [busy, setBusy] = useState(false);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setBusy(true);

    const allText: string[] = [];

    for (const f of Array.from(files)) {
      const text = await pdfToText(f);   // 👈 uses your pdf.ts
      allText.push(text);
    }

    const combined = allText.join('\n\n---\n\n');
    setRawPreview(combined.slice(0, 2000));

    const evts = extractEventsFromText(combined);
    setEvents(evts);

    setBusy(false);
  }

  return (
    <main style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
      <h1>Syllabus → Calendar</h1>

      <input
        type="file"
        accept="application/pdf"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
      />

      {busy && <p>Extracting text from PDF…</p>}

      {rawPreview && (
        <section>
          <h2>Preview (raw text)</h2>
          <pre>{rawPreview}</pre>
        </section>
      )}

      {events.length > 0 && (
        <>
          <h2>Extracted Events</h2>
          <EventsTable events={events} />

          <button
            onClick={() =>
              downloadICS(events, 'syllabus-events.ics')
            }
          >
            Download .ICS
          </button>
        </>
      )}
    </main>
  );
}
