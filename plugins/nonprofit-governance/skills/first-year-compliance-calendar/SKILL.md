---
name: first-year-compliance-calendar
description: Build a dated month-by-month compliance calendar for a newly formed nonprofit, ministry or church: remaining formation steps, the federal exemption window, the first annual return, state items to confirm, the board and policy rhythm, donor acknowledgments, the grant-ready document set and the first-year legal check-up, each with an owner. Use for "we just incorporated, what's due", "new nonprofit compliance calendar", "first-year checklist", "we got our determination letter, now what".
---

# First-Year Compliance Calendar

Follow `../../shared/house-rules.md` throughout.

## What this produces
A dated compliance calendar for a new organization. It covers the 24 months from formation, or the 12 months from today if the organization is more than a year old, and marks the end of the federal exemption window even if that falls later. It includes:
- a status table for the formation items still open;
- a milestone list of the dates that carry the most risk;
- a month-by-month calendar with an owner for every line;
- the top five gaps.

It doesn't prepare filings, policies or bylaws (rule 10), and it doesn't replace the ongoing calendars. It hands off to:
- `irs-filing-obligations-check` (in `nonprofit-finance-compliance`) for detail on returns once the organization is past its first return;
- `hr-compliance-calendar` (in `nonprofit-people`) once it has staff;
- `charitable-solicitation-registration-check` (in `nonprofit-finance-compliance`) for state registration by state.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, org.founded, org.irs_ruling_year, finances.fiscal_year_end, finances.annual_revenue, governance.*, team.paid_staff_fte, team.active_volunteers, programs, goals.

If any are missing, ask only the missing ones, in one numbered message:
1. In which state did you incorporate, and in which month and year?
2. What is your fiscal year end (month)?
3. Federal exemption: not yet applied, applied (which form, and in which month), or recognized (the date on the determination letter)? Churches: are you relying on the church exception or a denominational group exemption?
4. Which of these are done: bylaws adopted, first board meeting minuted, EIN, bank account, conflict-of-interest policy with signed disclosures, insurance?
5. Expected gross receipts this year and next year, and total assets?
6. Do you have, or expect within 12 months: paid staff, programs with minors or vulnerable adults, fundraising from the public in other states, or events where donors receive something in return?
7. How often does the board meet, and when will you adopt next year's budget?

Reference: `../../knowledge/formation.md` (Sections 3–5 and 7), `../../knowledge/policies.md` (Section 3, Stage 1 and 2 policies), `../../knowledge/board-governance.md` (Sections 5, 7, 8 and 11) and `../../reference/irs-rules.md` (items 1, 2, 5, 8, 9 and 15, verified 2026-12-21).

## Steps
1. **Open formation items.** Check each step in `formation.md` Section 3 (steps 4–10) and mark it done, in progress, or to do, with an owner. Anything not done goes into the first 60 days of the calendar. Flag for counsel any articles that may lack the purpose or dissolution clause.
2. **Federal milestones.** Date each one from the user's facts, using only `irs-rules.md`:
   - **Exemption window (item 15):** the end of the 27-month window, counted from the end of the formation month. Set a "file by" target at least 3 months earlier (3nity default heuristic). Skip this for churches relying on the church exception, and say why.
   - **First annual return (items 1 and 2):** the first fiscal year end after formation, then the 15th day of the 5th month after it. Move it to the next business day if it falls on a weekend, and add the 8868 extension date. Use the item 1 "normally" test for year 1 to say which return likely applies. The return is due even while the application is pending (`formation.md` Section 4).
   - **Revocation guard (item 5):** three missed returns in a row revoke exemption. Show the third due date that a non-filer would hit.
   - **Public support (item 8):** note that the test starts in year 6, and add a yearly "track public support" line from year 1.
   - **Donor acknowledgments (item 9):** a standing line covering written acknowledgments for single gifts of $250 or more and quid pro quo disclosures over $75. Add the year-end acknowledgment batch to the month after the fiscal year ends.
