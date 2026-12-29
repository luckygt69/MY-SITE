# Publishing Guide for `luckygt69/MY-SITE`

This is Lakshya Gupta's personal website (static HTML/CSS/JS), deployed automatically to **https://my-site-thinkers7.vercel.app** via Vercel on every push to `main`.

## Paired Obsidian Vault

Notes and drafts live in the private GitHub repo **`luckygt69/obsidian-vault`** (a copy of `MAIN VAULT`), organized into:

| Vault Folder | Website Category (`data-category`) | Display Label | Template |
| :--- | :--- | :--- | :--- |
| `Short Stories/` | `short-story` | `Short Story` | `essays/_template.html` |
| `Poems/` | `poem` | `Poem` | `essays/_poem-template.html` |
| `Essay/` | `philosophy` | `Philosophy` | `essays/_template.html` |
| `Book Review/` | `philosophy` | `Philosophy` | `essays/_template.html` |
| `Projects/` | — | — | **Private notes — never publish unless explicitly asked** |

## Steps to Publish a New Piece

When asked to publish a note from `obsidian-vault` (or a draft pasted into chat):

1. **Create the page** at `essays/<lowercase-kebab-slug>.html`:
   - Start from `essays/_template.html` (or `essays/_poem-template.html` for poems).
   - Keep all favicon links, `../style.css`, `../script.js`, header, theme toggle, back link (`../writing.html`), and footer identical to existing pages.
   - Set `<title>` to `<Title> — Lakshya Gupta` and `<meta name="description">` to a concise one-sentence summary.
   - Format `.essay-meta` to match existing pieces:
     - Short stories: `Short Story · Month Year · X min read`
     - Essays: `Philosophy · Month Year · X min read`
     - Book reviews: `Philosophy · Book Review · Month Year · X min read` (see `essays/soliloquies.html` for optional intro `<blockquote>` style)
     - Poems: `Poem · Month Year` (keep line breaks and blank-line stanzas inside `<div class="poem-body">`)
   - Use typographic quotes (`’`, `“`, `”`) and em-dashes (`—`), preserving the author's voice.

2. **Add it to the top of `writing.html`** inside `<ul class="essay-list">`:
   ```html
   <li class="essay-item" data-category="short-story">
     <a class="essay-link" href="essays/<slug>.html">
       <span class="essay-title">Title</span>
       <span class="essay-item-meta">
         <span class="essay-category">Short Story</span>
         <span class="essay-date">Mon YYYY</span>
       </span>
     </a>
     <p class="essay-summary">
       One-sentence summary of the piece.
     </p>
   </li>
   ```
   Match `data-category` to one of the filter buttons: `short-story`, `poem`, or `philosophy`.

3. **Update `index.html` → Recent Writing:**
   - Keep the **2 most recent** pieces in `<ul class="essay-list">` under `Recent Writing` (no `.essay-summary` on the homepage).

4. **Commit and push to `main`:**
   - Vercel automatically builds and deploys `https://my-site-thinkers7.vercel.app` within ~1 minute of pushing to `main`.

## Reading List & Design Notes

- Reading list lives in `reading.html`; the homepage `Currently Reading` section mirrors the active book.
- Site uses plain HTML, CSS (`style.css`), and vanilla JS (`script.js`) with light/dark theme support (including warm cotton-rag `paper-texture.jpg` in light mode) and dual-theme favicons (`favicon-light.png`, `favicon-dark.png`, `favicon.svg`, `apple-touch-icon.png`). No build step is needed.
