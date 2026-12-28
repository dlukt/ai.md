---
name: derivative-inspired-web-design
description: Design and build websites with the look and feel of derivative.ca (the TouchDesigner site) - a monochrome, technical, gallery-like shell of flat overlapping slabs, wide-tracked technical capitals, ghosted images, black pill buttons and 45-degree wipes, where all colour comes from the imagery. Use when asked for a site "like derivative.ca" or "like TouchDesigner", or for a monochrome/industrial/technical/creative-coding/media-art aesthetic with overlapping panels, for landing pages, product pages, showcases, blogs, docs hubs, event lists or pricing pages, including restyling an existing site in this direction.
---

# Derivative-Inspired Web Design

## The idea

The interface is a black, white and grey instrument panel. The work shown inside it is the only thing with colour.

Everything else follows from that. The shell stays flat and quiet so one saturated image can carry a page. Energy comes from *where slabs sit*, not from decoration: panels overlap images, hang below them, and run off one edge of the screen.

Borrow the system, not the identity. Do not reuse Derivative's or TouchDesigner's name, logo, icons, photos, copy or font files, and do not hotlink their assets. The result should be recognisably the client's own site.

## Workflow

1. **Pin the subject.** Name what the site is for, who reads it, and the one job of each page. Use real content from the project or brief.
2. **Settle the imagery first.** This style is empty without strong pictures. See "Imagery" below.
3. **Choose page recipes** from `references/page-recipes.md` and sketch where each slab overlaps, hangs or bleeds.
4. **Build.** Start from `assets/shell.css`. If the project already has a styling system (Tailwind, templ, CSS modules), port the tokens and component rules into it instead of adding a second one. Read `references/components.md` for markup and behaviour.
5. **Check in a browser** at 1440, 768 and 390 px wide, then go through the checklist at the end.

## Signature moves

These five make the look. A page needs most of them; a page with none is just a grey website.

1. **Overlapping slabs.** A flat white, grey or black rectangle overlaps an image and hangs 60-180 px below its edge.
2. **One-sided bleed.** A slab starts at the page margin and runs off the opposite edge. Alternate sides down the page. This is what stops the layout feeling boxed.
3. **Ghosting.** A 90% white panel covers part of an image, so the picture reads clear, then faint, then gone. Use it on cards and panels over photos.
4. **The 45-degree cut.** One diagonal, repeated small: the button wipe and a slash through each line icon. Do not turn it into slanted sections or striped backgrounds.
5. **Short rules.** A 20-40 px line leads into a link or sits under it, and grows to full width on hover. Hairlines often start mid-card and run to its edge.

## Colour

| Token | Value | Use |
|---|---|---|
| `--canvas` | `#f2f2f2` | Page background |
| `--slab` | `#ffffff` | Cards and panels |
| `--slab-ghost` | `rgb(255 255 255 / .9)` | Panels over images |
| `--slab-quiet` | `#e5e5e5` | Toolbars, hairlines |
| `--slab-grey` | `#6e6e6e` | Footer, utility block, side nav |
| `--slab-dark` | `#222222` | Sub-navigation, dark hero |
| `--ink` | `#000000` | Headings, buttons |
| `--ink-body` | `#252525` | Body text |
| `--ink-quiet` | `#666666` | Secondary text |
| `--wipe` | `#cdcbcd` | Button hover fill |

- No accent colour in the shell. If the client has a brand colour, keep it in the logo and imagery.
- Separate things by tone and overlap, never by shadow, card border or gradient.
- The original's greys are lighter (`#7d7d7d`, `#919191`, `#bebebe`) and fail contrast for text. The values above keep the look and pass WCAG AA; do not lighten them back.

## Type

- **Technical face** for headings, navigation, labels, buttons, dates and numbers: `M PLUS 1 Code` 500, always uppercase. It is the closest open match to the original's commercial T-Star. `JetBrains Mono` 500 is a wider fallback.
- **Reading face** for sentences: `Roboto` 300 at 16-18 px with 1.55-1.9 line height; use 400 below 16 px. Never uppercase.

Tracking is what makes it look right, and it changes by role:

| Role | Size | Tracking |
|---|---|---|
| Hero title | 32-56 px, line height 1.0-1.15 | `.1em` |
| Centred section title | 22-28 px | `.18em` |
| Card title | 23-30 px (lead card 42 px), line height 1.2-1.33 | `.04em` |
| Navigation | 15 px | `.2em` |
| Button, sub-nav, footer link | 13 px | `.16em` |
| Label, byline, date | 13-16 px | `.05em` |

Small text tracks wide, card titles track tight. The same tracking everywhere looks like a costume.

General design guidance often warns against tracked capitals, monospaced labels and dash-led links as generic habits. Here they are the chosen direction, so keep them, and spend the restraint on colour, shadow and ornament instead.

## Shape, space and motion

- Corners are square. Only buttons (full pill) and avatars or icon rings (circle) are round.
- Page margin 36 px (20 px on phones), card gaps 40 px across and 30 px down, slab padding 40-60 px, 80-110 px between sections. Leave some areas deliberately empty.
- Mix alignment: a centred section title above left-aligned cards, or a slab whose content starts a third of the way in.
- Motion only answers the user: .3s ease-out for wipes and rules, .5s for a card revealing its image. No scroll-triggered fade-ins. Respect `prefers-reduced-motion`.

## Imagery

Look for dark, high-contrast pictures with saturated light and a clear focal point: stage light, projection, machinery, screens, macro detail, night scenes. A small human figure for scale works very well. Translate that to the subject, so a bakery gets oven glow and flour in hard light, not lasers.

- Keep the focal point in the part of the image that no slab covers, and set `object-position` to hold it there.
- One lead image per section. Do not tint or grey out images; their colour is the point.
- With no images available, use `assets/placeholder-art.js` to draw seeded abstract scenes, and tell the user these are stand-ins to replace.

## Adapting to phones

Keep the overlap; drop the columns. Hero slabs keep a 30-40 px gap on one side and bleed off the other. Cards stack with the image on top and the ghost panel still covering its lower edge. The header becomes menu, logo and icons on the dark bar.

## Checklist

- [ ] With images hidden, the page is entirely black, white and grey.
- [ ] At least one slab hangs off an image and at least one bleeds off a single edge.
- [ ] No shadows, no rounded cards, no gradient fills, no accent colour.
- [ ] Headings are fully readable: no truncated or faded titles (the original does this; it is a flaw).
- [ ] Body copy is left-aligned or briefly centred, never justified, and at most about 75 characters wide.
- [ ] Everything shown on hover is also reachable by keyboard and visible on touch.
- [ ] Focus outlines are visible on white, grey and black slabs.
- [ ] No horizontal scrolling at 390 px.
- [ ] No names, logos, icons, photos, text or fonts taken from derivative.ca.
