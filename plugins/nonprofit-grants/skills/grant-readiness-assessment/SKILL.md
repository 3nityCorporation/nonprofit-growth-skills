---
name: grant-readiness-assessment
description: Score a nonprofit's, ministry's or church's readiness to seek grants (registrations, governance, financials, audit level, outcomes, program design, capacity, documents), separately for private and federal funders, with gaps and a 60-day readiness plan. Use for "are we grant-ready", "can we apply for federal grants", "grant readiness checklist".
---

# Grant Readiness Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
A grant readiness scorecard with two verdicts, one for private funders (foundations, corporate, community foundations) and one for federal and federal pass-through funds; a gap list ranked by what blocks applications; a document inventory; and a 60-day readiness plan with owners. It assesses and plans; it doesn't write grant text.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.legal_structure, org.state, org.irs_ruling_year, org.mission, programs, finances.annual_revenue, finances.revenue_mix, finances.financial_review, finances.federal_awards_annual, finances.fiscal_year_end, governance.board_size, governance.policies_adopted, team.paid_staff_fte, team.fundraising_staff_fte, fundraising.states_solicited, goals.

Ask only what's missing, in one numbered message:
1. Proof of tax-exempt status: IRS determination letter, a church operating without one, or a fiscal sponsor? Which annual return do you file (990, 990-EZ, 990-N, none)?
2. Federal registrations: do you have an active SAM.gov registration and Unique Entity ID? When does it expire?
3. Financial statements for the last full year: none, internal only, CPA compilation, review or audit? Can you track restricted grant money separately in your books?
4. For each program you'd seek grants for: who it serves, how many per year, and what outcome you measure (not only activity counts). Is there written program design: activities, timeline, staffing?
5. Who would write applications, who would manage awards and reports, and roughly how many hours a month each could give?
6. Which of these are on hand and current: mission statement, board roster with affiliations, organizational budget, program budget, latest 990, audit or financial statements, staff bios or resumes, needs data for your service area, logic model, letters from partners?
7. Are you aiming at private funders, federal or state government funds, or both?

Reference: `../../knowledge/grant-seeking.md` (section 2 readiness areas and heuristic; section 10 faith notes), `../../reference/federal-grants.md` (items 1, 3, 9; verified 2026-12-21), `../../reference/irs-rules.md` (items 1 and 5; verified 2026-12-21), `../../reference/state-solicitation.md` (sections 1 and 3; verified 2026-12-21). Churches and ministries: `../../shared/faith-and-ministry.md` section 6.

## Steps
1. **Score seven areas** Ready / Partly ready / Not ready, for private and federal separately. The five areas in grant-seeking.md section 2, plus program design and documents on hand:
   - **Registrations and legal standing.** Determination letter or proof of status; return filed (irs-rules item 1). If returns were missed, check auto-revocation risk (item 5: three consecutive years). Federal: SAM.gov registration and UEI active, renewed every 365 days (federal-grants item 9). Note as UNCONFIRMED in the reference that registration is free and the 45–60 day renewal lead time. State solicitation registration where it solicits (state-solicitation section 1; cells marked "verify" stay unconfirmed). Good standing with the state of incorporation: "check".
   - **Governance.** Board roster, board awareness and approval process for requests, conflict-of-interest policy, ability to get a board resolution within a funder's timeline.
   - **Financials and audit level.** Statements on hand, separate tracking of restricted funds, latest 990. Audit level: federal single audit applies when federal award spending reaches $1,000,000 in a fiscal year beginning on or after Oct 1, 2024 (federal-grants item 1, verified 2026-12-21); compare with finances.federal_awards_annual. State audit or review triggers only for states confirmed in state-solicitation section 3; others are "verify".
   - **Outcomes data.** Outcome counts, not only outputs; recent community needs data with source and year.
   - **Program design.** Written activities, timeline, staffing and a logic model, owned by the program team.
   - **Capacity to manage awards.** Named writer and award manager with hours, reporting capacity, time-and-effort records for staff charged to federal awards (federal-grants item 7), cash to carry reimbursement grants.
   - **Documents on hand.** The standard attachment set (grant-seeking.md section 6) and a single place they're kept.
2. **Apply the gate** (3nity default heuristic from grant-seeking.md section 2): any Not ready in registrations or financials blocks federal applications. It doesn't automatically block small local foundation requests. State the verdict for each track: Ready to apply / Ready with fixes / Not yet.
3. **Rank gaps**: Blockers (stop an application), Weakeners (lower scores), Nice to have.
4. **Indirect costs note** (federal track only): whether the org has a negotiated rate; if not, the de minimis option of up to 15% of modified total direct costs (federal-grants item 3, verified 2026-12-21). Present as an option to discuss with the accountant, not a recommendation.
5. **60-day plan**: blockers first; each action with owner, due week and the evidence of done. Lead-time items (SAM.gov, audit engagement, board resolution) start in week 1. If federal readiness needs more than 60 days, say so and give the earliest realistic date.

## Churches and ministries
- A church without Form 990 or a determination letter is normal (faith-and-ministry.md section 6). Some funders ask for a determination letter; list it as "check each funder", not as a gap.
- Faith-based nonprofits that aren't churches file like other charities; confirm classification.
- Federal track: direct federal funds can't pay for explicitly religious activities, which must be separate in time or place and voluntary for participants. The guidance cited is old; confirm current program rules. Readiness includes being able to show that separation in program design and budget.
- Say which body approves grant requests under the org's polity.

## Output format

### Grant readiness — {org.name}
Two-line verdict: Private funders: {verdict}. Federal funds: {verdict}.

### Scorecard
Table: Area | Private | Federal | Evidence | Gap

### Gaps, ranked
Blockers / Weakeners / Nice to have, each with why it matters.

### Document inventory
Table: Document | On hand / Outdated / Missing | Owner

### 60-day readiness plan
Table: Week | Action | Owner | Done when

## Rules
- Never treat a missing 990 as a red flag for a church.
- Federal and tax figures only from the reference files, with their verified date; keep every UNCONFIRMED and "verify" label.
- Don't recommend a specific accounting firm, consultant or funder.
- No grant narrative; this is the readiness step.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `grant-readiness-assessment` line from `../../shared/cta.md`.
