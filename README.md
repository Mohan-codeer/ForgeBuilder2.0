# Forge Builder 2.0

A browser-based, no-code visual website builder written in semantic HTML5, modern CSS3 and vanilla JavaScript. Build multi-page sites with drag and drop, then export them as a clean, multi-file ZIP.

## Quick start

1. Keep `index.html`, `style.css` and `app.js` in the same folder.
2. Open `index.html` in a modern browser (Chrome, Edge, Firefox or Safari).
3. An internet connection is needed for Google Fonts and for JSZip, which is loaded from cdnjs.

No build step or server is required.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Builder shell: top bar, library, canvas, inspector, code viewer modal |
| `style.css` | Styling of the builder interface only (dark studio theme) |
| `app.js` | State, block renderers, theme engine, inspector, history, export engine |

## Features

**Pages**
- Add, rename, copy, reorder and delete pages from the Pages tab.
- Navbar, minimal header and footer links update automatically when pages are added, renamed or reordered.
- The first page is always exported as `index.html`. Other pages are exported as `[page-name].html`.

**Block library**
- Layout and structure: Hero (centered, split, gradient, video), column grid (2, 3, 4), feature cards, container, spacer, divider.
- Navigation and footers: glass navbar, minimal header, footer with newsletter input.
- Typography and media: headings H1 to H6, paragraph, blockquote, image (URL or file upload, aspect ratio and object-fit), video embed, icon.
- Interactive: buttons (primary, secondary, ghost, gradient, pill), FAQ accordion, pricing table, contact form with validation, modal popup.
- Add a block by clicking it or by dragging it onto the canvas.

**Themes and typography**
- Six presets: Obsidian SaaS, Nordic Minimal, Neo-Brutalist, Cyberpunk Neon, Editorial Serif, Sunset Glass.
- 27 Google Fonts with separate heading and body selectors.
- Per-block font size, weight, line height, letter spacing and alignment.

**Inspector (four tabs)**
- Style: padding, margin, width, background color or gradient, border, radius, shadow presets, opacity, typography.
- Interact: hover reactions (lift, magnetic glow, pulse, ripple, slide fill, scale bounce, 3D tilt), hover background, active scale, focus ring color, click actions (scroll to section, open URL, go to page, toggle modal, show toast).
- Animate: entrance animations (fade, slide up, slide left or right, zoom, flip, blur), duration, delay, trigger threshold, easing, animate once or replay. Page scroll settings: smooth scrolling, sticky header, parallax hero, reading progress bar.
- Content: text, links, image or video source, upload, list items, HTML id and custom class.

**Editor**
- Inline text editing on the canvas.
- Desktop (1440px), Tablet (768px) and Mobile (375px) viewports.
- Preview mode, undo and redo history, collapsible panels.
- Automatic saving to `localStorage` (key `forge2`). Use New project to reset.
- Starter templates: blank, SaaS landing, creative portfolio, local business, product launch.

## Keyboard shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl+Z | Undo |
| Ctrl+Y | Redo |
| Ctrl+D | Duplicate selected block |
| Delete | Delete selected block |
| Enter (while editing text) | Finish editing |
| Escape | Close the code viewer |

Shortcuts are ignored while you are typing in a text field.

## Exporting

1. Click Export code.
2. Inspect `index.html`, other pages, `index.css` and `index.js` in the tabbed viewer.
3. Use Copy code for the current tab, or Download .ZIP to get `forge-website.zip`.

The ZIP contains:
- One HTML file per page, with Google Fonts links and relative links to the CSS and JS.
- `index.css` with theme variables on `:root`, typography, responsive rules, reaction and scroll animation classes.
- `index.js` with dependency-free JavaScript for scroll animations, the mobile menu, modals, form validation, toasts, ripple, glow, tilt, smooth-scroll actions and the progress bar.

Inline styles, inline scripts and builder-only attributes (`contenteditable`, selection outlines, internal ids) are not included. The output can be deployed as-is to GitHub Pages, Netlify or Vercel.

## Known limitations

- Starter templates are short sequences of blocks with a few headline changes, not full designs.
- Blocks are reordered with Move up and Move down in the Style tab, not by dragging existing blocks.
- Box-model sliders apply to the whole block, not to each side separately.
- A hero video backdrop needs a direct video file URL.
- Text inside the modal dialog, FAQ items and pricing items is edited in the Content tab, not on the canvas.
- Not yet tested across all browsers. Report problems with the exact action taken, any console error text and the browser name.
