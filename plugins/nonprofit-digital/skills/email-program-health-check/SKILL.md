---
name: email-program-health-check
description: Check a nonprofit's, ministry's or church's email program: list growth and churn, deliverability (SPF, DKIM, DMARC, one-click unsubscribe, spam rate), engagement, segmentation, cadence and CAN-SPAM practice; produce a scorecard and fixes. Use for "is our email healthy", "why are emails going to spam", "email list audit", "Gmail sender rules".
---

# Email Program Health Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
An email scorecard across six areas, list growth and engagement worked out from the user's numbers, a deliverability and compliance checklist against the dated sender rules, and an ordered fix list. It doesn't write emails, subject lines, newsletters or sequences (rule 10); where a series is missing, it describes the series (purpose, audience, number of messages, trigger).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, fundraising.email_list_size, fundraising.active_donors_12mo, fundraising.recurring_donors, digital.cms, digital.donation_platform, team.marketing_staff_fte.

Ask in one numbered message (skip what's known):
1. Email tool, and the domain you send from (for example, news@ your domain or a shared tool address)?
2. Subscribers now and 12 months ago; new subscribers in the last 12 months and where they came from (site form, donation, event, imported list).
3. Unsubscribes, hard bounces and spam complaints in the last 12 months, or the last 3 sends.
4. Roughly how many messages a day do you send to Gmail addresses at peak (for example, a year-end send)?
5. Has anyone confirmed SPF, DKIM and DMARC for your sending domain? Is one-click unsubscribe turned on?
6. For the last 5–10 sends: recipients, clicks, unsubscribes and any gifts or sign-ups.
7. Which segments can you send to (donors, monthly donors, volunteers, lapsed, event attendees)? Do new subscribers get a welcome series, and do donors get a thank-you path?
8. How often do you send, and has anything you send included tickets, merchandise or paid services?

Reference: `../../knowledge/digital-marketing.md` (Section 5 email health; Section 8 benchmarks), `../../reference/digital-compliance.md` items 1 (CAN-SPAM) and 10 (Gmail and Yahoo sender rules), verified 2026-12-21. Faith-based: `../../shared/faith-and-ministry.md` Section 4 (permission and privacy).

## Steps
1. **List growth** (show arithmetic): net growth = subscribers now − subscribers 12 months ago; gross additions; estimated loss = additions − net growth. Name the top sign-up sources. Flag imported or purchased lists as a deliverability and trust risk. Note that digital-marketing.md cites a dated 2010 guide for natural list loss; use it as context only.
2. **Deliverability.** Check each item and mark Pass / Fix / Unknown:
   1. SPF or DKIM in place (all senders); both SPF and DKIM plus DMARC (p=none acceptable) aligned with the From domain for bulk senders.
   2. Bulk-sender status: Google treats senders of more than 5,000 messages a day to personal Gmail accounts as bulk senders, permanently once reached. Use the user's peak figure; if unknown, assume a year-end send could cross it.
   3. One-click unsubscribe header plus a visible unsubscribe link in the body (bulk senders).
   4. Spam complaint rate: Google and Yahoo require below 0.3%; Google recommends under 0.10%. Compute complaints ÷ delivered if given.
   5. Unsubscribes honored fast: Google recommends within 48 hours, Yahoo requires 2 days, CAN-SPAM allows 10 business days. Aim for the fastest.
   6. Sending from the org's own domain rather than a free mailbox address; recognizable sender name.
   7. Hard bounces removed; a sunset or re-engagement rule for people inactive for a set period (3nity practice note).
   These are mailbox-provider policies, not laws, but they decide delivery.
3. **Engagement** (arithmetic per send): click rate = clicks ÷ delivered; unsubscribe rate = unsubscribes ÷ delivered; conversions per send. Weight clicks and conversions over opens, because privacy features inflate opens. Compare sends with each other and with last year; flag an unsubscribe spike after a send as a frequency or fit signal. No industry rates unless the user supplies a dated, cited figure.
4. **Segmentation and journeys.** Check: donors excluded from the general appeal the week after giving; monthly donors get their own track; welcome series for new subscribers; thank-you path for first-time donors; lapsed-supporter path. Each missing one is a fix.
5. **Cadence.** Sends per month by segment; note gaps longer than the org's own promised schedule and bursts without suppression of recent givers.
6. **CAN-SPAM practice** (item 1): covers commercial messages, judged by primary purpose. **UNCONFIRMED:** whether pure donation appeals or newsletters count as commercial; the reference found no explicit FTC statement. Emails selling tickets, merchandise or paid services are likely covered. Recommend meeting the requirements on every bulk email: accurate header and From details, honest subject lines, a valid postal address, a working opt-out for at least 30 days, opt-outs honored within 10 business days without fees or extra information, and oversight of anyone sending for the org. Penalty figure per the reference (FTC guide, adjusted yearly).
7. **Score each area 1–4** (3nity default heuristic, maturity scale in `../../shared/benchmarks.yaml` → `org_health.maturity_levels`): list growth, deliverability, engagement, segmentation and journeys, cadence, compliance.
8. **Fixes.** Deliverability blockers first (authentication, one-click unsubscribe, complaint rate), then compliance, then journeys and segmentation. Each fix: what, where (DNS, email tool settings, CRM), owner, verification.

## Output format
### Email program health check — {org.name}
One paragraph: overall state and the biggest risk to delivery.
### Scorecard
Table: Area | Score (1–4) | Evidence | Fix
### List and engagement numbers
Arithmetic shown.
### Deliverability and compliance checklist
Table: Item | Rule (reference item, verified 2026-12-21) | Status | Fix
### Missing journeys (described)
Table: Journey | Purpose | Audience | Trigger | Messages
### Fixes in order

## Rules
- Sender-rule and CAN-SPAM figures only from the reference with its verified date; keep the UNCONFIRMED label on nonprofit appeals.
- Never ask for DNS, email-tool or registrar logins.
- No email copy or subject lines. Describe what's needed.
- Add the rule 11 review line.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `email-program-health-check` line from `../../shared/cta.md`.
