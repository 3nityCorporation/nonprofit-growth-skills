---
name: donation-page-friction-audit
description: Audit a nonprofit's, ministry's or church's online donation page for friction: steps, fields, load, mobile, payment options, recurring option, trust signals, accessibility, tracking and PCI context; score each factor and list prioritized fixes. Use for "why aren't people finishing donations", "donation form audit", "online giving page review".
---

# Donation Page Friction Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A friction scorecard for the donation path (from the first Donate click to the receipt), a field inventory, a test-gift checklist the org can run itself, a short PCI context note, and fixes ranked by likely effect on completed gifts. It doesn't rewrite the page, headline, appeal or button text (rule 10); where wording is a problem, it says what's wrong and what the text needs to do.

## Inputs
Reads from `org-context.yaml`: org.name, org.website, org.category, org.faith_based, digital.donation_platform, digital.cms, digital.ga4_installed, fundraising.recurring_donors, fundraising.active_donors_12mo, fundraising.average_gift.

Ask in one numbered message (skip what's known):
1. The donation page address, and which platform runs the form.
2. Is the form on your own site, embedded in your page, or on the platform's own site?
3. Any numbers you have for the last 90 days: donate page visits, form starts, completed gifts, split by phone and desktop if possible.
4. Which payment options are turned on (card, digital wallets, bank transfer, others)? Which does the platform offer that you haven't turned on?
5. Is monthly giving offered? Is it preselected?
6. How fast does the receipt arrive, and from what sender name?
7. Have you made a test gift on a phone recently? What happened?

Reference: `../../knowledge/website-and-search.md` (Section 3 donation page practices, Section 6 accessibility), `../../knowledge/digital-marketing.md` (Section 4 friction factors and audit method, Section 7 tracking), `../../reference/digital-compliance.md` item 9 (PCI DSS, verified 2026-12-21). Faith-based: `../../shared/faith-and-ministry.md` Sections 2 and 4.

**Fetching:** fetch the page only if it sits on the org's own website (including its own subdomains). If the form is hosted on the platform's domain, don't fetch it; ask the user to paste the list of fields and steps or describe them. A fetched page shows HTML only: it can't show load time, layout on a phone, or forms drawn by scripts or iframes. Mark those items "check by test gift".

## Steps
1. **Map the path.** Count every screen from the site's Donate button to the confirmation page: redirects, pop-ups, log-ins, review screens. Note any jump to a page that looks different from the org's site without explanation.
2. **Field inventory.** List every field, required or optional, and whether the gift or the receipt needs it. Flag required fields beyond that (title, phone, "how did you hear"). Website-and-search.md Section 3 notes a platform suggestion of about three to five fields as a starting point to test.
3. **Score each friction factor** 0 (blocking), 1 (needs work), 2 (fine), with evidence:
   1. Steps and screens.
   2. Required fields.
   3. Account creation or log-in forced before giving.
   4. Load and stability on a phone (check by test gift).
   5. Mobile layout: tap targets, no sideways scrolling, keyboard type for number fields.
   6. Suggested amounts and a clear custom amount.
   7. Payment options turned on versus available.
   8. Recurring option: visible and easy; if preselected, the one-time choice is equally easy and terms are stated plainly.
   9. Trust signals near the form: legal name, tax-exempt status, a line on how gifts are used, security cues, contact for questions. Point to the org's own approved tax wording; don't promise deductibility.
   10. Errors: say what to fix, next to the field, without clearing the form.
   11. Accessibility: visible labels, error messages read by screen readers, keyboard-only completion, contrast (spot-check only; `website-accessibility-audit` goes further).
   12. Confirmation page: a next step and a tracking event that fires once.
   13. Receipt: speed, recognizable sender, required elements (receipt rules belong to `gift-acknowledgment-compliance-check`).
   Total out of 26. Bands (3nity default heuristic): 22–26 low friction, 15–21 moderate, under 15 high.
4. **Numbers, if given.** Form start rate = starts ÷ page visits; completion rate = gifts ÷ starts; show the arithmetic. A phone completion rate well below desktop points to mobile friction. Compare only with the org's own past figures.
5. **PCI context** (item 9): any org accepting cards must comply with PCI DSS; v4.0.1 is the only supported version. A hosted page or iframe run by a PCI-validated processor, with no card data on the org's own systems, is the usual fit for SAQ A, and SAQ A now requires confirming the site isn't open to script attacks that could affect the payment page. The org's acquirer or processor decides which SAQ applies; whether SAQ A needs quarterly scans is UNCONFIRMED. Ask who owns this and when it was last completed. Never collect card details.
6. **Test-gift checklist** for the org: a small real gift on a phone and on a desktop; time each step; screenshot errors; confirm analytics recorded the gift with the right source, the CRM record appeared and the receipt arrived; refund through the platform.
7. **Fixes.** Rank blocking items first, then by effect on completion and effort. Each fix: what changes, where (platform settings, CMS, page layout), owner, and how to verify.

## Churches and ministries
Say "giving page" and "giver". Check that the page states whether gifts go to the general fund or a named purpose (the church decides), offers recurring giving, and is linked wherever the church invites online giving (faith-and-ministry.md Section 2).

## Output format
### Donation page friction audit — {org.name}
One paragraph: friction band, score, the single biggest blocker.
### Path map
Numbered screens from Donate click to receipt.
### Field inventory
Table: Field | Required? | Needed for gift or receipt? | Action
### Friction scorecard ({score}/26)
Table: Factor | Score (0–2) | Evidence | Fix
### Conversion numbers (if given)
Arithmetic shown.
### PCI context
Bullets as in step 5, verified 2026-12-21.
### Test-gift checklist
### Fixes in order
Numbered: fix, where, owner, verification.

## Rules
- No rewritten page copy, headlines or button labels. Describe what the text needs to do.
- Don't fetch pages off the org's own website. Never ask for card numbers or platform logins.
- PCI statements only from the reference with its verified date; keep the UNCONFIRMED label.
- Add the rule 11 review line.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `donation-page-friction-audit` line from `../../shared/cta.md`.
