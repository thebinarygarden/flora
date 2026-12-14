'use client';

import * as React from 'react';
import {
  ShotImage,
  ShotViewer,
  shotLabels,
  type Shot,
  type ShotLabels,
} from './shot-viewer';

export interface ShotStackProps {
  /**
   * The pictures, back to front. One fills the width; two or more step down
   * and to the left, each over the corner of the one before.
   */
  shots: Shot[];
  /** the image element, e.g. next/image, to get resized files */
  imageAs?: React.ElementType;
  /** how wide the stack is on the page, for an `imageAs` that picks a file by size */
  sizes?: string;
  className?: string;
  labels?: Partial<ShotLabels>;
}

/**
 * Screenshots of a product, layered into one picture. Each opens full screen
 * when clicked, where a stack of several can be stepped through. Give a shot
 * a `light` and a `dark` file and it follows the theme.
 *
 * Adding a picture is adding an entry: the stack lays out any number.
 *
 * ```tsx
 * <ShotStack
 *   imageAs={Image}
 *   shots={[
 *     { title: 'kitchen', alt: 'the kitchen screen with six open orders.',
 *       src: { light: '/kitchen-light.png', dark: '/kitchen-dark.png' },
 *       width: 2360, height: 1420 },
 *     { title: 'orders', alt: 'the order screen on a tablet.',
 *       src: '/orders.png', width: 2360, height: 1640 },
 *   ]}
 * />
 * ```
 */
export function ShotStack({
  shots,
  imageAs = 'img',
  sizes = '(min-width: 48rem) 40rem, 100vw',
  className = '',
  labels,
}: ShotStackProps) {
  const l = { ...shotLabels, ...labels };
  const [viewing, setViewing] = React.useState<number | null>(null);
  if (shots.length === 0) return null;

  return (
    <>
      <div
        className={('fl-shots ' + className).trim()}
        data-count={shots.length}
        style={{ '--n': shots.length } as React.CSSProperties}
      >
        {shots.map((shot, i) => (
          <button
            key={i}
            type="button"
            className="fl-shot"
            style={{ '--i': i } as React.CSSProperties}
            aria-label={`${l.enlarge}: ${shot.alt}`}
            onClick={() => setViewing(i)}
          >
            <ShotImage shot={shot} imageAs={imageAs} sizes={sizes} />
          </button>
        ))}
      </div>
      <ShotViewer
        shots={shots}
        index={viewing}
        onIndex={setViewing}
        imageAs={imageAs}
        labels={l}
      />
    </>
  );
}
