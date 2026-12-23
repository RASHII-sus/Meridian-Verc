# Meridian vercel website

Independent static website. Edit public/ as the authoritative codebase. All pages, styles, scripts and assets are private copies of the current baseline. No shared folders or dependencies on the sibling website or CRM source.

- Build: npm run build (only this project's dist/)
- Preview: npm run preview — http://127.0.0.1:4181
- Local inquiry requests target the local Firestore emulator on port 18887, never production. Without the emulator submissions fail safely.
- Production inquiry endpoint remains the existing meridian-518118 Firestore inbox; the private CRM imports it as before. No credentials are stored here. Both sites intentionally share this backend contract.
- Existing Firebase canonical URLs are preserved pending an SEO decision.

## Homepage
- index.html, home.css and home.js are the homepage. The other pages still use studio.css, studio.js, labs.js and service.js.
- inquiry.js sends the brief to the same Firestore inbox, with the same fields and limits. Outreach method, shortlist and (for calls) batch size have no inbox fields, so they are added as lines at the end of criteria.
- The 60 examples live in home.js. three.js (r128, MIT) and the fonts (OFL, see fonts-license.txt) are served from public/.
- holder() in home.js keeps the finder and the company deck in view while scrolling steps through them. It uses position:sticky over a taller track and is off for reduced motion and in list view.
- Links from other pages can preset the homepage with ?service, ?pilot, ?collection and ?project.
- library.js, earth.js, globe.js and walk.js belonged to the previous homepage and are no longer loaded.

## Template reference
reference/templates preserves the older generation inputs. They may predate later direct edits. npm run generate:reference writes only generated-review/, NEVER public/ or dist/. Review and selectively copy changes; do not replace the baseline blindly.

## Deployment — only after explicit approval
This checkout is locally linked to the existing solo-575d/meridianleads project. Run npx vercel deploy --prod from THIS directory after building and testing. Do not create a new project. Production custom aliases should be checked after each deployment.

The initial separation does not deploy anything. The repository is Meridian-Verc on GitHub. Pushing does not deploy the site. baseline.json records the starting public files.

## Verification
Run npm test for build and integration endpoint checks. See TEST-RESULTS.md for the completed local browser checks.

Public project domain: https://meridianlead.vercel.app (added to the existing release without deploying new code).

Pricing lives in public/pricing.html; the homepage only shows a summary, so update prices in both. The list at the top of public/reviews.js holds sample testimonials, and the page says so. Replace them with real client reviews and then remove that note.
