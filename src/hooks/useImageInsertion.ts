import { useCallback } from 'react';
import { Editor } from '@tiptap/react';

export function fileToBase64(file: File | Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

export function useImageInsertion(
  editor: Editor | null,
  showToast: (msg: string) => void
) {
  const insertImage = useCallback(
    (src: string) => {
      if (!editor) return;
      editor.chain().focus().setImage({ src }).run();
      showToast('📷 Screenshot inserted!');
    },
    [editor, showToast]
  );

  const insertFromFile = useCallback(
    async (file: File) => {
      const src = await fileToBase64(file);
      insertImage(src);
    },
    [insertImage]
  );

  const insertFromClipboard = useCallback(async () => {
    try {
      const items = await navigator.clipboard.read();
      let found = false;
      for (const item of items) {
        const imageType = item.types.find((t) => t.startsWith('image/'));
        if (imageType) {
          const blob = await item.getType(imageType);
          const src = await fileToBase64(blob);
          insertImage(src);
          found = true;
          break;
        }
      }
      if (!found) {
        showToast('No image found in clipboard. Try Ctrl+V instead.');
      }
    } catch {
      showToast('⚠️ Clipboard access denied. Use Ctrl+V to paste directly.');
    }
  }, [insertImage, showToast]);

  const insertFromUrl = useCallback(() => {
    const url = prompt('Enter image URL:');
    if (url?.trim()) insertImage(url.trim());
  }, [insertImage]);

  return { insertImage, insertFromFile, insertFromClipboard, insertFromUrl };
}
