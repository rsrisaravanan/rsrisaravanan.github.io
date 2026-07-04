# Personal website — Sri Saravanan R

A minimalist, black-and-white personal site. **Everything you'll ever change lives in one file: `config.js`.** You never need to open the CSS or HTML.

## Files

| File | What it is | Do you edit it? |
|------|------------|-----------------|
| `config.js` | All text, colours, fonts, and links | **Yes — this is the only one** |
| `index.html` | Home page | No |
| `projects.html` | Projects page (placeholder for now) | No |
| `blog.html` | Blog page (placeholder for now) | No |
| `styles.css` | The design | No |
| `main.js` | Draws the page from `config.js` | No |

## How to change things

Open `config.js` in any text editor. It's organised into numbered sections:

- **Colours** → section 1 (`theme`). It's black-and-white by default. To add a single pop of colour, change `accent` to a hex code like `"#1D4ED8"`.
- **Fonts** → section 2 (`fonts`). To swap fonts, pick a pair at [fonts.google.com](https://fonts.google.com), paste the generated link into `googleFontsHref`, and put the family names into `heading` / `body` / `mono`. Two ready-made presets are in the comment right below — just uncomment one.
- **Social links** → section 5 (`socials`). Replace the placeholder URLs. *(Do this first — LinkedIn, research profile, and email are placeholders.)*
- **Every piece of text** → sections 3–11 (identity, about, research, experience, education, skills, footer).

Save the file, refresh the browser. Done.

## Preview it on your computer

Double-click `index.html` — it opens in your browser. That's enough for most edits.

*(If links between pages misbehave when opened this way, run a tiny local server instead: open a terminal in this folder and run `python3 -m http.server`, then visit `http://localhost:8000`.)*

## Put it online for free — GitHub Pages

1. Create a free account at [github.com](https://github.com).
2. Make a **new public repository**. To get the clean URL `https://<username>.github.io`, name the repo exactly `<username>.github.io`. (Any other name works too — you'll just get `https://<username>.github.io/<repo-name>`.)
3. Upload every file in this folder (click **Add file → Upload files**, drag them all in, **Commit**).
4. Go to the repo's **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to *Deploy from a branch*, pick the `main` branch and the `/ (root)` folder, and **Save**.
6. Wait a minute, refresh, and your live URL appears at the top of that page.

To update the site later: edit `config.js` on your computer, re-upload it (or edit it directly on GitHub via the pencil icon), and commit. The site refreshes automatically within a minute.

## When you're ready for the Projects and Blog pages

In `config.js`, section 12:
- Set `comingSoon` to `false`.
- Fill in the `items` (projects) or `posts` (blog) using the example format shown in the comments.

The pages already exist and are linked in the nav — you're just turning on their content.
