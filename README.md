# Homeguard Writeup

Build a single-page, read-only writeup site for our project HomeGuard. No sign-in, no backend, no database, no Supabase/Lovable Cloud, no forms, no analytics. Static content only. CONTENT: The attached ARTICLE.md is the whole text. Put it in the project verbatim as src/content/article.md (import it with ?raw) and render it with react-markdown + remark-gfm (tables) + rehype-slug (heading ids). Do not rewrite, shorten, summarise, reorder or improve any sentence; keep every heading, table, blockquote, list, link and code block exactly as written, including table cells that say TODO. Put the attached images in public/: hero-wide.webp and og.png at the root, the seven fig*.png files in public/figures/ (the markdown already references them as /figures/fig1-headline.png etc.). Use og.png as the Open Graph and Twitter image. Favicon: a simple SVG, a cobalt #0033ff rounded square with a white H. Page title: "HomeGuard: teaching gpt-oss-20b to run a smart home safely". Meta description: "Post-training gpt-oss-20b with GRPO on Halo to operate Home Assistant safely." LOOK (light, editorial, calm; one long reading column): page background #f4f4f4, text #1a1a1a, muted text #636363, hairlines #e8e8e8, cards #ffffff. Accent cobalt #0033ff for links and small labels; amber #ffb400 used sparingly (the team lead pill). No gradients, no dark mode, no glassmorphism, no emoji. Fonts from Google Fonts: Geist (500/600) for headings, Inter (400/500/600) for body, Geist Mono for code and table numbers. Reading column max-width ~720px, body 18px with 1.7 line-height; headings letter-spacing -0.02em; H2s get generous top margin and a thin top rule. Top: hero-wide.webp full-width in a 16px-rounded frame, then the H1, then the Team lead line shown as a small pill, then the italic intro line. Sticky table of contents on the left on screens 1200px and wider, built from the H2s, highlighting the current section while scrolling; hidden on smaller screens. Tables: white card with 12px radius and hairline borders, muted small header row, numbers in Geist Mono, horizontal scroll inside the card on narrow screens, never squash columns. Figures: white card, 12px radius, 1px hairline, image width 100%, alt text shown below as a small muted caption, click opens a simple lightbox. Blockquotes: 3px amber left border, background #fff7e0, upright text. Inline code: Geist Mono on white with hairline border. Code blocks: white card, Geist Mono 14px, horizontal scroll, small Copy button top-right. External links open in a new tab with rel=noopener. Footer, one muted line: "HomeGuard · White Circle Halo competition · Built with Lovable". QUALITY: fully responsive down to 360px with 16px side padding and no horizontal page scroll; good contrast, visible focus rings, semantic HTML (article, nav, figure, figcaption); lazy-load figures below the fold.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://homeguard-writeup.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/06a1b741-ad11-41bd-9a67-5d1915ef303f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
