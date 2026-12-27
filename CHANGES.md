# Four-language site: what changed

Design, components and libraries are unchanged. Build and start as before: `npm install`, `npm run build`, `npm start`.

- **Own address per language.** English keeps all current addresses. Other languages use the same path under `/ar`, `/de`, `/ru`. Pages moved to `app/[lang]/…`; `next.config.mjs` serves English without a prefix.
- **Redirects (308):** `/dental-implants` to `/services/dental-implants`, `/hollywood-smile` to `/veneers`, `/en/…` to `/…`.
- **SEO:** own title, description, canonical and hreflang for each page and language, `sitemap.xml`, `robots.txt`, JSON-LD.
- **Texts:** `content/<lang>.json` (main pages) and `content/site.<lang>.js` (menus, forms, other pages). No visible text is left in the components.
- **New pages:** `/guarantee`, `/patient-rights`, `/legal/company-details`, `/legal/cookie-policy`, `/blog`.
- **Blog:** `content/blog/<number>/<lang>.md`, with its picture in `public/articles/<number>/` (`image` and `image_alt` lines). An article appears after a build when its four files say `publish: yes`. With no published article, `/blog` returns 404 and is not linked.
- **Implants:** `/services/dental-implants/types-and-materials` lists eight systems, each with a picture and a link to its manufacturer's site (`brands` in `content/site.<lang>.js`, pictures in `public/implants/`). New page `/services/dental-implants/zygomatic-implants`, linked in the implants menu.
- **Ivoclar:** new section on `/zirconia-crowns`, picture in `public/crowns/`.
- **Patient rights:** new page `/patient-rights` (same view as `/guarantee`), linked in the menu and footer. It keeps the medical guarantee and travel services as two separate commitments. `/guarantee`, `/faq` and the terms say the same.
- **Articles are easier to find:** the menu now links to `/blog` once an article is published. Before, only the footer did. Under each article, "Read next" shows the newest other articles, filled up to three cards with site pages.
- **Phones:** wide tables hyphenate long words, so they fit without sideways scrolling.
- **Pictures inside articles:** `![description](file.jpg)` on its own line shows `public/articles/<number>/file.jpg`.
- **Company certificate:** `public/certificate-ak-1736.jpg`, shown on `/about` and `/legal/company-details` through a new `img` block in `app/Sections.js`.
- **Doctors:** `content/doctors.js` and `public/doctors/` hold the clinic's ten dentists, as on the clinic's team page. The three earlier AI-generated photos were removed.
- **Forms:** same API address and fields. A consent checkbox was added in the browser only.
- **Fixes:** menu no longer overflows at 1024 px, unreadable text on dark gradients, dead social links removed.
