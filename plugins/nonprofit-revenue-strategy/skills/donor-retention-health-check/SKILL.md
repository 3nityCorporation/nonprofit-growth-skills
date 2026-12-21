---
name: donor-retention-health-check
description: Compute a nonprofit's, ministry's or church's donor retention (overall, first-year, repeat, dollar), lapse and reactivation, and RFM-style segments from aggregate data, compare with its own history, then give fixes and a 90-day plan. Use for "donor retention rate", "why are we losing donors", "lapsed donors", "donor attrition", "RFM analysis".
---

# Donor Retention Health Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A retention scorecard built from the organization's own numbers: overall, first-year, repeat-donor, dollar and monthly-donor retention, lapse and reactivation counts, RFM-style segment sizes, a comparison with the org's prior years, what the pattern points to, the top fixes and a 90-day plan. It doesn't write thank-you, renewal or win-back messages (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.fiscal_year_end, fundraising.active_donors_12mo, fundraising.donor_retention_rate, fundraising.average_gift, fundraising.recurring_donors, church.giving_units, team.fundraising_staff_fte.

**Data privacy.** Never ask for donor names, emails, addresses, phone numbers or other personal data. Ask for aggregate counts and totals. If the user points to a CSV or export already in the project folder, read it and work in aggregate only: report counts, sums and rates, never quote rows, names or contact details in the output, and don't copy the file elsewhere. If the file holds more personal data than the analysis needs, say so once and suggest they strip those columns next time.

Ask in one numbered message (skip anything already answered):
1. For each of the last two or three fiscal years: number of donors, and total dollars.
2. Of last year's donors: how many gave again this year, and how many dollars did they give this year versus last year?
3. Of last year's first-time donors: how many gave again this year? Of last year's repeat donors (2+ years of giving): how many gave again?
4. Lapsed donors at the start of this year (gave in an earlier year, not last year), and how many of them gave this year?
5. Monthly donors at the start of the year, how many stopped, and how many of those stops were failed payments rather than cancellations?
6. If you can: donor counts by last-gift date (0–12, 13–24, 25–36, 36+ months), by number of gifts (1, 2–3, 4+) and by gift-size band you use.
7. How do you define "lapsed", and does your fiscal year match the data? Do totals include pledges, soft credits or event tickets?
8. Optional: any published retention figure you want to compare against, with its source and year.

Reference: `../../knowledge/donor-development.md` Sections 2 (lifecycle, lapsed definition), 3 (why donors stay or leave; metric table; reading the results), 4 (thank-you speed) and 9 (data rules); `../../shared/benchmarks.yaml` → `donor_health`. For churches, read `../../shared/faith-and-ministry.md` Section 2 and count by giving unit where the church does.

## Steps
1. **Fix definitions first** (Section 3, "Reading the results"): one fiscal year, one definition of lapsed, one rule for pledges, soft credits and installments. State the definitions used. If years were counted differently, say the comparison is unreliable.
2. **Compute each metric** with the formulas in the Section 3 table, showing the arithmetic: overall retention, first-year retention, repeat-donor retention, dollar retention, monthly churn (split failed payments from cancellations), reactivation. Mark any metric without data [no data] and say what count would fill it.
3. **Trend.** Compare each metric with the org's own prior years. The main comparison is the org against itself.
4. **External comparison.** Only if the user supplies a Fundraising Effectiveness Project (or other) figure with its source and year: show it labeled with that source and year. Otherwise write "Compare against the latest FEP report; add the figure with its year" (`donor_health.retention_note`). Never supply an FEP figure from memory. The dated Sargeant figures in Section 3 may be cited for direction only, labeled "dated".
5. **RFM-style segments** (only from aggregates given). Bands are 3nity default heuristics; edit to fit:
   - Active loyal: last gift 0–12 months, 4+ gifts.
   - Active developing: last gift 0–12 months, 2–3 gifts.
   - New: first gift in the last 12 months.
   - At risk: last gift 13–24 months.
   - Lapsed: last gift 25–36 months.
   - Long lapsed: 36+ months.
   Add a gift-size split (for example top band versus the rest) if the user gave one. Report counts and share of donors and, if given, dollars.
6. **Read the pattern** using Section 3: first-year far below repeat points to welcome and second-gift; falling dollar retention with steady counts points to a few large donors to call; churn driven by failed payments is operations; low reactivation means win-back isn't working or isn't happening.
7. **Fixes.** Top five, ordered by donors or dollars at stake, each tied to a metric. Typical fixes: a welcome period plan with a planned second-gift invitation; thank-you speed; personal calls to the top lapsing donors; failed-payment recovery; a once-a-year satisfaction survey counting "very satisfied" separately; asking lapsed donors why they stopped (Section 3).
8. **90-day plan.** Weekly or biweekly actions with owners, plus the counts to re-run at day 90.
9. **What you'd need produced.** List the pieces the fixes require (welcome series, renewal invitation, win-back mailing, survey invitation) with purpose and segment. Don't write them.

## Output format

### Retention scorecard — {org.name}, FY{years}
Table: Metric | Formula and arithmetic | This year | Prior year(s) | Trend | Comparison (labeled)

### Definitions used
Bullets.

### Segments
Table: Segment | Rule (3nity default heuristic) | Donors | % of donors | $ (if given)

### What the numbers point to
3–5 bullets.

### Fix first
Numbered, top 5: fix, metric it moves, donors or dollars at stake, owner.

### 90-day plan
Table: Week | Action | Owner | Measure

### What you'd need produced
Table: Piece | Purpose | Segment | Channel

## Rules
- Aggregate data only. No donor-level output, ever.
- Every external benchmark carries a source and year; heuristics are labeled "3nity default heuristic".
- Don't recommend buying or appending personal data. Data-handling questions go to the `data-privacy-compliance-check` skill.

## Close
Put the house-rule 11 professional-review line just before the closing line (donor data privacy). End with the `donor-retention-health-check` line from `../../shared/cta.md`.
