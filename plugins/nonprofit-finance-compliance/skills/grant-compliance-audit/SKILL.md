---
name: grant-compliance-audit
description: Review each grant a nonprofit, ministry or church holds against its terms (reports, budget vs. actual by line, restrictions, match, prior approvals, documentation, subawards) and produce a findings table with risk, fix, owner and due date. Use for "grant compliance review", "are we compliant with our grants".
---

# Grant Compliance Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A per-award compliance review and a findings table (condition, criteria, risk, fix, owner, due date) covering private foundation, corporate and government grants. It's an internal review, not an audit opinion, and it doesn't draft reports or approval requests to funders.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, finances.federal_awards_annual, finances.fiscal_year_end, team.paid_staff_fte.

Ask in one numbered message (skip anything already answered):
1. List each active award: funder, type (private, federal direct, federal pass-through, state or local), amount, period of performance, and payment method (advance, installments, reimbursement).
2. For each award, paste or summarize the key terms: approved budget by line, restrictions, match required, indirect cap, reporting schedule, prior-approval clauses, special conditions.
3. Budget vs. actual to date by line for each award, and the date it runs through.
4. Reports filed and due, with dates; any late or pending.
5. Changes made since the award (budget moves, staff, scope, timeline) and whether the funder approved them in writing.
6. Do you pass money to partner organizations under any award? Do you have their agreements and reports?
7. How is time charged to grants documented, and where is support for expenses kept?

Reference: `../../knowledge/grants-management.md` (sections 1–7, 10 and 12). For federal awards, `../../reference/federal-grants.md` (verified 2026-12-21) is the only source for rules and thresholds. Use `../../shared/benchmarks.yaml` → `finance.variance_materiality` for variances.

## Steps
1. **Award inventory:** one row per award with type, period, percent of period elapsed (today's date vs. start and end) and percent of budget spent.
2. **Per-award checks.** For each award, test and record evidence:
   1. **Reporting:** every report type and due date; anything late or due within 30 days.
   2. **Budget vs. actual by line:** flag lines over the materiality rule in `benchmarks.yaml` (3nity default heuristic; state the rule used). Burn rate = % spent ÷ % of period elapsed; flag below 0.75 or above 1.25 (3nity default heuristic, `grants-management.md` section 2).
   3. **Restrictions and allowable costs:** spending outside the purpose, period of performance, or the award's allowable-cost terms; costs charged before the start or after the end.
   4. **Match:** required vs. secured and documented, cash and in-kind separately.
   5. **Prior approvals:**
      - Federal: check changes against 2 CFR 200.308(f) (reference item 11): scope, key personnel, PI absence over 3 months or 25% effort cut, participant support moves, unapproved subawards, cost-share changes, no-cost extensions (requested at least 10 days before the end date), and the 200.407 cost items. Note 200.308(i): transfers among direct cost categories may be restricted when the federal share exceeds the simplified acquisition threshold and cumulative transfers exceed 10% of the total budget.
      - Private: the grant letter governs. If it's silent, any line moving more than 10% of the total award should be raised with the funder in writing (3nity default heuristic).
   6. **Documentation:** invoices, approvals, proof of payment; time records meeting 200.430(g) for federal awards (actual work, total activity, no budget-only charging); records retention per award terms.
   7. **Subawards:** subrecipient vs. contractor determination documented; for federal subawards, the 200.332 duties (exclusion check in SAM.gov, required subaward data elements, risk assessment, report review, follow-up on findings, single-audit verification). Tier monitoring by risk (3nity practice: new partner, large award or prior findings = higher tier, more frequent review).
   8. **Indirect and equipment (federal):** indirect charged at the negotiated rate or no more than the de minimis 15% of MTDC; equipment defined at the lesser of the org's capitalization level or $10,000 per unit.
   9. **Closeout:** for awards ending within 120 days, final-report and liquidation deadlines (120 days recipient, 90 days subrecipient for federal; per the letter for private).
3. **Write each finding** in condition / criteria / risk / fix form:
   - Condition: what you found, with the figures given.
   - Criteria: the specific clause (grant letter section, or 2 CFR section with "verified 2026-12-21"), or a labeled 3nity heuristic.
   - Risk: High = likely disallowed cost, repayment, late report already past due, or unapproved change requiring prior approval; Medium = will become High within 60 days without action; Low = documentation or process weakness.
   - Fix, owner (role) and due date.
4. **Approval requests needed:** list each change that needs funder approval and what the request must contain (lines and amounts moving, reason, effect on outcomes, confirmation of no scope change). Don't write the request.
5. **Church and ministry awards:** for a faith-based org on a government award, check that inherently religious activities are kept separate from funded services and that participation in them is voluntary (`../../shared/faith-and-ministry.md` section 6; the guidance there is old, so confirm the program's current rules).
6. **Patterns:** if the same finding appears across awards, name the system fix (calendar, chart of accounts, time-record process, monitoring plan).

## Output format

### Grant compliance review — {org.name}, as of {date}
Table: Award | Funder type | Period | % elapsed | % spent | Burn rate | Reports status | Overall (OK / Watch / Act)

### Findings
Table: # | Award | Area | Condition | Criteria | Risk | Fix | Owner | Due

### Approvals to request
Table: Award | Change | Approval basis | Request must include | Ask by

### System fixes
Numbered, up to 5.

## Rules
- Don't invent budget, spending or report data; bracket what's missing and mark the check "not tested".
- Federal criteria come only from `federal-grants.md`; never cite A-110, A-122 or A-133. Where award terms differ, the award terms govern.
- Label every heuristic "3nity default heuristic".
- This is an internal review. Don't call it an audit opinion.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `grant-compliance-audit` line from `../../shared/cta.md`.
