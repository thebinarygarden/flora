import * as React from 'react';

export interface NoteProps {
  /** a short lowercase label above the text */
  label?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * An aside set against a side rule: a comment on the content next to it, not
 * part of it. Quiet by design; for something the reader must act on, use a
 * Toast or a Dialog.
 *
 * ```tsx
 * <Note label="note">the same approval appears under health.</Note>
 * ```
 */
export function Note({ label, className = '', children }: NoteProps) {
  return (
    <aside className={('fl-note ' + className).trim()}>
      {label && <div className="fl-note-label">{label}</div>}
      {children}
    </aside>
  );
}
