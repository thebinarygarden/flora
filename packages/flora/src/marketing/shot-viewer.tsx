'use client';

import * as React from 'react';
import { IconButton } from '../form/icon-button';
import { IconX } from '../icons/icon-x';
import { Carousel } from '../navigation/carousel';

export interface Shot {
  /**
   * a word or two naming the picture, shown in the viewer to move between a
   * stack's pictures. Needed when a stack has more than one.
   */
  title?: string;
  /** one file, or one for each theme */
  src: string | { light: string; dark: string };
  alt: string;
  /** the file's size in pixels, so the page keeps its place while it loads */
  width: number;
  height: number;
}

/** Words in English; pass `labels` to `ShotStack` to translate them. */
export const shotLabels = {
  enlarge: 'view larger',
  close: 'close',
  previous: 'previous',
  next: 'next',
};

export type ShotLabels = typeof shotLabels;

/**
 * One shot as an image, or as two when it has a file per theme. The
 * stylesheet shows the one that matches the nearest `data-theme`; the other
 * is `display: none` and, being lazy, is never fetched.
 */
export function ShotImage({
  shot,
  imageAs: Img,
  sizes,
}: {
  shot: Shot;
  imageAs: React.ElementType;
  sizes: string;
}) {
  const image = (src: string, theme?: 'light' | 'dark') => (
    <Img
      key={theme}
      className={theme ? `fl-shot-img fl-shot-${theme}` : 'fl-shot-img'}
      src={src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      sizes={sizes}
      loading="lazy"
    />
  );
  if (typeof shot.src === 'string') return image(shot.src);
  return (
    <>
      {image(shot.src.light, 'light')}
      {image(shot.src.dark, 'dark')}
    </>
  );
}

/**
 * The full-screen view of a stack's pictures, one at a time. It is a native
 * `<dialog>`, which brings Escape to close and the focus trap with it. A
 * click anywhere but the controls closes it. With more than one picture a
 * `Carousel` and the left and right arrow keys move between them.
 */
export function ShotViewer({
  shots,
  index,
  onIndex,
  imageAs,
  labels,
}: {
  shots: Shot[];
  /** the picture showing, or null when closed */
  index: number | null;
  onIndex: (index: number | null) => void;
  imageAs: React.ElementType;
  labels: ShotLabels;
}) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  React.useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const n = shots.length;
  const shot = index === null ? undefined : shots[index];
  const close = () => onIndex(null);

  return (
    <dialog
      ref={ref}
      className="fl-shot-viewer"
      aria-label={shot?.alt}
      onClose={close}
      onClick={close}
      onKeyDown={(e) => {
        if (index === null || n < 2) return;
        if (e.key === 'ArrowRight') onIndex((index + 1) % n);
        if (e.key === 'ArrowLeft') onIndex((index - 1 + n) % n);
      }}
    >
      {shot && (
        <>
          <IconButton
            className="fl-shot-viewer-close"
            variant="outline"
            label={labels.close}
          >
            <IconX size={12} />
          </IconButton>
          <ShotImage key={index} shot={shot} imageAs={imageAs} sizes="100vw" />
          {n > 1 && (
            <div
              className="fl-shot-viewer-nav"
              onClick={(e) => e.stopPropagation()}
            >
              <Carousel
                items={shots.map((s, i) => ({
                  value: String(i),
                  title: s.title ?? String(i + 1),
                }))}
                value={String(index)}
                onChange={(value) => onIndex(Number(value))}
                labels={labels}
              />
            </div>
          )}
        </>
      )}
    </dialog>
  );
}
