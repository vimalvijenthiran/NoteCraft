import React from 'react';

interface StatusBarProps {
  words: number;
  chars: number;
}

export const StatusBar: React.FC<StatusBarProps> = ({ words, chars }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '6px 14px',
      background: 'var(--aged)',
      borderTop: '1px solid var(--border)',
      fontSize: 11,
      color: 'var(--muted)',
      fontFamily: "'Syne', sans-serif",
    }}
  >
    <span>Ready</span>
    <span>
      <strong style={{ color: 'var(--ink)' }}>{words}</strong> words ·{' '}
      <strong style={{ color: 'var(--ink)' }}>{chars}</strong> chars
    </span>
  </div>
);
