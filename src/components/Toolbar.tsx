import React, { useRef } from 'react';
import { Editor } from '@tiptap/react';
import { ToolbarButton } from './ToolbarButton';
import {
  IconCode, IconHighlight,
  IconAlignLeft, IconAlignCenter, IconAlignRight,
  IconBulletList, IconOrderedList, IconBlockquote, IconCodeBlock, IconHR,
  IconUndo, IconRedo,
  IconImage, IconClipboard, IconLink,
} from './Icons';
import { ToolbarState, HeadingLevel } from '../types/editor';

interface ToolbarProps {
  editor: Editor;
  toolbarState: ToolbarState;
  onInsertFromFile: (file: File) => void;
  onInsertFromClipboard: () => void;
  onInsertFromUrl: () => void;
}

const groupStyle: React.CSSProperties = {
  display: 'flex',
  gap: 2,
  paddingRight: 8,
  marginRight: 6,
  borderRight: '1px solid var(--border)',
  alignItems: 'center',
};

const lastGroupStyle: React.CSSProperties = {
  display: 'flex',
  gap: 2,
  alignItems: 'center',
};

export const Toolbar: React.FC<ToolbarProps> = ({
  editor,
  toolbarState,
  onInsertFromFile,
  onInsertFromClipboard,
  onInsertFromUrl,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onInsertFromFile(file);
      e.target.value = '';
    }
  };

  const handleHeadingChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = parseInt(e.target.value);
    if (val === 0) editor.chain().focus().setParagraph().run();
    else editor.chain().focus().setHeading({ level: val as HeadingLevel }).run();
  };

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 2,
        padding: '8px 10px',
        background: 'var(--aged)',
        borderBottom: '1px solid var(--border)',
        alignItems: 'center',
      }}
    >
      {/* Headings */}
      <div style={groupStyle}>
        <select
          value={toolbarState.headingLevel}
          onChange={handleHeadingChange}
          style={{
            height: 30,
            border: '1px solid var(--border)',
            background: 'transparent',
            borderRadius: 'var(--radius)',
            padding: '0 6px',
            fontSize: 12,
            fontFamily: "'Syne', sans-serif",
            color: 'var(--ink)',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          <option value={0}>Paragraph</option>
          <option value={1}>Heading 1</option>
          <option value={2}>Heading 2</option>
          <option value={3}>Heading 3</option>
        </select>
      </div>

      {/* Marks */}
      <div style={groupStyle}>
        <ToolbarButton onClick={() => editor.chain().focus().toggleBold().run()} active={toolbarState.bold} title="Bold (Ctrl+B)">
          <b>B</b>
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleItalic().run()} active={toolbarState.italic} title="Italic (Ctrl+I)">
          <i>I</i>
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleUnderline().run()} active={toolbarState.underline} title="Underline (Ctrl+U)">
          <u>U</u>
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleStrike().run()} active={toolbarState.strike} title="Strikethrough">
          <s>S</s>
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleCode().run()} active={toolbarState.code} title="Inline code">
          <IconCode />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleHighlight().run()} active={toolbarState.highlight} title="Highlight">
          <IconHighlight />
        </ToolbarButton>
      </div>

      {/* Align */}
      <div style={groupStyle}>
        <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('left').run()} active={toolbarState.alignLeft} title="Align left">
          <IconAlignLeft />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('center').run()} active={toolbarState.alignCenter} title="Align center">
          <IconAlignCenter />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('right').run()} active={toolbarState.alignRight} title="Align right">
          <IconAlignRight />
        </ToolbarButton>
      </div>

      {/* Lists & blocks */}
      <div style={groupStyle}>
        <ToolbarButton onClick={() => editor.chain().focus().toggleBulletList().run()} active={toolbarState.bulletList} title="Bullet list">
          <IconBulletList />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleOrderedList().run()} active={toolbarState.orderedList} title="Ordered list">
          <IconOrderedList />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleBlockquote().run()} active={toolbarState.blockquote} title="Blockquote">
          <IconBlockquote />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={toolbarState.codeBlock} title="Code block">
          <IconCodeBlock />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Horizontal rule">
          <IconHR />
        </ToolbarButton>
      </div>

      {/* History */}
      <div style={groupStyle}>
        <ToolbarButton onClick={() => editor.chain().focus().undo().run()} disabled={!toolbarState.canUndo} title="Undo (Ctrl+Z)">
          <IconUndo />
        </ToolbarButton>
        <ToolbarButton onClick={() => editor.chain().focus().redo().run()} disabled={!toolbarState.canRedo} title="Redo (Ctrl+Y)">
          <IconRedo />
        </ToolbarButton>
      </div>

      {/* Images / Screenshots */}
      <div style={lastGroupStyle}>
        <ToolbarButton onClick={() => fileInputRef.current?.click()} wide title="Upload image or screenshot">
          <IconImage /> Upload Image
        </ToolbarButton>
        <ToolbarButton onClick={onInsertFromClipboard} wide title="Paste screenshot from clipboard">
          <IconClipboard /> Paste Screenshot
        </ToolbarButton>
        <ToolbarButton onClick={onInsertFromUrl} wide title="Insert image from URL">
          <IconLink /> URL
        </ToolbarButton>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
    </div>
  );
};
