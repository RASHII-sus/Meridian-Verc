# Meridian vercel website

Independent static website. Edit public/ as the authoritative codebase. All pages, styles, scripts and assets are private copies of the current baseline. No shared folders or dependencies on the sibling website or CRM source.

- Build: npm run build (only this project's dist/)
- Preview: npm run preview — http://127.0.0.1:4181
- Local inquiry requests target the local Firestore emulator on port 18887, never production. Without the emulator submissions fail safely.
- Production inquiry endpoint remains the existing meridian-518118 Firestore inbox; the private CRM imports it as before. No credentials are stored here. Both sites intentionally share this backend contract.
- Existing Firebase canonical URLs are preserved pending an SEO decision.

## Template reference
reference/templates preserves the older generation inputs. They may predate later direct edits. npm run generate:reference writes only generated-review/, NEVER public/ or dist/. Review and selectively copy changes; do not replace the baseline blindly.

## Deployment — only after explicit approval
This checkout is locally linked to the existing solo-575d/meridianleads project. Run npx vercel deploy --prod from THIS directory after building and testing. Do not create a new project. Production custom aliases should be checked after each deployment.

The initial separation does not deploy anything. The repository has no remote or automatic deployment workflow. baseline.json records the starting public files.

## Verification
Run npm test for build and integration endpoint checks. See TEST-RESULTS.md for the completed local browser checks.

Public project domain: https://meridianlead.vercel.app (added to the existing release without deploying new code). Previous address remains available.
