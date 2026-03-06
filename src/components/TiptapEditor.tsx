import React, { useState, useCallback } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Bold from '@tiptap/extension-bold';
import Italic from '@tiptap/extension-italic';
import Underline from '@tiptap/extension-underline';
import Strike from '@tiptap/extension-strike';
import Code from '@tiptap/extension-code';
import CodeBlock from '@tiptap/extension-code-block';
import Heading from '@tiptap/extension-heading';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import ListItem from '@tiptap/extension-list-item';
import Blockquote from '@tiptap/extension-blockquote';
import HorizontalRule from '@tiptap/extension-horizontal-rule';
import Image from '@tiptap/extension-image';
import History from '@tiptap/extension-history';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import TextStyle from '@tiptap/extension-text-style';
import Highlight from '@tiptap/extension-highlight';

import { Toolbar } from './Toolbar';
import { StatusBar } from './StatusBar';
import { DropOverlay } from './DropOverlay';
import { Toast } from './Toast';
import { useToast } from '../hooks/useToast';
import { useImageInsertion, fileToBase64 } from '../hooks/useImageInsertion';
import { useEditorCounts } from '../hooks/useEditorCounts';
import { ToolbarState } from '../types/editor';

const INITIAL_CONTENT = `
<h2>Welcome to Notecraft ✦</h2>
<p>A minimal editor with full screenshot support. Try:</p>
<ul>
  <li><strong>Ctrl+V</strong> — paste a screenshot directly from clipboard</li>
  <li><strong>Drag &amp; drop</strong> — drop an image file onto the editor</li>
  <li><strong>Upload Image</strong> — pick a file from disk</li>
  <li><strong>URL</strong> — embed any image URL</li>
</ul>
<p></p>
`;

export const TiptapEditor: React.FC = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);
  const { toast, showToast } = useToast();
  const { counts, updateCounts } = useEditorCounts();

  const getToolbarState = useCallback((ed: ReturnType<typeof useEditor>): ToolbarState => {
    if (!ed) {
      return {
        bold: false, italic: false, underline: false, strike: false,
        code: false, highlight: false, bulletList: false, orderedList: false,
        blockquote: false, codeBlock: false,
        alignLeft: false, alignCenter: false, alignRight: false,
        canUndo: false, canRedo: false, headingLevel: 0,
      };
    }
    return {
      bold: ed.isActive('bold'),
      italic: ed.isActive('italic'),
      underline: ed.isActive('underline'),
      strike: ed.isActive('strike'),
      code: ed.isActive('code'),
      highlight: ed.isActive('highlight'),
      bulletList: ed.isActive('bulletList'),
      orderedList: ed.isActive('orderedList'),
      blockquote: ed.isActive('blockquote'),
      codeBlock: ed.isActive('codeBlock'),
      alignLeft: ed.isActive({ textAlign: 'left' }),
      alignCenter: ed.isActive({ textAlign: 'center' }),
      alignRight: ed.isActive({ textAlign: 'right' }),
      canUndo: ed.can().undo(),
      canRedo: ed.can().redo(),
      headingLevel: ed.isActive('heading', { level: 1 })
        ? 1
        : ed.isActive('heading', { level: 2 })
        ? 2
        : ed.isActive('heading', { level: 3 })
        ? 3
        : 0,
    };
  }, []);

  const [toolbarState, setToolbarState] = useState<ToolbarState>(getToolbarState(null));

  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Text,
      Bold,
      Italic,
      Underline,
      Strike,
      Code,
      CodeBlock,
      Heading.configure({ levels: [1, 2, 3] }),
      BulletList,
      OrderedList,
      ListItem,
      Blockquote,
      HorizontalRule,
      Image.configure({ inline: false, allowBase64: true }),
      History,
      Placeholder.configure({
        placeholder:
          'Start writing… paste a screenshot with Ctrl+V, drag & drop, or use the toolbar above.',
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Link.configure({ openOnClick: false }),
      TextStyle,
      Highlight.configure({ multicolor: false }),
    ],
    content: INITIAL_CONTENT,
    onUpdate: ({ editor: ed }) => {
      updateCounts(ed);
      setToolbarState(getToolbarState(ed));
    },
    onSelectionUpdate: ({ editor: ed }) => {
      setToolbarState(getToolbarState(ed));
    },
    onTransaction: ({ editor: ed }) => {
      setToolbarState(getToolbarState(ed));
    },
  });

  const { insertImage, insertFromFile, insertFromClipboard, insertFromUrl } =
    useImageInsertion(editor, showToast);

  // Ctrl+V paste handler
  const handlePaste = useCallback(
    async (e: React.ClipboardEvent<HTMLDivElement>) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          e.preventDefault();
          const blob = item.getAsFile();
          if (blob) {
            const src = await fileToBase64(blob);
            insertImage(src);
          }
          return;
        }
      }
    },
    [insertImage]
  );

  // Drag & drop handlers
  const handleDragEnter = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const hasImage = Array.from(e.dataTransfer.items).some(
        (i) => i.kind === 'file' && i.type.startsWith('image/')
      );
      if (hasImage) {
        setDragCounter((c) => {
          const next = c + 1;
          if (next === 1) setIsDragOver(true);
          return next;
        });
      }
    },
    []
  );

  const handleDragLeave = useCallback(() => {
    setDragCounter((c) => {
      const next = c - 1;
      if (next <= 0) { setIsDragOver(false); return 0; }
      return next;
    });
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragCounter(0);
      setIsDragOver(false);
      const files = Array.from(e.dataTransfer.files).filter((f) =>
        f.type.startsWith('image/')
      );
      for (const file of files) {
        await insertFromFile(file);
      }
    },
    [insertFromFile]
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px 24px 80px',
        background: 'var(--paper)',
      }}
    >
      {/* Header */}
      <header
        style={{
          width: '100%',
          maxWidth: 820,
          display: 'flex',
          alignItems: 'baseline',
          gap: 16,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: -0.5,
            color: 'var(--ink)',
          }}
        >
          Note<span style={{ color: 'var(--accent)' }}>.</span>craft
        </div>
        <div
          style={{
            fontSize: 13,
            color: 'var(--muted)',
            fontStyle: 'italic',
            fontFamily: "'Crimson Pro', serif",
          }}
        >
          a tiptap-powered editor with screenshot support
        </div>
      </header>

      {/* Editor Shell */}
      <div
        style={{
          width: '100%',
          maxWidth: 820,
          background: '#fff',
          border: '1px solid var(--border)',
          borderRadius: 4,
          boxShadow: 'var(--shadow), 0 0 0 4px var(--aged)',
          overflow: 'hidden',
        }}
      >
        {editor && (
          <Toolbar
            editor={editor}
            toolbarState={toolbarState}
            onInsertFromFile={insertFromFile}
            onInsertFromClipboard={insertFromClipboard}
            onInsertFromUrl={insertFromUrl}
          />
        )}

        {/* Editor + drop zone */}
        <div
          style={{ position: 'relative', minHeight: 480 }}
          onPaste={handlePaste}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <EditorContent editor={editor} />
          <DropOverlay visible={isDragOver} />
        </div>

        <StatusBar words={counts.words} chars={counts.chars} />
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
};
