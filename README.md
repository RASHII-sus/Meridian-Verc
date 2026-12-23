# Meridian Web: Vercel

**The Vercel-hosted website for Meridian, a B2B prospect research service for web agencies, SEO teams and SaaS founders.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)
![No npm dependencies](https://img.shields.io/badge/npm_dependencies-0-2EA44F)

**[View the live site](https://meridianlead.vercel.app)**

A static site in plain HTML, CSS and JavaScript, with no framework or npm packages. Visitors can explore example accounts, compare prices and send a project brief.

## Features

- Guided finder that builds a research plan from three answers
- 60 example accounts to browse
- Interactive 3D graphics with Three.js
- Service pages, field guides, searchable questions and pricing
- Project brief form connected to the Meridian CRM
- Fonts and libraries served from the site itself on the homepage

## Getting started

**Requirements:** Node.js. There is nothing to install.

```bash
git clone https://github.com/RASHII-sus/Meridian-Verc.git
cd Meridian-Verc
npm run preview
```

Open <http://127.0.0.1:4181>.

| Command | Purpose |
|---|---|
| `npm run preview` | Serve `public/` locally |
| `npm run build` | Copy the site into `dist/` |
| `npm test` | Check the build, inquiry endpoint, local links and self-hosted files |
| `npm run generate:reference` | Rebuild the older templates into `generated-review/` for comparison |

## How inquiries work

```mermaid
flowchart LR
    A[Visitor sends a brief] --> B[public/inquiry.js]
    B --> C[(Firestore inquiries)]
    C --> D[Meridian CRM]
```

- Visitors can create an inquiry but cannot read, change or delete one.
- Each inquiry records which website it came from.
- Local previews use the Firestore emulator on port `18887`, never the live inbox. Without the emulator, submissions fail safely.
- This repository contains no private credentials.

The field names and limits are shared with [Meridian-FBase](https://github.com/RASHII-sus/Meridian-FBase) and the private CRM. Change them in all three together.

## Project structure

```text
public/                The website; edit files here
scripts/               Build, preview and reference generation
tests/                 Build and inquiry endpoint checks
reference/templates/   Older generation inputs, not served
vercel.json            Hosting configuration
```

### Homepage

- `index.html`, `home.css` and `home.js` make up the homepage. The 60 examples are in `home.js`.
- `holder()` in `home.js` keeps the finder and company deck in view while scrolling. It is off for reduced motion and in list view.
- Links can preset the homepage with `?service`, `?pilot`, `?collection` and `?project`.
- Outreach method, shortlist and call batch size have no inbox fields, so `inquiry.js` adds them to the end of `criteria`.
- `library.js`, `earth.js`, `globe.js` and `walk.js` belong to the previous homepage and are no longer loaded.

## Updating content

- **Prices:** update both `public/pricing.html` and the homepage summary.
- **Testimonials:** `public/reviews.js` holds sample testimonials, and the site labels them as samples. Keep that label until they are replaced with real client reviews.
- **Templates:** `reference/templates/` may be older than the live pages. Review generated files before copying anything into `public/`.

## Deployment

Pushing to GitHub does not deploy the site. After testing, run this from the repository root:

```bash
npm run build
npx vercel deploy --prod
```

This needs access to the existing `solo-575d/meridianleads` Vercel project. Link to that project instead of creating a new one, and check the custom domains after each deployment.

## Contact

[officialrashid.biz@gmail.com](mailto:officialrashid.biz@gmail.com)

## License

No open-source license is granted. All rights reserved. Three.js is MIT licensed, and the fonts use the SIL Open Font License; see [fonts-license.txt](public/fonts-license.txt).
