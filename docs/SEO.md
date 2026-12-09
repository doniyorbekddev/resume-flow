# ResumeFlow — SEO implementation report

Last updated: 2026-11-27. Scope: the public marketing site in `frontend/` plus indexing protection for the API in `backend/`.

No one can guarantee rankings. This work puts the technical foundation, crawlability and useful content in place. Rankings then depend on content quality over time, links and real user signals.

---

## 1. Initial audit (before changes)

| Area | Finding | Severity |
|---|---|---|
| Metadata | One global title/description for every page. No canonical, Open Graph, Twitter or robots tags. | High |
| Indexability | No `robots.txt` and no `sitemap.xml`. | High |
| Private pages | Dashboard, builder and auth pages had no `noindex`. The API sent no `X-Robots-Tag`. | High |
| Multilingual | Language stored only in `localStorage`, so Uzbek content had no URL and could not be indexed. `<html lang="en">` on every page. | High |
| Headings | Every resume thumbnail rendered its own `<h1>` (and Modern a nested `<main>`), so the homepage had 8 H1s and 7 extra `<main>` elements. | High |
| Content | Only 2 public pages (home, templates). No template detail pages, feature pages or guides. | High |
| Rendering | Homepage and gallery were fully client components. Collapsed FAQ answers were not in the HTML at all. | Medium |
| Fonts | Tailwind used `var(--font-inter)`, but the variable was never defined, so the site fell back to the system font. | Medium |
| Markup | `<Link><Button>` nested a `<button>` inside an `<a>` (invalid HTML). | Low |
| Structured data | None. | Medium |
| Performance | The homepage rendered and hydrated 7 full A4 resume DOM trees: Lighthouse mobile TBT 3,350 ms, performance score 57. | Medium |
| Claims | Gallery badges showed unverified "ATS 92–100%" scores. | Medium (trust) |
| Funnel | `/register?template=x` ignored the template and sent new users to the dashboard. | Low |

## 2. What was implemented

**Architecture**
- Public pages moved to `app/[lang]/…` (`/en`, `/uz`), a root layout with the correct `<html lang>`. Pages are statically generated for every published locale.
- Private pages moved to the `app/(app)` route group, a separate root layout with `noindex, nofollow`. Their URLs are unchanged (`/dashboard`, `/builder/*`, `/login`, `/register`, `/forgot-password`).
- `src/middleware.ts` redirects (307) unprefixed URLs (`/`, `/templates`, …) to the visitor's locale: saved cookie, then `Accept-Language`, then English.
- Russian is prepared but not live. See `src/i18n/config.ts` for the 3-step launch procedure. TypeScript will flag every missing `ru` string.

**Technical SEO**: `src/lib/seo.ts`, `src/lib/structured-data.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`
- `buildPageMetadata()` gives every page a unique title and description, an absolute canonical URL, hreflang for `en`/`uz` plus `x-default`, Open Graph (with locale and alternate locales), a Twitter card, and robots directives.
- `metadataBase` comes from `NEXT_PUBLIC_SITE_URL`. Canonicals never include query strings.
- `X-Robots-Tag: noindex, nofollow` is set on private routes (`next.config.ts`) and on every API response (`backend/src/app.ts`). The API host also serves a `robots.txt` that disallows everything.
- Localized Open Graph images are generated per locale (`app/[lang]/opengraph-image.tsx`). Also added: favicon (`app/icon.svg`) and web manifest.
- Search engine verification tags (Google, Yandex, Bing) and GA4 are configured only through environment variables.

**Content and on-page SEO**
- Homepage rebuilt as a server component. All copy, including every FAQ answer (native `<details>`), is in the initial HTML. Small client islands handle only the hero template switcher and auth-aware CTAs.
- 6 template detail pages × 2 languages: `/templates/{classic-cv, modern-cv, minimal-resume, executive-resume, creative-cv, ats-friendly-resume}`. Each has an overview, who it suits, design characteristics and an ATS note (all derived from how the template actually renders), how-to steps, tips, FAQs, related templates and related guides.
- 3 feature landing pages × 2 languages: `/free-cv-maker`, `/ai-resume-builder`, `/ats-resume-builder`.
- A guides section (`/guides`) with 3 original articles in English and Uzbek, Article JSON-LD, a table of contents and contextual internal links.
- Visible breadcrumbs with BreadcrumbList JSON-LD on every page below the homepage.
- The footer now links to every public page, and the navigation gains a "Guides" link.
- The language switcher is a real `hreflang` link on public pages.
- Unverified ATS percentage badges were replaced by factual "Single column / Two columns" labels.

**Accessibility and markup**: one `<h1>` per page, a skip link, `aria-pressed` filters, a valid link-styled-as-button pattern (`buttonVariants`), and resume thumbnails exposed as `role="img"` with descriptive `aria-label` and `data-nosnippet`.

**Performance**
- Inter is self-hosted via `next/font` (fixes the missing font variable, no layout shift; latin-ext and cyrillic subsets included).
- Off-screen resume previews mount only when they approach the viewport. The A4 aspect-ratio box is reserved, so CLS stays 0.
- Sample CV data is imported client-side once instead of being serialized into the page payload once per card.

