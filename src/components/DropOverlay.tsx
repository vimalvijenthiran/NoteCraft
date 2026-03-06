import React from 'react';
import { IconDropZone } from './Icons';

interface DropOverlayProps {
  visible: boolean;
}

export const DropOverlay: React.FC<DropOverlayProps> = ({ visible }) => (
  <div
    style={{
      display: visible ? 'flex' : 'none',
      position: 'absolute',
      inset: 0,
      background: 'rgba(245,240,232,0.92)',
      border: '2px dashed var(--accent)',
      borderRadius: 4,
      zIndex: 10,
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      pointerEvents: 'none',
    }}
  >
    <IconDropZone />
    <p
      style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 600,
        color: 'var(--accent)',
        fontSize: 15,
      }}
    >
      Drop image here
    </p>
  </div>
);
