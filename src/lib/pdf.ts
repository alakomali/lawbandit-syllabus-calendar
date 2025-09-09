'use client';

// Dynamically load the browser UMD bundle that exists in your install: build/pdf.js
export async function pdfToText(file: File): Promise<string> {
  const pdfjs: any = await import('pdfjs-dist/build/pdf.js');

  // Use a CDN worker so we don't bundle it
  pdfjs.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  let fullText = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = (content.items as any[])
      .map((it: any) => ('str' in it ? it.str : ''))
      .filter(Boolean);
    fullText += strings.join(' ') + '\n';
  }

  return fullText.replace(/\s+/g, ' ').trim();
}
