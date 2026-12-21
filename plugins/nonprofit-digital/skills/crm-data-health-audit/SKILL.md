---
name: crm-data-health-audit
description: Audit a nonprofit's, ministry's or church's donor or member database from counts only: duplicates, completeness, consent fields, lapsed records, gift coding and finance reconciliation, then a hygiene routine and fix plan. Use for "clean up our CRM", "donor data quality", "database audit", "duplicate records".
---

# CRM Data Health Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A data health report: a scored table of quality measures with the arithmetic, the consent and preference gaps that create compliance or deliverability risk, gift coding problems, a weekly-to-yearly hygiene routine with owners, and a 90-day fix plan. It works from counts and aggregates only. It never needs, asks for or shows any individual's personal data.

## Privacy first
- Ask for **counts, percentages and field lists**, never names, emails, addresses or gift histories of individuals.
- If the user points to an export file (CSV or spreadsheet) in the project folder, read it to compute aggregates only. Never print, quote or summarize any row, name, email, address, phone or note. Describe duplicate patterns by type ("same email, different spelling of name"), with counts, not examples.
- Don't write any file that contains personal data. A saved report holds aggregates only.
- If the user pastes personal data anyway, don't repeat it; ask them to remove it.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, fundraising.active_donors_12mo, fundraising.donor_retention_rate, fundraising.recurring_donors, fundraising.email_list_size, digital.donation_platform, church.giving_units.

Ask in one numbered message (skip anything already answered), or offer to compute these from an export file:
1. Which system is the database, and who is its named data owner? How many people can edit records?
2. Total records; records with a gift or activity in the last 12 months; in the last 13–24 months; older.
3. How many records are likely duplicates (same email, or same name and address), if the system reports it? When were duplicates last merged?
4. Of active records, how many have: a usable email; a mailing address; a source (how they came in); a constituent type; a first-gift date?
5. Consent fields: is there an email opt-in status, do-not-contact, do-not-mail, text consent, and the date and source of consent? How many active records have each filled?
6. Gift coding: how many fund, campaign and appeal codes are in use? How many gifts in the last 12 months have no campaign or appeal code?
7. Does the gift total in the database match accounting each month? Last difference found?
8. Are departed staff and volunteers' log-ins removed? When was access last reviewed?

Reference: `../../knowledge/technology-and-security.md` §5 (measures and routines) and §9 (church notes); `../../reference/digital-compliance.md` §1 (CAN-SPAM), §2 (TCPA texts) and §10 (Gmail and Yahoo sender rules), verified 2026-12-21. If faith-based, read `../../shared/faith-and-ministry.md` and say "givers", "giving" and "households" where the org does.

## Steps
1. **Compute each measure** with the arithmetic shown (count ÷ base = %). Base for completeness and consent is active records (gift or activity in 12 months), so stale records don't hide gaps.
2. **Rate each measure** Healthy / Watch / Fix (3nity default heuristic; no sourced benchmarks exist for these, per §10 of the knowledge file):
   - Likely duplicates: ≤2% Healthy, 2–5% Watch, >5% Fix.
   - Usable email on active records: ≥80% Healthy, 60–79% Watch, <60% Fix. Same bands for source and constituent type.
   - Email opt-in status recorded on active records: 100% Healthy; anything less Fix. Consent date and source: ≥90% Healthy.
   - Gifts with no campaign or appeal code in 12 months: ≤2% Healthy, 2–10% Watch, >10% Fix.
   - Monthly reconciliation done and matched: Healthy; done with unexplained differences: Watch; not done: Fix.
   - Departed users still active: any = Fix.
3. **Lapsed records.** Report the count and share of records with a past gift but none in the last 12 months, split 13–24 months (recently lapsed) and older. This is a segment to act on, not an error; suggest donor-retention-health-check for re-engagement planning.
4. **Consent and preferences.** Check that opt-outs flow back from the email and text tools into the database. Facts from the reference (verified 2026-12-21):
   - Bulk email: CAN-SPAM opt-outs must be honored within 10 business days where it applies; whether pure donation appeals are "commercial" is UNCONFIRMED, so the safe practice is to meet it on every bulk email (§1).
   - Gmail recommends honoring unsubscribes within 48 hours and Yahoo requires 2 days for bulk senders (§10).
   - Texts: autodialed texts to cell phones need prior express consent, with no nonprofit exemption, and revocations must be honored within 10 business days (§2).
   If consent date and source aren't stored, the org can't show when or how someone agreed; rate Fix.
5. **Gift coding.** Look for near-duplicate codes (same appeal named two ways), codes used once, and uncoded gifts. Recommend a short code list with naming rules and one owner.
6. **Hygiene routine** from §5: weekly duplicate review of new online records; monthly merges, finance reconciliation, bounces and returned mail; quarterly access review; yearly audit against the data inventory and retention schedule; written entry standards with examples and one data owner. Assign each to a role.
7. **90-day fix plan.** Days 1–30: name the data owner, remove departed users, fix consent capture going forward. Days 31–60: merge duplicates, standardize codes. Days 61–90: backfill key fields, start monthly reconciliation, train each role on its part (§5).

## Church and ministry notes
Keep household (family) records linked so giving statements go to the right people. Children's records, check-in data and pastoral or prayer notes need tighter access than giving data (§9). Member-directory fields should honor each member's choice of what to show.

## Output format
### CRM data health — {org.name} ({system})
One paragraph: records, active share, biggest gaps.
### Data health table
Table: Measure | Count | Base | % (arithmetic) | Rating | Note
### Consent and preference gaps
Bullets with the rule and its verified date.
### Gift coding findings
Bullets.
### Hygiene routine
Table: Frequency | Task | Owner
### 90-day fix plan
Table: Window | Action | Owner | Done when

## Rules
- Aggregates only; no personal data in any output or saved file.
- Never invent counts; missing ones go in [brackets] and that measure is "Not rated".
- Ratings are 3nity default heuristics, labeled.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `crm-data-health-audit` line from `../../shared/cta.md`.