**Funnel**: registering from a template page now opens the builder with that template preselected.

## 3. Keyword targeting strategy

> **Search volumes were not measured.** No keyword research tool was connected in this session. Treat the mapping below as an intent-based starting point and validate it with Google Search Console data (after launch) or a tool such as Ahrefs/Semrush before investing in new content.

| URL (per locale) | Primary intent / keywords (EN) | Uzbek keywords |
|---|---|---|
| `/` | online CV maker, online resume builder, create CV online, professional CV maker | onlayn CV yaratish, CV yaratish, rezyume yaratish, professional CV |
| `/templates` | CV templates, resume templates, free CV templates PDF, modern CV templates | CV shablonlari, rezyume shablonlari |
| `/templates/ats-friendly-resume` | ATS friendly resume template | ATS’ga mos rezyume |
| `/templates/modern-cv` etc. | "{style} CV/resume template" long tail | "{style} CV shabloni" |
| `/free-cv-maker` | free CV maker, free resume builder, download CV PDF | bepul CV yaratish |
| `/ai-resume-builder` | AI resume builder, AI CV generator, resume writing assistant | AI rezyume, AI yordamida CV |
| `/ats-resume-builder` | ATS resume builder | ATS rezyume |
| `/guides/*` | informational: "how to make an ATS-friendly resume", "CV with no experience", "professional summary" | "tajribasiz CV", "kasbiy xulosa", "ishga kirish uchun CV" |

Avoiding cannibalization: there is no separate `/cv-maker` page (the homepage owns that intent) and no `/resume-templates` page (`/templates` owns it). Each landing page targets one distinct modifier (free / AI / ATS).

## 4. URL structure

```
/                         → 307 to /en or /uz (cookie → Accept-Language → en)
/{en|uz}                  homepage
/{en|uz}/templates        template gallery
/{en|uz}/templates/{slug} 6 template pages
/{en|uz}/free-cv-maker | /ai-resume-builder | /ats-resume-builder
/{en|uz}/guides           guides hub
/{en|uz}/guides/{slug}    articles (only in locales that have a translation)
/dashboard, /builder/*, /login, /register, /forgot-password   private, noindex
/sitemap.xml, /robots.txt, /manifest.webmanifest, /icon.svg, /{lang}/opengraph-image
```

Lowercase, hyphenated, no trailing slash and no query parameters in canonicals. Slugs are English in both locales, and hreflang connects the language versions.

## 5. Technical SEO checklist (verified on a production build)

An automated crawl of all 30 sitemap URLs (`frontend/scripts/seo-audit.py`, run against `next start`) found **0 problems**:

- [x] Every URL returns 200 and its canonical equals its own absolute URL
- [x] Unique `<title>` (≤ 70 chars incl. brand) and meta description (≤ 170) on every page
- [x] Exactly one `<h1>` and one `<main>` per page, correct `<html lang>`
- [x] hreflang `en`, `uz`, `x-default` on every page, reciprocal, and identical to the sitemap alternates
- [x] Open Graph and Twitter tags (title, description, url, image) on every page
- [x] No `noindex` on public pages. `noindex` (meta + header) on `/login`, `/register`, `/forgot-password`, `/dashboard`, `/builder/*`
- [x] All JSON-LD blocks parse as valid JSON with `@context` and `@type`
- [x] 38 internal link targets checked: 0 broken, 0 orphan pages
- [x] Unknown URLs return HTTP 404 (`/en/nope`, `/en/templates/nope`, `/xx`)
- [x] `tsc --noEmit` clean, `next build` clean, backend tests 9/9 passing (including a new indexing-protection test)

## 6. Sitemap and robots.txt

- `sitemap.xml`: 30 URLs (15 pages × 2 locales), each with `xhtml:link` alternates. `lastModified` comes from each content entry's real update date, not the build time.
- `robots.txt`: allows `/`; disallows `/dashboard`, `/builder/`, `/account`, `/settings`, `/api/`; points to the sitemap.
  - `/login` and `/register` are intentionally **not** disallowed, so Google can crawl them and see their `noindex`. Blocking them would allow URL-only index entries.
  - Vercel preview deployments (`VERCEL_ENV !== production`) serve `Disallow: /`.

## 7. Structured data

| Page | Types |
|---|---|
| Homepage | Organization, WebSite, SoftwareApplication (`offers.price: 0` only while `NEXT_PUBLIC_SEO_FREE_PLAN` is not `false`) |
| Gallery | BreadcrumbList, ItemList |
| Template / landing / guides hub | BreadcrumbList |
| Articles | Article (organization author, real dates) + BreadcrumbList |

The structured data contains no ratings, reviews or awards. FAQPage was deliberately not used: Google limits FAQ rich results to authoritative government and health sites.

## 8. Performance (Lighthouse 12, mobile emulation, local production build)

