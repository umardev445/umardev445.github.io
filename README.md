# EduScholarix — GitHub Pages website (V2, 25 Dec 2026)

Static website (HTML/CSS/JS, no build step). V2 professional design system
(sticky header, navy/blue/teal), competitor-informed features: key-facts
boxes, table of contents, related guides, letter-grade + cumulative GPA,
copy/print results. Content per EduScholarix Master Brief: scholarships +
student calculators, English + Spanish. SEO: sitemap.xml (lastmod+hreflang),
robots.txt, llms.txt, manifest, canonical/hreflang/OG/JSON-LD.

## Deploy on GitHub Pages (5 minutes)
1. Create a new GitHub repository (e.g. `eduscholarix`).
2. Upload **the contents of this ZIP** (index.html must be at repo root).
3. Repo → Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
4. Site goes live at `https://<username>.github.io/<repo>/`.

## Custom domain eduscholarix.com
1. In repo Settings → Pages → Custom domain: enter `eduscholarix.com` (GitHub creates the CNAME file).
2. At your DNS provider add A records for `@` → 185.199.108.153, 185.199.109.153,
   185.199.110.153, 185.199.111.153 and a CNAME `www` → `<username>.github.io`.
3. Tick "Enforce HTTPS" once the certificate is issued.
Canonical URLs, sitemap and robots.txt already use https://eduscholarix.com.

## After launch
- Google Search Console: add the domain property, submit `https://eduscholarix.com/sitemap.xml`.
- Add a real contact email on the Contact page before applying for AdSense.
- Scholarship pages intentionally avoid hard deadlines (they change yearly) and link
  to official sources; verify the current cycle before promoting a specific intake.

## Structure
- `/` English home, `/es/` Spanish home
- `/tools/` + `/es/calculadoras/` — 5 working calculators each (attendance, grade,
  final grade, weighted average, GPA), all client-side, nothing stored
- `/scholarships/`, `/study-abroad/`, `/es/becas/` — 10 guides total
- Trust pages (About, Contact, Editorial Policy, Privacy, Terms, Disclaimer,
  Corrections) in both languages, search pages, 404, sitemap.xml, robots.txt
- SEO: unique titles/descriptions, canonicals, reciprocal hreflang EN/ES,
  Open Graph, Organization/WebSite/WebApplication/Article/Breadcrumb JSON-LD

## QA performed
- 44 HTML pages, 0 broken internal links, 0 duplicate titles
- Calculator acceptance tests: attendance 32/40 @75% = 80% + 2 misses;
  grade 45/50 = 90%; final 80→90 @40% = 105% (flagged impossible);
  weighted 80@30 + 90@70 = 87; GPA 3.0×3 + 4.0×1 = 3.25
- JS syntax checked; images optimised (~50 KB WebP each)
