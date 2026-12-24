# @binarygarden/flora

[![npm version](https://img.shields.io/npm/v/@binarygarden/flora)](https://www.npmjs.com/package/@binarygarden/flora)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/License-AGPL--3.0--or--later-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)

> **The plants of a particular region** - Performance-first React component library for Binary Garden

Flora is the React component library for Binary Garden projects, and the
reference implementation of **[the Binary Garden design language](../../docs/DESIGN.md)** —
read that first. Its one rule: the trunk is black and white, and color comes from
the products. A single `--product-hue` is the entire theme.

Styling is plain token-driven CSS shipped as one stylesheet — no Tailwind, no
CSS-in-JS, no runtime style injection. Animation is CSS too, including the
scroll-driven fades.

## Components

Import from subpaths only; there is no root export.

| Subpath       | Components                                                                                               |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `/form`       | Button, IconButton, SplitButton, Input, Select, Checkbox, Radio, Switch                                  |
| `/ui`         | Card, Badge, Tag, Tooltip, AvatarGroup, CodeBlock, CopyableText, Stat, Table, EmptyState, Note, Timeline |
| `/overlay`    | Dialog, Toast, ToastStack, DialogProvider / useDialog, ToastProvider / useToast                          |
| `/navigation` | SiteHeader, Tabs, Carousel, SidebarNav, CommandPalette, LocaleToggleButton                               |
| `/marketing`  | Hero, Feature, ShotStack, ProductTile                                                                    |
| `/theme`      | ProductScope, ThemeToggleButton, ScriptPreloadTheme                                                      |
| `/icons`      | the icon set                                                                                             |
| `/bg`         | BGLanding (a Hero over a full-bleed background), BGFooter                                                |
| `/styles.css` | tokens, resets and every component's CSS                                                                 |

`Table` is a styled `<table>`: write `thead` and `tbody` yourself, so any cell can
hold a button or a link. Mark cells with `data-num` to right-align numbers in even
digits, or `data-action` to shrink a cell to the control inside it.

`Feature` is one point about a product: a heading, a sentence and a short list beside
its `media`, on the side `mediaSide` names. `ShotStack` is the usual media: screenshots
layered into one picture, each opening full screen, where a stack of several is stepped
through with a `Carousel` or the arrow keys. A stack lays out any number of `shots`, so a
third picture is a third entry. Give a shot `src={{ light, dark }}` and it follows the
theme; give each a short `title` when there is more than one. `imageAs` takes an image
component such as `next/image`, the way `Carousel` takes `linkAs`.

On a page that opens with a `BGLanding`, give `SiteHeader` `overLanding`: the bar
stays hidden over the landing, then slides in once it has scrolled away. Pass the
same small controls (language, theme, account) to the landing's `corner` and the
header's `actions`: they sit top right in the hero, scroll away with it, and come
back in the bar, so the hero keeps only its calls to action. Render the header
from the page (or segment layout) that knows whether it opens on a landing.

Live demos: [flora.binarygarden.com/components](https://flora.binarygarden.com/components) and
[flora.binarygarden.com/icons](https://flora.binarygarden.com/icons).

### Why subpaths

There is no barrel export, so a button import can never pull in the icon set.
Unused categories are dropped at module resolution, before any tree-shaking, so
bundle size is guaranteed by the package structure rather than by how well a
consumer's bundler is configured.

## Installation

```bash
pnpm add @binarygarden/flora
```

Peers: `react`, `react-dom`.

## Usage

```tsx
import { ScriptPreloadTheme, ProductScope } from '@binarygarden/flora/theme';
import { Button } from '@binarygarden/flora/form';
import '@binarygarden/flora/styles.css';

export default function Layout({ children }) {
  return (
    <html lang="en">
      {/* sets data-theme before first paint, so dark mode never flashes */}
      <head>
        <ScriptPreloadTheme />
      </head>
      <body>
        {/* one hue is the whole theme. omit it to stay monochrome. */}
        <ProductScope hue={330}>{children}</ProductScope>
      </body>
    </html>
  );
}
```

### Fonts

Flora names Hanken Grotesk in `--font-sans` but does not fetch it — a component
library shouldn't force a network request on its consumers. Load it yourself:

```tsx
import { Hanken_Grotesk } from 'next/font/google';
const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
});
// :root { --font-sans: var(--font-hanken), Helvetica, sans-serif; }
```

## License

flora is licensed under the GNU Affero General Public License, version 3 or any later
version (`AGPL-3.0-or-later`). You can use, change and sell it. If you distribute a
modified version, or run one that people use over a network, you must make its source
code available to them under the same license. The full text is in [LICENSE](LICENSE).

```
Copyright (C) 2026 Binary Garden

This program is free software: you can redistribute it and/or modify it under the terms
of the GNU Affero General Public License as published by the Free Software Foundation,
either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY
WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.
```
