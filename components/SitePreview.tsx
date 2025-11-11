'use client';

interface SitePreviewProps {
  html: string;
  css: string;
}

export default function SitePreview({ html, css }: SitePreviewProps) {
  const fullHtml = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${css}</style>
    </head>
    <body>
      ${html}
    </body>
    </html>
  `;

  return (
    <div className="w-full h-full bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-1 text-center text-sm text-gray-300">
          Preview do seu site
        </div>
      </div>
      <iframe
        srcDoc={fullHtml}
        className="w-full h-[calc(100%-48px)] border-0"
        title="Site Preview"
        sandbox="allow-scripts"
      />
    </div>
  );
}
