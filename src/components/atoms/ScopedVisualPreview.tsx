import React, { useEffect, useRef } from 'react';

interface ScopedVisualPreviewProps {
  html: string;
  css: string;
}

export const ScopedVisualPreview: React.FC<ScopedVisualPreviewProps> = ({
  html,
  css,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        *, *::before, *::after { box-sizing: border-box; }
        :host {
          display: block;
          font-family: "DM Sans", ui-sans-serif, system-ui, sans-serif;
          line-height: 1.5;
        }
        ${css}
      </style>
      ${html}
    `;
  }, [html, css]);

  return <div ref={hostRef} className="w-full" />;
};
