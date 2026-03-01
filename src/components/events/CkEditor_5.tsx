'use client';
import DOMPurify from 'isomorphic-dompurify';

// Lightweight read-only rich text display (replaces CKEditor in read-only mode)
function CustomEditor({ value, bgColor }: { value: string; bgColor?: string }) {
  if (!value) return null;

  const sanitized = DOMPurify.sanitize(value);

  return (
    <div
      className="editor"
      style={{ backgroundColor: bgColor || 'transparent', padding: '8px' }}
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
}

export default CustomEditor;
