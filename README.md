# PALM UNIFORM · بالم يونيفورم

Website and visual identity for a uniform company (medical, hotels and restaurants, companies, schools, industry, security). Arabic, right-to-left. Plain HTML, CSS and JavaScript: no build step. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Vercel, Netlify).

| File | What |
|---|---|
| `index.html` | The website: sectors, live garment designer, fabrics, process, quote request form |
| `brand.html` | Brand guide: logo idea, logo versions, clear space, colours, fonts, pattern, business cards (editable), letterhead, envelope, staff ID badge, neck label, hang tag, bag, box, social post, email signature |
| `style.css` | Shared styles and colour tokens |
| `garments.js` | Garment drawings (scrub, tunic, zip jacket, polo, chef jacket, blazer, hi-vis vest) used by both pages |
| `flatlay.js` | Tonal flat-lay of a folded scrub set (8 colourways): the homepage hero, the scrubs section and the brand guide |
| `brand/*.svg` | Logo files, text converted to outlines (print-ready) |
| `images/poster-*.webp` | The owner's six sector posters (medical, hotels, corporate, schools, industry, security) |
| `images/sector-*.webp` | The photo area cropped from each poster, used on the homepage sector cards |
| `tools/build-logos.mjs` | Regenerates `brand/*.svg` and the logo symbols inside both pages |

## Logo

A palm tree drawn from a shirt: the trunk is the shirt front with three buttons, and a gold collar opens where the fronds meet.

## Colours

| Name | Hex | Use |
|---|---|---|
| Palm green | `#0E3B2E` | Logo, headings, dark sections |
| Frond green | `#1F6B4F` | Support |
| Sand | `#EFE6D3` | Backgrounds, cards, paper |
| Date gold | `#D4A537` | Accent: buttons, lines, embroidery thread (never text on white) |
| Night | `#0A1F18` | Body text |

Fonts: **Readex Pro** (headings, logo) and **IBM Plex Sans Arabic** (text), both free on Google Fonts (SIL Open Font License).

## To do before going live

- Product photos: the sector cards use the owner's posters; the scrub flat-lay is still a drawing. Shoot your own sets in the same style (one colour, folded, on a background of the same colour, top view). Reference photos from other brands (with their labels) should not be used on the site.

- Contact details, the phone `+000 555 0100` and `palmuniform.example` addresses are placeholders.
- The quote form only prepares the message text; connect it to email or WhatsApp.

## Rebuild the logos

```bash
cd tools
npm install
npm run logos
```
