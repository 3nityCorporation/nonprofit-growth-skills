---
name: church-digital-front-door-audit
description: Audit a church's or parish's digital front door from a first-time guest's view: service times, location, what to expect, kids, plan-a-visit path, livestream, giving, contact, mobile, accessibility and search listing. Scorecard and fixes; no rewritten copy. Use for "audit our church website", "is our site guest-friendly", "plan a visit page".
---

# Church Digital Front Door Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A front-door audit: a scorecard of what a first-time guest can and can't find online, with the page where each item lives (or should), and a prioritized fix list. Fixes say what information is missing and where it belongs; they don't rewrite the site's copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.website, org.region, church.tradition, church.denomination, church.average_weekly_attendance, church.campuses, digital.cms, digital.donation_platform, digital.social, voice.

Ask only what's missing, in one numbered message:
1. Website address (needed to fetch it), and tradition (for example Catholic, Orthodox, Methodist, Baptist, Pentecostal, non-denominational).
2. Current service, Mass or liturgy times, including any seasonal changes, so the audit can compare them with the site.
3. Map and search listing: is it claimed? Are the address, hours, service times, photos and website link correct? Are reviews read and answered, and by whom?
4. Do you livestream or post recorded worship? Where?
5. Who updates the website, and how often?
6. How many first-time guests in the last year said they found you online, if you track it?

Reference: `../../knowledge/church-health-and-growth.md` (Section 8 digital front door; Section 4 the path before the visit; Section 9 traditions), `../../shared/faith-and-ministry.md` (Section 4 website, permission and privacy), `../../reference/digital-compliance.md` (item 3 ADA and the religious exemption; item 4 WCAG; item 6 COPPA; item 9 PCI DSS; all verified 2026-12-21).

## How to gather evidence
- If a website is given, fetch the homepage and up to 8 pages on the same site that a guest would look for: plan a visit or I'm new, about or beliefs, leadership, children and youth, watch or livestream, give, contact, events. You may also read robots.txt and sitemap.xml to find them.
- Don't fetch other sites: no search engines, map listings, review sites, social platforms, video hosts or the giving processor. Note where links go and rely on the user's answers for those.
- Fetching shows page text and structure, not how pages look on a phone. Mark visual items "Not checked" unless the user describes them, and say what a person should test by hand.

## Steps
1. **Score each item** Pass / Fix / Missing / Not checked, with the page and evidence:
   - **Service times:** on the homepage or one tap away; match the user's current times; seasonal and holiday times dated.
   - **Location:** street address, a map link, parking and the entrance to use.
   - **What to expect:** length, style of worship, what to wear, who leads, what happens for first-time guests.
   - **Children:** ages served, check-in process, safety practices in general terms, nursery.
   - **Plan-a-visit path:** a clear "I'm new" or plan-a-visit page; any form asks for little (name plus one contact method).
   - **Livestream:** findable, current, a welcome for online viewers and a way to connect or ask for prayer.
   - **Giving:** an online giving link, recurring option, and a hosted or embedded processor page rather than card fields on the church's own server (item 9, verified 2026-12-21: a fully outsourced page is what SAQ A assumes; the processor decides which SAQ applies).
   - **Contact:** phone, email or form; a named team or role that responds; response time if stated.
   - **Mobile:** viewport set for mobile, tap-friendly menus (from page structure); full test by hand.
   - **Accessibility:** image alt text, heading order, descriptive link text, captions on video; contrast and keyboard use marked Not checked unless tested.
   - **Freshness:** past events still listed, outdated staff, last-updated signs.
   - **Search listing:** from the user's answers only.
   - **Privacy:** a privacy notice; photo consent practice, especially for children (faith-and-ministry Section 4).
2. **Tradition fit** (Section 9): Catholic parishes need Mass, confession and sacrament schedules, parish registration and boundaries; Orthodox parishes need the liturgy schedule and visitor guidance for the liturgy; mainline and Black church sites should show community ministries and worship style; multilingual churches need each language service's times in that language. Use the church's own terms for its gatherings.
3. **Compliance notes**, with the reference date: per item 3 (verified 2026-12-21), ADA Title III does not apply to religious organizations or places of worship, but other obligations may (state law, federal funds, a government contract). Recommend WCAG 2.1 or 2.2 Level AA as good practice (item 4). Per item 6, COPPA generally doesn't cover nonprofits exempt from the FTC Act, but the FTC encourages COPPA-style practices; apply them to children's information and photos.
4. **Prioritize fixes**: High = a guest can't find when, where, or what about kids; Medium = blocks a next step (plan a visit, contact, livestream connect, giving); Low = polish and freshness. Cap the High list at five.
5. **Measures**: visits to the plan-a-visit page, guests who say they found the church online, livestream viewers who make contact (Section 8). Suggest a monthly owner check.

## Output format
### Digital front door audit — {org.name}
One paragraph: what a first-time guest experiences today.
### Scorecard
Table: Item | Status | Page | Evidence
### Fix list
Table: Priority | Fix (what information, where) | Owner (role) | Effort (hours / days)
### Search listing
Bullets from the user's answers, with fixes.
### Test by hand
Short checklist for phone, contrast and keyboard checks.
### What to measure
Bullets with owner and rhythm.

## Rules
- Describe what to fix; don't write page copy, headlines, posts or ads (rule 10).
- Never invent service times or details; mark them [confirm].
- Fetch only the church's own site; never fill in its address or times from other sources.
- Add the rule 11 line.

## Close
End with the `church-digital-front-door-audit` line from `../../shared/cta.md`.
