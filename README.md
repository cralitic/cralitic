# Cralitic Website

Marketing and download site for [Cralitic](https://cralitic.com) — a fast, private desktop browser for macOS and Windows with 14 built-in tools, 18 ambient palettes, and a live home page.

## Structure

```
cralitic-website/
├── index.html          # Single-page site
├── styles.css          # All styles
├── app.js              # Live palette and theme preview
├── assets/
│   ├── app-icon.png
│   ├── cralitic-logo.png
│   └── screenshots/    # WebP screenshots used in the page
└── downloads/          # Installer files (auto-populated by npm run pack:all)
```

## Editing

The site is plain HTML, CSS, and JavaScript — no build step, no framework. Open `index.html` in a browser to preview. Edit the three files directly:

- **Content** → `index.html`
- **Styles** → `styles.css`
- **Theme/palette logic** → `app.js`

## Download links

The `downloads/` folder and all version numbers in `index.html` are updated automatically when you run `npm run pack:all` from the Cralitic app project. You do not need to edit links by hand.

## Sections

| Section | Anchor |
|---|---|
| Why Cralitic | `#why` |
| Tools | `#tools` |
| Sidebars | `#overlay` |
| Themes | `#themes` |
| Privacy | `#privacy` |
| Q&A | `#qa` |
| Contact | `#contact` |
| Download | `#download` |

## Contact

cralitic@gmail.com
