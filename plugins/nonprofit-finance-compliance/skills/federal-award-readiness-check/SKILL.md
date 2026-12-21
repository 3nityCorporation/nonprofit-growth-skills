---
name: federal-award-readiness-check
description: Score whether a nonprofit or ministry is ready for a first or larger federal grant under 2 CFR 200 (SAM/UEI, award accounting, allowable costs, time and effort, procurement, equipment, subawards, single audit, indirect rate, closeout) with a 90-day plan. Use for "are we ready for a federal grant", "Uniform Guidance readiness", "single audit".
---

# Federal Award Readiness Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A readiness scorecard across 10 areas a federal award tests, the gaps with their fixes, the single-audit and indirect-rate picture for this organization, and a 90-day readiness plan with owners. It doesn't write the application or any proposal content.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.legal_structure, finances.annual_revenue, finances.federal_awards_annual, finances.fiscal_year_end, finances.cash_on_hand, finances.monthly_operating_expenses, finances.financial_review, governance.policies_adopted, team.paid_staff_fte.

If any of these are missing, ask only the missing ones, in one numbered message:
1. Is this your first federal award (direct or passed through a state or another nonprofit)? Expected amount, period and agency or pass-through, if known?
2. Federal award dollars you expect to *spend* in your next fiscal year, all awards combined?
3. Do you have an active SAM.gov registration and a UEI? When does it expire?
4. What accounting system do you use, and can it track income and spending by grant (class, fund or project)?
5. Written policies you have: financial, procurement, travel, cost allocation, conflict of interest, records retention, property or equipment, subaward monitoring?
6. How do staff paid by grants record their time today?
7. Will you pass any money to partner organizations? Do you have a negotiated indirect cost rate?
8. Who would manage the award day to day, and who in finance would support it?

Reference: `../../reference/federal-grants.md` (verified 2026-12-21) is the only source for federal thresholds and rules here. Use `../../knowledge/grants-management.md` sections 3, 4, 10 and 11, and `../../knowledge/internal-controls.md` for control practice. If faith-based, read `../../shared/faith-and-ministry.md` section 6 (government funding).

## Steps
1. **State the pending change first.** OMB's proposed "Regulation for Federal Financial Assistance" (91 FR 32198, published 2026-05-29) was not final as of 2026-12-21. Proposals include eliminating fixed amount subawards and revising termination. Tell the user to check whether a final rule has been issued and to follow their award's terms.
2. **Score 10 areas** 0 (missing), 1 (partial) or 2 (in place), with the evidence the user gave. Unknown = 0 and say "[not confirmed]".
   1. **SAM.gov and UEI:** registered before applying; active through the final report or final payment; renewed every 365 days and reviewed annually (reference item 9). Whether registration is free is UNCONFIRMED in the reference.
   2. **Award-level accounting:** each award as its own class, fund or project; budget vs. actual by award; reports tied to the ledger; cash drawn close to spending, with cash to cover reimbursement lag.
   3. **Allowable-cost controls:** a review step before costs are charged (allowable, necessary and reasonable, allocable, consistent, documented), and a way to keep unallowable costs off awards.
   4. **Time and effort** (item 7, 2 CFR 200.430(g)): records reflect actual work and total compensated activity; budget estimates only with after-the-fact adjustment; daily hours for nonexempt staff. There is no dollar threshold and no required form.
   5. **Procurement policy** (item 5): written procedures that cover
      - micro-purchases up to the micro-purchase threshold ($15,000 since Oct 1, 2025), with price reasonableness documented;
      - small purchases up to the simplified acquisition threshold ($350,000 since Oct 1, 2025), with quotes from an adequate number of sources;
      - formal methods with public notice above that, and documented reasons for any sole-source purchase.
      - The org may set lower thresholds; self-certifying a micro-purchase threshold up to $50,000 needs documentation. Whether older awards still cite $10,000/$250,000 is UNCONFIRMED: check award terms.
   6. **Equipment and property** (item 2): equipment = per-unit cost at or above the lesser of the org's capitalization level or $10,000; inventory, disposition rules, and prior approval for the items listed in 200.439(b).
   7. **Subrecipient vs. contractor** (item 6):
      - a documented determination for each partner, based on substance, not the contract's label;
      - subaward agreements with the required data elements (UEI, FAIN, Assistance Listing number, amounts, period, indirect rate);
      - a risk assessment and a monitoring plan for each subrecipient, and an exclusion check in SAM.gov.
   8. **Single audit** (item 1): required when federal awards *spent* in a fiscal year reach $1,000,000 (fiscal years beginning on or after Oct 1, 2024). Compare with the user's expected spending, show the arithmetic, and say whether a CPA with single-audit experience is lined up. Contractor payments don't count.
   9. **Indirect costs** (item 3): negotiated rate, or the de minimis rate of up to 15% of modified total direct costs (MTDC); explain MTDC exclusions and the first $50,000 of each subaward. Estimate recoverable indirect only from figures the user gives, labeled "estimate".
   10. **Closeout readiness** (item 4): ability to file final reports and liquidate obligations within 120 days (90 days for a subrecipient, or earlier if agreed), and to track prior-approval items (item 11).
3. **Total the score** out of 20. Bands (3nity default heuristic, adapted from `grants-management.md` section 11): 16–20 ready; 10–15 ready with a fix list; under 10 build systems before applying.
4. **Faith-based organizations:** note that program rules on separating inherently religious activities apply to direct federal funds, and that the guidance in the knowledge file is old; confirm current rules for the specific program.
5. **90-day plan:** order fixes by what blocks an award first (SAM/UEI, accounting set-up, policies), then what creates findings (time and effort, procurement, subrecipient monitoring). Three 30-day phases, each item with owner, deliverable and done-by date computed from today.

## Output format

### Federal award readiness — {org.name}: {score}/20 ({band})
Table: Area | Score | Evidence | Gap | Fix (with reference item, verified 2026-12-21)

### Single audit and indirect cost picture
Bullets with the arithmetic and labeled estimates.

### Pending rule change
Two sentences.

### 90-day readiness plan
Table: Days | Action | Deliverable | Owner | Done by

## Rules
- Use only figures from `federal-grants.md`, shown with "verified 2026-12-21". Never cite OMB Circulars A-110, A-122 or A-133 for current awards; mention $750,000, $5,000 or 10% only as the prior thresholds they were.
- Keep UNCONFIRMED items labeled.
- Follow the award terms where they differ from the general rule, and say so.
- No proposal or narrative drafting.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `federal-award-readiness-check` line from `../../shared/cta.md`.
