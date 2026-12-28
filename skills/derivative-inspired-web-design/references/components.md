# Components

Markup and behaviour for the classes in `assets/shell.css`. Copy only what the page needs.

Contents: [Head](#head) | [Icons](#icons) | [Header](#header) | [Buttons and links](#buttons-and-links) | [Stage](#stage) | [Cards](#cards) | [Lists and controls](#lists-and-controls) | [Pricing](#pricing) | [Footer](#footer)

## Head

```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+1+Code:wght@500&family=Roboto:wght@300;400&display=swap">
<link rel="stylesheet" href="shell.css">
```

For sites that must not call Google (common for EU clients), self-host the same two families.

## Icons

Draw line icons on a 28 px box with a 1.75 px stroke, square joins, and one 45-degree slash cutting through a closed shape. That slash ties the set together, so do not mix in a stock icon set. Keep social marks plain.

```html
<svg class="icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M6 3h11l5 5v17H6zM17 3v5h5M6 25 22 8"/></svg>            <!-- document -->
<svg class="icon" viewBox="0 0 28 28" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m19 19 6 6M6 18 18 6"/></svg>  <!-- search -->
<svg class="icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M3 5h22v15H11l-4 4v-4H3zM3 20 18 5"/></svg>                 <!-- comment -->
<svg class="icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M3 5h22v19H3zM3 10h22M9 2v5M19 2v5M8 24 22 10"/></svg>       <!-- calendar -->
<svg class="icon icon--s" viewBox="0 0 28 28" aria-hidden="true"><path d="M4 14h20M16 6l8 8-8 8"/></svg>                       <!-- arrow -->
```

Draw the rest for the subject in the same way: a loaf, a lens, a valve. Large feature icons are the same drawings with `icon--l`.

## Header

A 90 px white bar at 95% opacity, with a grey utility slab laid over its right end and stopping 10 px short of the bottom. Use `header--dark` on pages that open with a full-bleed image. The current item gets a 10 px bar that touches the black sub-navigation.

```html
<header class="header">
  <button class="header__menu" aria-expanded="false" aria-controls="nav" aria-label="Menu"><svg class="icon" viewBox="0 0 28 28" aria-hidden="true"><path d="M4 7h20M4 14h20M4 21h20"/></svg></button>
  <a class="logo" href="/">Client name</a>
  <nav class="header__nav" id="nav" aria-label="Main">
    <a href="/work" aria-current="true"><svg class="icon">…</svg>Work</a>
    <a href="/learn"><svg class="icon">…</svg>Learn</a>
  </nav>
  <div class="header__tools">
    <a href="/search" aria-label="Search"><svg class="icon icon--s">…</svg></a>
    <a class="pill pill--light pill--compact" href="/buy">Get it now</a>
  </div>
</header>
<nav class="subnav" aria-label="Work"><a href="/work/a" aria-current="page">Showcase</a><a href="/work/b">Community</a></nav>
```

```js
const menu = document.querySelector(".header__menu"), nav = document.getElementById("nav");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.toggleAttribute("data-open")));
```

Keep two or three top-level items, each with an icon; put the rest in the sub-navigation. The pill disappears on narrow screens, so repeat that action in the page.

## Buttons and links

```html
<a class="pill" href="…">See all features <span class="pill__icon"><svg class="icon icon--s">…</svg></span></a>
<a class="pill pill--light" href="…">Download</a>       <!-- on dark or grey slabs -->
<a class="more" href="…">Read more</a>                  <!-- short rule below, grows on hover -->
<a class="dash" href="…">Support</a>                    <!-- short rule before, footer and slab links -->
```

On hover a light 45-degree stripe slides across the pill, its text turns black and it grows by 5%. Use one pill per section; everything else is a `more` or `dash` link. Links inside sentences are underlined ink, never blue.

## Stage

An image with a slab hanging off it. The slab's height follows its text, so long titles are safe.

```html
<section class="stage">                                  <!-- white slab, bleeds right -->
  <div class="stage__media"><img src="…" alt="…"></div>
  <div class="stage__slab flow"><h1 class="t-hero">…</h1><p class="t-intro quiet">…</p><a class="pill" href="…">…</a></div>
</section>
<section class="stage stage--ghost">…</section>          <!-- translucent panel, inset left, small hang -->
<section class="stage stage--band">…</section>           <!-- translucent panel, bleeds left, mid-page call to action -->
```

The plain stage covers the image's lower right, so keep the focal point upper left. The ghost stage covers the left 63%, so put the focal point at right or let a figure show through the panel.

Add slides only when there are several things of equal weight to show. Then let the next image peek in the right 20% of the stage, darkened, labelled "Next", and give the slab circled arrows, dots and a two-digit counter. Do not auto-advance.

## Cards

```html
<article class="card card--image">                       <!-- add card--lead for a full-width lead -->
  <div class="card__media"><img src="…" alt=""></div>
  <div class="card__panel">
    <p class="card__meta t-label"><svg class="icon icon--s">…</svg>Interview</p>
    <h3 class="t-title"><a href="…"><span>Title of the piece</span></a></h3>   <!-- keep the inner span: it moves on hover -->
    <span class="more" aria-hidden="true">Read more</span>
    <p class="card__by">Name<br><time datetime="2026-03-04">4 Mar 2026</time></p>
  </div>
</article>
```

- The image spans 64% of the card (50% on a lead card) and the panel starts at 33%, which creates the clear, ghosted and white bands.
- On hover the panel drops by `--drop` and the image fills the card. Titles must fit in the remaining space: up to four lines on a 440 px card. For longer titles lower `--drop` or raise `min-height`.
- The title link covers the whole card, so do not nest other links in it.
- Leave out `card--image` and `card__media` for a plain white text card. Mix both kinds; a grid of nothing but image cards is too loud.

Feature cards centre their text under a large icon and keep the `more` link at left:

```html
<article class="card card--feature"><div class="card__panel">
  <svg class="icon icon--l">…</svg><h3 class="t-title">Name</h3><p>Three or four lines.</p><a class="more" href="…">Learn more</a>
</div></article>
```

## Lists and controls

```html
<div class="toolbar">
  <div><span>Sort by:</span><a href="?s=new" aria-current="true">Newest</a><a href="?s=top">Most viewed</a></div>
  <div><a href="#filters">Filters</a><a href="/search">Search</a></div>
</div>

<div class="rows">
  <article class="row">
    <time class="row__date" datetime="2026-03-14"><span>Mar</span><span>14</span></time>
    <div><h3 class="t-label"><a href="…">Event title</a></h3><p>One or two sentences.</p></div>
    <p class="t-label quiet">Rotterdam<br>Workshop</p>
  </article>
</div>

<details class="fold"><summary>Question?</summary><p>Answer.</p></details>

<nav class="sidenav" aria-label="Features"><a href="…">One</a><a href="…" aria-current="page">Two</a></nav>
```

Inputs are flat: no box, a 1 px underline, and always a label (`sr-only` if the design has no room). The main search field is a grey band laid over the lower edge of a white slab:

```html
<div class="slab bleed-right" style="padding-bottom:130px">…</div>
<form class="searchband" role="search">
  <label class="sr-only" for="q">Search the docs</label><input id="q" type="search" placeholder="Search…">
  <button aria-label="Search"><svg class="icon">…</svg></button>
</form>
```

## Pricing

Three or four white cards in a row, no "most popular" badge. Centre everything: `t-title` plan name, two lines of copy, the price (`<p class="t-price">€40<small>/ month</small></p>`), a hairline, one pill, a hairline, then plain lines of features at 2.2 line height without ticks.

## Footer

Mid-grey, four columns: large tracked title with one line of copy, `dash` links, social links with small icons, logo at the lower right. All text on it is white; lighter greys fail contrast.

```html
<footer class="footer">
  <div class="flow"><h2 class="t-lead">Newsletter</h2><p class="t-intro">Studio notes, four times a year. <a href="…">Sign up</a></p></div>
  <nav aria-label="Footer"><a class="dash" href="…">Contact</a><br><a class="dash" href="…">Privacy</a></nav>
  <nav aria-label="Social">…</nav>
  <a class="logo" href="/">Client name</a>
</footer>
```
