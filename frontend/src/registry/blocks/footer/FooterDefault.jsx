import React from 'react';

export default function FooterDefault({
  copyright = '© 2026 {{business.name}}',
  backgroundColor = '#0f172a',
  textColor = '#cbd5e1',
}) {
  return (
    <footer
      className="w-full px-6 py-8 text-center text-sm"
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto max-w-7xl">{copyright}</div>
    </footer>
  );
}
