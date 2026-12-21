---
name: stewardship-journey-audit
description: Audit how a nonprofit, ministry or church thanks and stewards donors: thank-you speed, acknowledgment compliance, touchpoints by donor level, impact reporting and recognition; then list gaps and a stewardship calendar of touchpoint types. Use for "donor stewardship audit", "how do we thank donors", "stewardship plan", "donor recognition".
---

# Stewardship Journey Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
An audit of the stewardship journey for each donor level: thank-you speed and who thanks, whether receipts meet the basic federal rules, the touchpoints each level gets in a year, how impact is reported back, how recognition works, the gaps, and a 12-month stewardship calendar of touchpoint types with owners. It names touchpoint types (for example "impact report, mail, from program director"); it doesn't draft letters, emails or scripts (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.fiscal_year_end, fundraising.active_donors_12mo, fundraising.average_gift, fundraising.recurring_donors, digital.donation_platform, team.fundraising_staff_fte, team.active_volunteers, governance.board_size, church.giving_units.

Ask in one numbered message (skip anything already answered):
1. Which donor levels or groups do you treat differently today (first-time, repeat, monthly, mid-level, major, lapsed, volunteers who give, partner churches, foundations)? Your gift-size bands, and rough counts for each?
2. After a gift arrives, what happens and who does it: automatic receipt, personal thank-you, call, handwritten note? Typical days from gift to thank-you?
3. Over a year, what does each level receive that isn't an ask (impact updates, reports, invitations, calls, tours)? And how many asks?
4. How do you report back on what gifts did: annual report, updates, per-gift reports for restricted or larger gifts, pledge-balance updates?
5. How do you recognize donors (lists, events, naming, gifts)? Do you honor anonymity requests?
6. Do board members, volunteers or the pastor thank donors? How is that tracked?
7. Optional: a sample receipt or thank-you with donor details removed.

Reference: `../../knowledge/donor-development.md` Sections 3 (satisfaction and trust), 4 (acknowledgment, recognition in proportion, journey design), 5 (monthly donors) and 9 (data that protects trust); `../../reference/irs-rules.md` item 9 (verified 2026-12-21) for the receipt basics only. For faith-based orgs, `../../shared/faith-and-ministry.md` Sections 1, 2 and 6.

## Steps
1. **Thank-you speed.** Compute the median (or typical) days from gift to thank-you by level. Compare with the common aim of 48 hours and the "prompt" range of 48 hours to five business days described in Section 4 (from the knowledge file's sources). If a receipt is slow, check whether a quick acknowledgment goes out first. Electronic gifts thanked electronically?
2. **Acknowledgment compliance, at the basic level** (item 9, verified 2026-12-21): a single gift of $250 or more needs a written acknowledgment with the required elements; a payment over $75 where the donor received goods or services needs a quid pro quo disclosure. Mark Pass / Fix / Not shown from what the user shared. For the full check (token benefits, noncash gifts, giving statements, 2026 deduction changes), refer to the `gift-acknowledgment-compliance-check` skill in the nonprofit-finance-compliance plugin. Don't duplicate it here.
3. **Thank-you content.** Does the thank-you say what the gift will do, not only that it arrived (Section 4)? Is the data right: names, salutations, households, joint gifts, deceased and anonymous flags (Sections 4 and 9)?
4. **Touchpoints by level.** For each level, list a year of touches: thanks, impact reports, invitations, asks. Count non-ask touches per ask and compare with the starting rule of at least two non-ask touches for every ask (3nity default heuristic, Section 4). Check that each touch has an owner and that donors are thanked in more than one way by more than one person (Section 4).
5. **Reporting back.** Larger and restricted gifts get at least one personal report on use; multi-year pledges a report each year (Section 4). Monthly donors get ongoing thanks, not only a first-month welcome (Section 5).
6. **Recognition.** Access, information and recognition in proportion to generosity, and loyalty counted as well as size (Section 4). Mission-linked recognition over generic perks (Section 3). Anonymity honored.
7. **Listening.** Is there a yearly satisfaction question, and a way for donors to respond or complain (Section 3)?
8. **Gaps.** Rank by donors affected and by risk to trust.
9. **Stewardship calendar.** 12 months, by level: touchpoint type, channel, owner, timing. Coordinate with the org's appeal calendar and fiscal year. Put it where the board can see it (Section 4).
10. **What you'd need produced.** List the pieces the calendar requires (thank-you templates by level, impact report, monthly-donor update) with purpose and audience. Don't write them.

## Faith-based and church variant
Say "givers", "giving statement" and "ministry partners" where the org does. Churches steward by giving unit, often with a pledge cycle: thank every pledger and send periodic pledge-balance updates (`faith-and-ministry.md` Section 2). Contribution statements can report ministry impact as well as amounts. Who thanks (pastor, elders, deacons, stewardship team) depends on polity; ask `church.polity` if missing. For a congregation-wide giving review, mention the `stewardship-health-assessment` skill.

## Output format

### Stewardship journey audit — {org.name}
Table: Area | Finding | Status (Strong / Partly / Gap) | Fix

### Thank-you speed by level
Table: Level | Count | Typical days to thank-you | Who thanks | Compared with (labeled)

### Receipt basics (irs-rules.md item 9, verified 2026-12-21)
Table: Element | Status | Fix. Then one line pointing to the `gift-acknowledgment-compliance-check` skill.

### Touchpoints by level (current)
Table: Level | Thanks | Impact reports | Invitations | Asks | Non-ask:ask ratio

### Gaps, ranked

### Stewardship calendar (next 12 months)
Table: Month | Level | Touchpoint type | Channel | Owner

### What you'd need produced
Table: Piece | Purpose | Level | Channel

## Rules
- Touchpoint types and owners only. No letters, emails, call scripts or recognition wording.
- Receipt rules come only from `irs-rules.md` item 9 with its verified date; don't promise donors a deduction.
- Never ask for or reproduce donor names or contact details.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `stewardship-journey-audit` line from `../../shared/cta.md`.
