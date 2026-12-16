import * as React from 'react';

export interface TimelineItem {
  /** when it happened, already formatted: `dec 14` */
  label: string;
  content: React.ReactNode;
}

export interface TimelineProps {
  /** in the order to show them */
  items: TimelineItem[];
  className?: string;
}

/**
 * Dated entries down a vertical line: the history of one thing, a day at a
 * time.
 *
 * ```tsx
 * <Timeline items={[{ label: 'dec 15', content: 'approved' },
 *                   { label: 'dec 14', content: 'submitted' }]} />
 * ```
 */
export function Timeline({ items = [], className = '' }: TimelineProps) {
  return (
    <ol className={('fl-timeline ' + className).trim()}>
      {items.map((it, i) => (
        <li key={i} className="fl-timeline-item">
          <div className="fl-timeline-label">{it.label}</div>
          <div className="fl-timeline-content">{it.content}</div>
        </li>
      ))}
    </ol>
  );
}
