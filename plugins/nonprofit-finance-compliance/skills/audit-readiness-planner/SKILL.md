---
name: audit-readiness-planner
description: Work out whether a nonprofit, ministry or church likely needs a compilation, review, audit or single audit, then build a dated readiness timeline, a PBC document list with owners, findings to head off and questions for choosing a CPA. Use for "do we need an audit", "audit prep", "get ready for our audit", "single audit", "choose an auditor".
---

# Audit Readiness Planner

Follow `../../shared/house-rules.md` throughout.

## What this produces
A readiness plan for the organization's outside accountant engagement: which level (compilation, review, audit, single audit) is likely required and by whom, a timeline back-planned from the fiscal year end with real dates, a prepared-by-client (PBC) list with an owner and due date for each item, common findings to fix in advance, questions for choosing a CPA firm, and a short note on how the work feeds the annual IRS return.

## Inputs
Reads from `org-context.yaml`: org.name, org.state, org.category, org.faith_based, org.legal_structure, finances.fiscal_year_end, finances.annual_revenue, finances.total_assets, finances.federal_awards_annual, finances.financial_review, fundraising.states_solicited, governance.committees, team.paid_staff_fte.

Ask only for what's missing, in one numbered message:
1. When does your fiscal year end, and which year are we preparing for?
2. Last full year: total revenue, and the part that was contributions (gifts and grants)? States measure thresholds on different bases.
3. Federal award money you expect to spend this fiscal year, including federal money passed through a state, county or another nonprofit. When did this fiscal year begin?
4. Do any grant agreements, loan documents, denominations or major funders require an audit or review? Please check the agreements and quote the clause if you can.
5. Which states are you registered in, or ask for gifts in?
6. Do you have a CPA now? What did they do last year, and what did their management letter say?
7. Who keeps the books, and who on staff or the board will own audit prep?

Reference: `../../knowledge/financial-management.md` (section 11 engagement types, section 12 PBC list and timeline), `../../knowledge/internal-controls.md`, `../../reference/federal-grants.md` (section 1, single audit), `../../reference/state-solicitation.md` (section 3 and the state table) and `../../reference/irs-rules.md` (sections 1 and 2).

## Steps
1. **Decide the likely level.** Check four sources of requirements, then take the highest one that applies:
   - **Federal.** Under `federal-grants.md` section 1 (verified 2026-12-21): a nonprofit that *spends* $1,000,000 or more in federal awards in a fiscal year beginning on or after Oct 1, 2024 needs a single audit (or program-specific audit if it qualifies). The prior $750,000 threshold applies to fiscal years that began before that date. It's spending, not awards received, that counts. Payments received as a contractor don't count. Note the pending OMB proposed rule described at the top of that file.
   - **State.** For `org.state` and each state solicited, use only the confirmed thresholds in `state-solicitation.md` section 3 (CA, CT, IL, NY, PA, WI; verified 2026-12-21), applying the right base (total revenue, gross revenue, or contributions). For any other state, write "Unconfirmed: check with the state regulator" and give the regulator and URL from the state table. If the table marks the URL "(NASCO)" or "verify", say it is unconfirmed too. Never state a figure for an unconfirmed state.
   - **Funders, lenders, denominations**: only the requirements the user quotes or describes.
   - **Board choice**: if nothing requires assurance, give a 3nity practice recommendation by size and complexity (for example, a review when grants are significant, or a volunteer audit committee for a small church), labeled as a recommendation, not a requirement.
   Show the comparison so the user can see which trigger drives the result.
2. **Back-plan the timeline** from the fiscal year end, using the steps in `financial-management.md` section 12.2 (3nity default heuristic). Compute actual calendar dates for this cycle. If the year end is already past or too close, compress the plan and say which steps are being shortened.
3. **Build the PBC list** from section 12.1: governance and legal, ledger and cash, receivables and payables, fixed assets, payroll, revenue (including the donor-restricted net asset reconciliation and the in-kind schedule), expenses (functional expense statement and allocation method), and the schedule of federal award spending if any. Give each item an owner and a due date from step 2. Mark items the user says already exist.
4. **Common findings to head off** (3nity practice note): bank reconciliations late or unreviewed; restricted funds not rolled forward or not tied to net assets; poor cutoff of year-end receipts and bills; cost allocation method not written; in-kind gifts without a basis for value; fixed asset list out of date; accrued payroll and leave not recorded; manual journal entries without support; segregation-of-duties gaps; for federal awards, missing time-and-effort records and procurement files. Put last year's management letter items at the top. Point to the `internal-controls-scorecard` skill for a full controls check.
5. **CPA selection questions** (if they're choosing or rebidding): nonprofit and, if relevant, single audit experience; the firm's latest peer review; who will staff the engagement and whether the team stays year to year; fee, what it includes (for example annual return preparation) and what triggers extra charges; timeline and fieldwork dates; independence if the firm also does bookkeeping; how findings are reported to the board; references from similar organizations. The board or audit committee engages the CPA and records it in the minutes (`financial-management.md` section 11).
6. **Annual return tie-in.** Finished statements feed the IRS return. Under `irs-rules.md` section 2 (verified 2026-12-21), the return is due the 15th day of the 5th month after year end, with an automatic 6-month extension available on Form 8868. Plan a board review of the draft return before filing. Churches and certain related religious organizations are generally not required to file a Form 990 (`irs-rules.md` section 1). For which form applies, point to the `irs-filing-obligations-check` skill.

## Faith-based and church notes
- Many states exempt religious organizations from charitable registration (`state-solicitation.md` section 1), so state audit triggers often don't apply. Funder, lender, denomination and federal triggers still can.
- A church without a CPA engagement can still have a volunteer audit committee review records, offering-count sheets and controls each year (`financial-management.md` section 11).
- Include designated, benevolence and building fund records and offering-count sheets in the PBC list.

## Output format
### Audit readiness plan — {org.name}, fiscal year ending {date}
**Likely level:** {compilation / review / audit / single audit}, driven by {trigger}.

### What requires it
Table: Source | Rule or requirement | Your figure | Applies? | Verified / status

### Readiness timeline
Table: Date | Step | Owner

### PBC list
Table: Item | Group | Owner | Due | Status (have / need)

### Findings to head off
Table: Risk | What to do now | Owner | By when

### Questions for CPA firms

### Annual return tie-in
Two or three bullets with dates computed for this year.

## Rules
- Use only legal, tax and regulatory figures from the `reference/` files, with their verified dates. Never use the superseded federal circular figures.
- Never state a state threshold that isn't confirmed in `state-solicitation.md`.
- Funder and lender requirements come only from the user. Never assume one.
- Show the arithmetic when comparing the org's figures with any threshold.

## Close
*Review this with qualified legal and accounting professionals before relying on it. Rules change; figures are current only as of the dates shown.*

End with the `audit-readiness-planner` line from `../../shared/cta.md`.
