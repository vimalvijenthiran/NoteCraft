import React from 'react';

interface ToolbarButtonProps {
  id?: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title?: string;
  wide?: boolean;
  children: React.ReactNode;
}

export const ToolbarButton: React.FC<ToolbarButtonProps> = ({
  id,
  onClick,
  active = false,
  disabled = false,
  title,
  wide = false,
  children,
}) => (
  <button
    id={id}
    onClick={onClick}
    disabled={disabled}
    title={title}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: wide ? 5 : 0,
      width: wide ? 'auto' : 30,
      padding: wide ? '0 10px' : 0,
      height: 30,
      border: 'none',
      background: active ? 'var(--accent)' : 'transparent',
      borderRadius: 'var(--radius)',
      cursor: disabled ? 'default' : 'pointer',
      color: active ? '#fff' : 'var(--ink)',
      fontSize: 13,
      fontFamily: "'Syne', sans-serif",
      fontWeight: 600,
      whiteSpace: 'nowrap',
      opacity: disabled ? 0.35 : 1,
      transition: 'background 0.12s, color 0.12s',
    }}
    onMouseEnter={(e) => {
      if (!disabled && !active) {
        (e.currentTarget as HTMLButtonElement).style.background = 'var(--border)';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent)';
      }
    }}
    onMouseLeave={(e) => {
      if (!active) {
        (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--ink)';
      }
    }}
  >
    {children}
  </button>
);
