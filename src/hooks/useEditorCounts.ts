import { useState, useCallback } from 'react';
import { Editor } from '@tiptap/react';

interface Counts {
  words: number;
  chars: number;
}

export function useEditorCounts() {
  const [counts, setCounts] = useState<Counts>({ words: 0, chars: 0 });

  const updateCounts = useCallback((editor: Editor) => {
    const text = editor.state.doc.textContent;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    setCounts({ words, chars: text.length });
  }, []);

  return { counts, updateCounts };
}
