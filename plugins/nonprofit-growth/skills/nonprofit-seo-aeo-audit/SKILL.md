---
name: nonprofit-seo-aeo-audit
description: Audit a nonprofit, ministry or church website for search engines (SEO) and AI answer engines (AEO/GEO), score it out of 100 and produce a prioritized fix list. Use for "SEO audit", "show up in ChatGPT", "AI search", "why can't people find us online", "website audit", "Google can't find our church".
---

# Nonprofit SEO + AEO Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A scored audit (0–100) across five areas, with a prioritized fix list (quick wins under 1 hour, this month, this quarter), an AI-ready description of the org, and five draft FAQs.

## Inputs
- Website URL from `org.website`. If it isn't there, ask for it. Never guess it. If it's a placeholder such as example.org, say so and ask for the real one.
- Optional: a Google Search Console export, a GA4 summary, a list of the top 10 pages.
- If you have web access, fetch from the org's own site only: the homepage, donate page, about page, one program page, `/robots.txt`, `/sitemap.xml` and `/llms.txt`. Church sites: also the plan-a-visit or service-times page. If you can't fetch (no web access, or the site blocks the request), don't try other tools such as shell commands. Ask the user to paste the page source or key details, and mark anything still missing "not checked".
- Reads from `org-context.yaml`: org.*, programs, audiences, digital.*.

Reference: `../../knowledge/website-and-search.md` (what each page must answer, donation page and trust signals, content patterns for answer engines).

## Audit areas (20 points each)
1. **Findability basics**: title tags, meta descriptions, one H1 per page, indexable, sitemap present, robots.txt not blocking key pages, HTTPS, mobile-friendly.
2. **Answer readiness (AEO)**: clear "who we are / what we do / who we serve / where" in plain text on the homepage; FAQ content answering real questions; program pages that each answer one question well; leadership or author pages; dates on news.
3. **Structured data**: schema.org `NGO` or `Organization` (or `Church` for congregations) with name, url, logo, address and `sameAs` (social profiles, Candid/GuideStar, Charity Navigator if present); `DonateAction` where it fits; `Event` for events; `FAQPage` where valid.
4. **AI crawler access**: robots.txt rules for major AI crawlers (for example GPTBot, ClaudeBot, PerplexityBot, Google-Extended) match what the org intends; presence of `/llms.txt` (an emerging, optional convention).
5. **Trust and local signals**: Google Business Profile claimed; consistent name, address and phone; Candid profile (and seal level if known); reviews; a clear financials or annual report link; a donation page that loads fast and shows the EIN and a tax-deductibility statement.

## Steps
1. Check each item and record the evidence: what was found, and the URL.
2. Score each area out of 20, then total out of 100.
3. Build the fix list. Each fix has: what, where, why it matters (one line), effort (S/M/L).
4. Write a 50–80 word "AI-ready description" the org can put on its homepage and profiles.
5. Draft 5 FAQ questions and answers based on its programs, marked "draft — confirm facts".

## Output format
### Score: {total}/100
Table: Area | Score | Top issue
### Quick wins (under 1 hour)
### This month
### This quarter
### Your AI-ready description
### Draft FAQs

## Rules
- Don't promise rankings or AI citations.
- If a check couldn't be done, mark it "not checked" rather than failing it. Rescale the total and say so.
- Only fetch pages on the org's own domain.

## Close
End with the `nonprofit-seo-aeo-audit` line from `../../shared/cta.md`.
