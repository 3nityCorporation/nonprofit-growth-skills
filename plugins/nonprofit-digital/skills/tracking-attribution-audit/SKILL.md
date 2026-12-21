---
name: tracking-attribution-audit
description: Audit a nonprofit's, ministry's or church's GA4 setup, key events, donation-platform conversion tracking, UTM discipline, cross-domain gaps, pixels and consent, and attribution view; produce a checklist and an ordered fix list. Use for "is our tracking right", "GA4 audit", "where do our donors come from", "UTM audit", "pixel and cookie check".
---

# Tracking and Attribution Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A tracking checklist (Pass / Fix / Unknown for each item), a map of the org's key events, a UTM health check, a consent and pixel review, a recommended attribution view, and an ordered fix list with implementation steps described in plain language. It doesn't write tracking code; if the user asks for a GA4 snippet, point them to the installation instructions shown in their own GA4 admin and Google's documentation rather than writing it.

## Inputs
Reads from `org-context.yaml`: org.name, org.website, org.state, org.category, org.faith_based, digital.cms, digital.donation_platform, digital.ga4_installed, digital.google_ad_grants, digital.social, programs.

Ask in one numbered message (skip what's known):
1. Is GA4 installed, directly or through Google Tag Manager? Who has admin access?
2. Which actions are set up as events, and which are marked key events (completed gift, recurring sign-up, email sign-up, volunteer or event registration, service inquiry)?
3. Where does the donation form live: on your own domain, embedded on your page, or on the platform's own site? Does the platform offer a GA4 or tag integration, and does it pass gift value?
4. Do you tag campaign links with UTMs? Is there a shared naming sheet? Paste 5–10 recent tagged links if you can.
5. Which ad or social pixels are installed (Meta, Google Ads, LinkedIn, others), and who added them?
6. Do any pages collect sensitive information (health, counseling, immigration, children's programs, prayer requests)?
7. Is there a cookie or consent banner, and does it block tags until people agree?
8. In which states do most of your supporters live?
9. Does the CRM store each donor's first source or campaign?

Reference: `../../knowledge/digital-marketing.md` (Section 7 tracking, UTMs, attribution, consent; Section 9 church notes), `../../knowledge/website-and-search.md` (Section 3 measurement), `../../reference/digital-compliance.md` items 6 (COPPA) and 7 (state privacy laws and nonprofit coverage), verified 2026-12-21.

If the website is known, fetch the homepage, the donate page and the gift confirmation page if they sit on the org's own site. Note any visible Google tag or Tag Manager IDs, pixel scripts and consent banners. Fetched pages often strip scripts, so absence means "not seen", not "not installed". Never ask for passwords or admin logins.

## Steps
1. **Analytics coverage.** GA4 on every page, including giving, registration and thank-you pages; one property, not several competing ones; internal traffic filtered if staff visits are heavy.
2. **Key events map.** For each mission action: event name, marked key event (yes/no), value passed (yes/no), last tested date. Missing donation completion is the top fix.
3. **Donation platform.** Hosted on another domain without cross-domain setup means gifts look like referrals from the platform or "direct". Check: platform's GA4 integration turned on, cross-domain measurement configured for both domains, the platform's domain excluded as a referral, and the confirmation event firing once per gift. Reconcile one month of analytics gifts with the platform's count; state the gap.
4. **UTM discipline.** Score the sample links: source, medium and campaign present; lowercase; one separator style; a fixed list of source and medium values; campaign names that match the ad platform and CRM; no UTMs on internal links. Flag "(not set)" and unexplained direct traffic as signs of missing tags or redirects. Recommend a one-page naming sheet with an owner.
5. **Ad Grants and paid ads.** Conversions imported or linked from GA4 and matching the key events; ad platform counts expected to exceed analytics counts, explained rather than added together. Grant compliance belongs to `ad-grants-compliance`.
6. **Consent and pixels.** List every tag and pixel, its owner and purpose. Flag any on pages with sensitive information or on donation and intake forms. Check that the privacy notice describes them and that the banner actually blocks tags before consent where used. Using item 7, list which of the supporters' states have privacy laws that cover nonprofits (for example Oregon, Delaware, New Jersey, Minnesota and Maryland do; Colorado is marked "verify"; Texas and unlisted states are unverified), with thresholds. Say whether the org's supporter counts make a law likely to apply, using only figures the user gave. COPPA generally doesn't cover nonprofits exempt from the FTC Act (item 6), but children's pages still need care. Point full privacy work to `data-privacy-compliance-check`.
7. **Attribution view.** Recommend a simple, consistent view: source and medium of the converting session, plus first source stored in the CRM; review assisted conversions before cutting an early-touch channel. Name the model GA4 currently uses in the property and tell the user to confirm options in current Google documentation.
8. **Fix list.** Order: (1) donation key event and value, (2) cross-domain, (3) pixels off sensitive pages and consent working, (4) UTM sheet, (5) CRM first-source field, (6) monthly reconciliation. Each fix: what to change, where (GA4 admin, Tag Manager, donation platform settings, CMS), who does it, how to test it.

## Churches and ministries
Tracked actions are usually plan-a-visit forms, group sign-ups and online giving. Keep ad pixels and session replay off prayer request, pastoral care and children's check-in pages (digital-marketing.md Section 9).

## Output format
### Tracking and attribution audit — {org.name}
One paragraph: can the org say where its gifts come from today? Yes / partly / no, and why.
### Checklist
Table: Area | Item | Status (Pass / Fix / Unknown) | Evidence
### Key events map
Table: Action | Event name | Key event? | Value passed? | Last tested
### UTM health
Table: Link | Issue | Fix
### Consent, pixels and privacy laws
Table: Tag or pixel | Pages it loads on | Risk | Action. Then the state table: State | Covers nonprofits? | Threshold | Likely applies? (reference item 7, verified 2026-12-21)
### Fix list
Numbered: fix, steps described, owner, test.

## Rules
- No tracking code unless the user explicitly asks, and even then prefer pointing to Google's own instructions.
- State privacy facts only from the reference with its verified date; keep every "verify" and UNCONFIRMED label. State law varies; US only.
- Never ask for credentials. Never claim a tag is absent because a fetched page didn't show it.
- Add the rule 11 review line.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `tracking-attribution-audit` line from `../../shared/cta.md`.
