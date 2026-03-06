import React from 'react';

interface ToastProps {
  message: string;
  visible: boolean;
}

export const Toast: React.FC<ToastProps> = ({ message, visible }) => (
  <div
    style={{
      position: 'fixed',
      bottom: 32,
      left: '50%',
      transform: `translateX(-50%) translateY(${visible ? 0 : 20}px)`,
      background: 'var(--ink)',
      color: 'var(--paper)',
      fontFamily: "'Syne', sans-serif",
      fontSize: 12,
      fontWeight: 500,
      padding: '8px 18px',
      borderRadius: 100,
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.25s, transform 0.25s',
      pointerEvents: 'none',
      zIndex: 999,
      whiteSpace: 'nowrap',
    }}
  >
    {message}
  </div>
);