3. **State and local items.** List these from `formation.md` Section 5:
   - state tax exemption applications;
   - charity registration before soliciting;
   - the annual or biennial corporate report;
   - local licenses and the bulk mail permit.
   Never give state dates or fees. Write "[confirm date with the secretary of state]" or "[confirm with the state charity office]", and point to `charitable-solicitation-registration-check`.
4. **Board and policy rhythm.**
   - **Meetings:** at least quarterly (`../../shared/benchmarks.yaml` → `governance.meetings_per_year_min`, a 3nity default heuristic), with minutes approved at the next meeting.
   - **Conflict disclosures:** collected each year (board-governance Section 11).
   - **Budget:** adopted before the fiscal year starts.
   - **Onboarding:** board manual and orientation for new members (Section 5).
   - **Policies:** adopt the Stage 1 policies in the first 6 months (policies Section 3). Schedule the Stage 2 policies before the first hire.
   - **Self-assessment:** a board self-assessment at month 12.
5. **Operating foundation** (`formation.md` Section 7):
   - **Grant-ready documents:** collect them as each is obtained (determination letter, financial statements, board list, plan, bylaws and conflict policy).
   - **Records:** bookkeeping close each month, and donor and program records set up.
   - **Insurance:** renewal date.
   - **Legal check-up:** at month 12, and before any major contract.
6. **Triggers.** Add conditional lines rather than dates for events that may happen:
   - **First hire:** run `hr-compliance-calendar`; set up payroll, marked [confirm deadlines with payroll provider or CPA].
   - **Programs with minors:** a child protection policy and screening before the program starts.
   - **Soliciting in other states:** check registration first.
   - **Unrelated business income:** run `irs-filing-obligations-check`.
7. **Top gaps.** List up to five items that are overdue, at risk, or have no owner, most urgent first.

## Churches and ministries
A church relying on the church exception has no exemption window and no annual return (`irs-rules.md` items 1 and 15). Say so plainly, and keep the rest of the calendar:
- the state corporate report;
- the board or council rhythm;
- conflict disclosures;
- donor acknowledgments (item 9, including the intangible religious benefits wording);
- child protection;
- insurance;
- for paid ministers, the housing allowance designated before the year starts (item 16; flag it for a tax adviser).

A ministry that is not a church follows the standard path. If a denominational group exemption may cover the church, put "confirm coverage with the denomination" first.

## Output format
### First-year compliance calendar — {org.name}
One line: formed {month year} in {state}; exemption status; fiscal year end; window covered.
### Open formation items
Table: Item | Status | Owner | Due by
### Key milestones
Table: Date | Milestone | Source (`irs-rules.md` item and verified date, or [confirm with state])
### Month-by-month calendar
Table: Month | Item | Owner | Notes
### When this happens, do this
Table: Trigger | Action | Skill to run
### Top gaps
Table: Gap | Risk | Fix by

## Rules
- Every federal date and figure comes from `../../reference/irs-rules.md` with its verified date. Show how each date was computed (formation month, fiscal year end).
- Never state a state deadline, fee or threshold. Mark it [confirm].
- Never invent dates, names or amounts. Use [Unknown] and say what's needed to date the line.
- Owners are roles (chair, treasurer, secretary, founder, CPA, attorney), never names.
- US only. Recommend a CPA for the first return and an attorney for the month-12 check-up.
- Add the rule 11 review line.

## Before you deliver
Check:
- The 27-month window end is computed from the formation month, or explained if not applicable.
- The first return's due date is moved off a weekend, and its form is named conditionally if receipts are unknown.
- Every open formation item has an owner and a due date.
- Stage 1 policies are scheduled within 6 months.
- Every state line is marked [confirm].
- Triggers point to the right follow-on skill.
- No date, fee, name or amount was invented.

### Common first-year misses (3nity practice notes)
- Skipping the first 990-N because the IRS hasn't ruled yet.
- No minutes for the first board meeting, or minutes never approved.
- The state annual report missed because the registered agent's address was out of date.
- Soliciting online in other states before registering.
- No written acknowledgments for gifts of $250 or more.
- Conflict disclosures collected once at founding and never again.

## Close
End with the `first-year-compliance-calendar` line from `../../shared/cta.md`.
