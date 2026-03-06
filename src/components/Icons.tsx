import React from 'react';

const iconStyle: React.CSSProperties = {
  width: 15,
  height: 15,
  stroke: 'currentColor',
  fill: 'none',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const IconCode: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

export const IconHighlight: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>
);

export const IconAlignLeft: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="15" y2="12" />
    <line x1="3" y1="18" x2="18" y2="18" />
  </svg>
);

export const IconAlignCenter: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="6" y1="12" x2="18" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

export const IconAlignRight: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="9" y1="12" x2="21" y2="12" />
    <line x1="6" y1="18" x2="21" y2="18" />
  </svg>
);

export const IconBulletList: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <line x1="9" y1="6" x2="20" y2="6" />
    <line x1="9" y1="12" x2="20" y2="12" />
    <line x1="9" y1="18" x2="20" y2="18" />
    <circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" />
    <circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconOrderedList: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <line x1="10" y1="6" x2="21" y2="6" />
    <line x1="10" y1="12" x2="21" y2="12" />
    <line x1="10" y1="18" x2="21" y2="18" />
    <text x="2" y="9" fontSize="7" fill="currentColor" stroke="none" fontFamily="sans-serif">1.</text>
    <text x="2" y="15" fontSize="7" fill="currentColor" stroke="none" fontFamily="sans-serif">2.</text>
    <text x="2" y="21" fontSize="7" fill="currentColor" stroke="none" fontFamily="sans-serif">3.</text>
  </svg>
);

export const IconBlockquote: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
  </svg>
);

export const IconCodeBlock: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <rect x="2" y="3" width="20" height="18" rx="2" />
    <line x1="8" y1="10" x2="12" y2="14" />
    <line x1="12" y1="14" x2="8" y2="18" />
    <line x1="14" y1="18" x2="18" y2="18" />
  </svg>
);

export const IconHR: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <line x1="3" y1="12" x2="21" y2="12" />
  </svg>
);

export const IconUndo: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <path d="M9 14H4V9" />
    <path d="M4 14a9 9 0 1 1 1.5 5.5" />
  </svg>
);

export const IconRedo: React.FC = () => (
  <svg style={iconStyle} viewBox="0 0 24 24">
    <path d="M15 14h5V9" />
    <path d="M20 14a9 9 0 1 0-1.5 5.5" />
  </svg>
);

export const IconImage: React.FC = () => (
  <svg style={{ ...iconStyle, width: 13, height: 13 }} viewBox="0 0 24 24">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

export const IconClipboard: React.FC = () => (
  <svg style={{ ...iconStyle, width: 13, height: 13 }} viewBox="0 0 24 24">
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
  </svg>
);

export const IconLink: React.FC = () => (
  <svg style={{ ...iconStyle, width: 13, height: 13 }} viewBox="0 0 24 24">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

export const IconDropZone: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    style={{ width: 40, height: 40, stroke: 'var(--accent)', fill: 'none', strokeWidth: 1.5 }}
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);
