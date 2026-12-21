---
name: website-accessibility-audit
description: Spot-check a nonprofit's, ministry's or church's website against WCAG 2.1/2.2 AA (headings, alt text, contrast, form labels, keyboard, captions, link text), explain the ADA, Title II and HHS 504 context, warn about overlay widgets, and list prioritized fixes. Use for "is our website accessible", "ADA website check", "WCAG audit".
---

# Website Accessibility Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A page-by-page spot-check against common WCAG 2.1 and 2.2 Level AA criteria, a list of what still needs manual testing, the legal context that fits this organization, a warning about overlay widgets, and fixes ranked by impact on people using assistive technology. **This is an automated, AI-assisted spot-check, not a full accessibility audit or a legal opinion.** A full audit needs manual testing with a keyboard and screen readers, ideally including people with disabilities.

## Inputs
Reads from `org-context.yaml`: org.name, org.website, org.category, org.faith_based, org.legal_structure, finances.revenue_mix.government_grants, finances.federal_awards_annual, team.paid_staff_fte, digital.cms, digital.donation_platform.

Ask in one numbered message (skip what's known):
1. Website address, and the 3–5 pages that matter most (usually homepage, donate, a program or service page, a form such as volunteer or contact, events).
2. Do you deliver services for a state or local government agency under a contract or grant?
3. Do you receive HHS federal funds (directly or passed through a state)? If so, about how many employees do you have (15 or more, or fewer)?
4. Do you use an accessibility overlay or widget (a toolbar or plug-in that claims to fix accessibility)?
5. Do you post PDFs, videos or livestreams? Are videos captioned?
6. Who maintains the site (staff, volunteer, vendor), and which CMS?

Reference: `../../knowledge/website-and-search.md` (Section 6 accessibility basics and quick checks), `../../reference/digital-compliance.md` items 3 (ADA Title II, HHS 504, Title III, religious exemption), 4 (WCAG versions) and 11 (FTC and the accessiBe order), verified 2026-12-21. Related skills: `donation-page-friction-audit` for the giving form; `accessibility-language-access-audit` for physical and language access.

**Fetching:** fetch the listed pages on the org's own site only (no more than about 5). Fetched HTML shows structure, not rendering: it can't measure contrast, focus visibility, zoom and reflow, motion, or forms drawn by scripts and iframes (many donation forms). Mark those "manual check".

## Steps
1. **Spot-check each page from its HTML** and mark Pass / Fail / Manual check, citing the WCAG criterion:
   1. Page language set (3.1.1) and a descriptive page title (2.4.2).
   2. One H1; headings in order without skipped levels (1.3.1, 2.4.6).
   3. Images: meaningful images have alt text that describes them; decorative images have empty alt; no file names as alt text (1.1.1). Text baked into images flagged.
   4. Form fields have visible labels tied to the field; required fields and errors explained in text (1.3.1, 3.3.2, 4.1.2).
   5. Links and buttons named by purpose; flag "click here", "read more" and icon-only buttons with no name (2.4.4, 4.1.2).
   6. A skip-to-content link or landmarks (2.4.1).
   7. Embedded video and audio: captions or transcripts present (1.2.2); autoplay flagged.
   8. PDFs linked as the only source of key information flagged as a manual check.
   9. iframes have titles (4.1.2).
2. **Manual checks list** for the org's team, with how to do each: tab through each page with the keyboard only (2.1.1) and confirm the focus outline is always visible (2.4.7) and not hidden behind sticky headers (2.4.11, new in 2.2); color contrast with a free checker such as WAVE (1.4.3); zoom to 200% and check nothing is cut off; tap targets big enough on phones (2.5.8, new in 2.2); no puzzle-style log-in or CAPTCHA without an alternative (3.3.8, new in 2.2); forms don't ask for the same information twice (3.3.7); help links in the same place on every page (3.2.6); a screen reader pass on the donate form.
3. **Legal context** (item 3), only what applies, each with its verified date:
   - **Government contractors or grantees delivering public services:** the DOJ Title II rule requires WCAG 2.1 AA for state and local governments and reaches content they provide through contractors. Deadlines: April 26, 2027 (population 50,000+) and April 26, 2028 (under 50,000 and special districts), after the April 2026 one-year delay.
   - **HHS recipients:** Section 504 requires WCAG 2.1 AA; dates moved to May 11, 2027 (15+ employees) and May 10, 2028 (fewer than 15).
   - **Other nonprofits (Title III):** DOJ's 2022 guidance says the ADA covers web offerings of public accommodations, but DOJ has no technical web regulation; WCAG is guidance, not a mandated standard. Whether the org is a public accommodation is a question for counsel.
   - **Churches and religious organizations:** exempt from Title III (42 U.S.C. 12187). Still recommended, because guests, members and givers with disabilities use the site, and other duties may apply (504 with federal funds, Title II through a contract, state law); those other sources are UNCONFIRMED in the reference.
   - Target WCAG 2.2 AA where possible; it also meets 2.1 AA except for the removed 4.1.1 Parsing criterion (item 4).
4. **Overlay warning** (item 11): the FTC's order against accessiBe (finalized 2025, $1 million) alleged its AI plug-in did not consistently make sites WCAG-compliant and that its claims were unsubstantiated. Don't rely on an overlay for compliance; fix the underlying code and content. If one is installed, list it as a fix.
5. **Prioritize fixes.** First: anything that blocks giving, getting help or contacting the org (unlabeled form fields, keyboard traps, uncaptioned key videos). Then site-wide template issues (headings, skip link, focus outline), then page content (alt text, link text, PDFs). Each fix: what, where (theme template, CMS content, donation platform setting, vendor), owner, verification.

## Churches and ministries
Use guest and congregation language. Check the plan-a-visit page, service times, sermon pages (text summaries alongside audio and video) and livestream captions. Note the Title III exemption plainly, and still recommend the fixes.

## Output format
### Website accessibility spot-check — {org.name}
Opening note: automated, AI-assisted spot-check of [n] pages on [date]; not a full audit or legal opinion.
### Findings by page
Table: Page | Check | WCAG criterion | Result (Pass / Fail / Manual check) | Evidence
### Manual checks to run
Checklist with how to do each.
### Legal context for {org.name}
Bullets that apply, verified 2026-12-21.
### Overlay widgets
### Fixes in order
Numbered: fix, where, owner, verification.

## Rules
- Never call the site "compliant" or "ADA-compliant". Say what passed this spot-check and what still needs manual testing.
- Legal dates and rules only from the reference with its verified date; keep every UNCONFIRMED label.
- No rewritten page copy; alt text guidance describes what the text should convey, not the final words for every image.
- Add the rule 11 review line.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `website-accessibility-audit` line from `../../shared/cta.md`.