| Page | Before | After |
|---|---|---|
| `/en` homepage | Perf 57 · TBT 3,350 ms | **Perf 91 · TBT 80 ms · CLS 0 · SEO 100 · A11y 96** |
| `/en/templates` | — | Perf 93 · TBT 100 ms · CLS 0 · SEO 100 |
| `/uz/templates/modern-cv` | — | Perf 91 · CLS 0 · SEO 100 |
| `/en/guides/…ats…` | — | Perf 92 · A11y 100 · SEO 100 |

The simulated (slow-4G) LCP is 3.2–3.5 s. In the observed trace, LCP equals FCP (≈165 ms), because the LCP element is the server-rendered H1. Confirm real-user LCP/INP/CLS in Search Console → Core Web Vitals after launch. The remaining accessibility deduction is low-contrast grey text inside the sample resume previews (resume design, left unchanged).

## 9. Google Search Console setup

1. Deploy with `NEXT_PUBLIC_SITE_URL=https://your-domain` (the single preferred HTTPS origin, www or non-www; redirect the other at the host/DNS).
2. In Search Console add a **Domain property** and verify through the DNS TXT record (recommended). Alternatively, use a URL-prefix property: copy only the token from the HTML-tag method into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and redeploy.
3. Open *Sitemaps* and submit `https://your-domain/sitemap.xml`.
4. Use *URL Inspection* on `/en` and `/uz` and request indexing.
5. Optional: Yandex Webmaster (relevant for Uzbekistan) via `NEXT_PUBLIC_YANDEX_VERIFICATION`, and Bing Webmaster via `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
6. GA4: set `NEXT_PUBLIC_GA_MEASUREMENT_ID`. The script loads only after the visitor accepts the consent banner.

Nothing has been verified or submitted yet. These steps require domain access.

## 10. Remaining manual tasks

- [ ] Choose the production domain and set `NEXT_PUBLIC_SITE_URL` (canonicals currently fall back to the Vercel production URL or localhost).
- [ ] Complete Search Console / Yandex / Bing verification and submit the sitemap.
- [ ] Run [Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/) on the live URLs (JSON-LD was validated locally for syntax only).
- [ ] Run PageSpeed Insights on the live domain. Monitor field Core Web Vitals.
- [ ] Configure `AI_API_KEY` in production before promoting `/ai-resume-builder`. Without it, the AI features described on that page return a "not configured" message.
- [ ] Add a privacy policy / cookie policy page and link it from the consent banner and footer.
- [ ] Have a native Uzbek editor review the Uzbek copy before launch.
- [ ] Optionally set `NEXT_PUBLIC_ORG_SAME_AS` (social profiles) and `NEXT_PUBLIC_TWITTER_HANDLE`.
- [ ] ESLint is not configured in the project (`next lint` prompts for setup). Consider adding it.

**Known limitation:** Next.js 15.5 does not server-render a `not-found` boundary that sits directly under the `[lang]` root layout. Unknown URLs correctly return **HTTP 404 + noindex**, but the localized 404 message appears after hydration. This does not affect indexing. Re-test after upgrading Next.js.

## 11. How to add content

- **Guide**: append an entry to `GUIDES` in `src/content/guides.ts` (slug, category, real dates, `copy.en` and/or `copy.uz`). Routes, sitemap, hreflang, breadcrumbs and Article JSON-LD are generated automatically. A locale without a translation is simply not published.
- **Template page**: add an entry to `TEMPLATE_PAGES` in `src/content/templates.ts`.
- **Landing page**: add to `LANDING_PAGES` and create `app/[lang]/{slug}/page.tsx` (5 lines, copy an existing one).

## 12. 90-day SEO roadmap

**Days 1–14: launch and measurement**
1. Set the domain, verify Search Console/Yandex, submit the sitemap, enable GA4.
2. Check the *Pages* report for indexing issues. Make sure private URLs show as "Excluded by noindex".
3. Native-speaker review of the Uzbek copy. Add privacy and cookie pages.

**Days 15–45: content depth (1–2 high-quality articles per week, EN + UZ)**
4. Publish the planned articles: *Best CV format for job applications*, *Common CV mistakes to avoid*, *CV vs resume: what is the difference?*, *How to create a CV for your first job*, *How to create a professional CV in 2026*.
5. Add Uzbekistan-specific guides with genuine local value, for example how to present IELTS/CEFR levels, or CVs for international vs local employers.
6. Link every new article to the matching template and feature pages.

**Days 46–75: optimize from data**
7. In Search Console, find queries with high impressions and low CTR. Rewrite those titles and descriptions.
8. Find pages ranking in positions 8–20 and expand their content or internal links.
9. Prepare the Russian locale (professional translation) if Search Console shows Russian-language demand.

**Days 76–90: authority and trust**
10. Earn links legitimately: university career centres, job boards and student communities in Uzbekistan; useful guest content. No link buying or link schemes.
11. Add real resume examples by profession (with permission or clearly fictional), so the planned "Resume examples" category is populated with substantive pages, not thin ones.
12. Re-run the audit script and Lighthouse. Compare field CWV and organic traffic against the baseline from week 2.
