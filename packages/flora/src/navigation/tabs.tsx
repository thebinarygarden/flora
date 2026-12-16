'use client';

import * as React from 'react';

export interface TabItem {
  value: string;
  label: string;
  count?: number;
  content?: React.ReactNode;
  /** Makes the tab a link. Give every item one, and mark the page with `value`. */
  href?: string;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** line = underline, for page sections; pill = segmented, for a view switch */
  variant?: 'line' | 'pill';
  className?: string;
}

/**
 * Section tabs (`line`) or a segmented view switch (`pill`). The active
 * indicator uses the accent.
 *
 * ```tsx
 * <Tabs items={[{ value: 'readme', label: 'readme' },
 *               { value: 'issues', label: 'issues', count: 12 }]} />
 * ```
 *
 * When the items carry an `href` the tabs are links between pages, and `value`
 * names the current one:
 *
 * ```tsx
 * <Tabs value="news" items={[{ value: 'general', label: 'general', href: '/account' },
 *                             { value: 'news', label: 'news', href: '/account/news' }]} />
 * ```
 */
export function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'line',
  className = '',
}: TabsProps) {
  const [inner, setInner] = React.useState(defaultValue ?? items[0]?.value);
  const cur = value !== undefined ? value : inner;
  const set = (v: string) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  const active = items.find((i) => i.value === cur);

  if (items.some((it) => it.href !== undefined)) {
    return (
      <nav className={('fl-tabs ' + className).trim()} data-variant={variant}>
        {items.map((it) => (
          <a
            key={it.value}
            href={it.href}
            className="fl-tab"
            aria-current={cur === it.value ? 'page' : undefined}
          >
            {it.label}
            {it.count !== undefined && (
              <span className="fl-count">{it.count}</span>
            )}
          </a>
        ))}
      </nav>
    );
  }

  return (
    <div className={className}>
      <div role="tablist" className="fl-tabs" data-variant={variant}>
        {items.map((it) => (
          <button
            key={it.value}
            role="tab"
            className="fl-tab"
            aria-selected={cur === it.value}
            onClick={() => set(it.value)}
          >
            {it.label}
            {it.count !== undefined && (
              <span className="fl-count">{it.count}</span>
            )}
          </button>
        ))}
      </div>
      {active?.content !== undefined && (
        <div role="tabpanel" className="fl-tabpanel" key={cur}>
          {active.content}
        </div>
      )}
    </div>
  );
}
