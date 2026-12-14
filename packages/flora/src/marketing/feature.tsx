import * as React from 'react';

export interface FeatureProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** short lines under the subtitle, one detail each */
  points?: React.ReactNode[];
  /** what the words describe: a `ShotStack`, a video, a single image */
  media?: React.ReactNode;
  /** which side the media sits on when there is room for both */
  mediaSide?: 'left' | 'right';
  className?: string;
}

/**
 * One point about a product: a heading, a sentence or two and a short list
 * beside its media. On a narrow screen the words go above the media. Swap
 * `mediaSide` from row to row so a page of them does not read as a column.
 *
 * It is `Hero`'s smaller sibling and takes the same names, but it is a row
 * inside a section, not a page opener: an `h3`, no page padding, no entrance.
 *
 * ```tsx
 * <Feature
 *   title="from the tablet to the kitchen, live"
 *   subtitle="orders reach the kitchen screen the moment they are sent."
 *   points={['a timer on every ticket.', 'dine in, to go or delivery.']}
 *   media={<ShotStack shots={shots} />}
 * />
 * ```
 */
export function Feature({
  title,
  subtitle,
  points,
  media,
  mediaSide = 'right',
  className = '',
}: FeatureProps) {
  return (
    <div
      className={('fl-feature ' + className).trim()}
      data-media-side={mediaSide}
    >
      <div className="fl-feature-text">
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
        {points && points.length > 0 && (
          <ul>
            {points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        )}
      </div>
      {media && <div className="fl-feature-media">{media}</div>}
    </div>
  );
}
