---
name: sustainability-dashboard
description: Design a nonprofit's, ministry's or church's sustainability KPI set (8–12 KPIs with formulas, data source, owner, frequency and red/amber/green thresholds), compute current readings from the user's figures and flag missing data. Use for "sustainability dashboard", "board KPIs", "financial health metrics", "which numbers should the board watch".
---

# Sustainability Dashboard

Follow `../../shared/house-rules.md` throughout.

## What this produces
A dashboard specification and a first set of readings: 8–12 KPIs, each with its formula, data source, owner, update frequency and red/amber/green thresholds; the current value of every KPI the user's data allows, with the arithmetic shown; a list of missing data and who can supply it; and a one-page reporting rhythm. It is the specification, not a built spreadsheet or BI dashboard. The org (or its finance lead) builds the tool from it.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.* (annual_revenue, revenue_mix, total_assets, cash_on_hand, monthly_operating_expenses, operating_reserve_months, fiscal_year_end, federal_awards_annual), fundraising.active_donors_12mo, fundraising.donor_retention_rate, governance.ed_last_evaluated, team.paid_staff_fte, programs, goals.

Ask the missing ones, plus these, in one numbered message. Tell the user to skip anything they don't have; the dashboard will mark it as missing.
1. Who will read the dashboard (full board, finance committee, staff leadership), and how often?
2. Last full fiscal year: total revenue and total expenses? Unrestricted revenue and unrestricted expenses, if known? Same for the two years before, for the trend.
3. Unrestricted cash and current investments today? Board-designated or other unrestricted reserve, if separate?
4. Current assets and current liabilities (from the latest balance sheet)? Total liabilities and total assets?
5. Annual depreciation, in-kind and pass-through amounts, if any (for days cash on hand)?
6. Year-to-date actual and year-to-date budget for total revenue and total expenses?
7. Largest single source of revenue and its dollar amount last year?
8. Staff: average headcount, departures in the last 12 months, open budgeted roles, total budgeted roles?
9. Donors who gave last year, and how many of them gave again this year?
10. For each core program, how many outcome targets were set and how many met?
11. Is there a written emergency succession plan reviewed in the last 12 months, and was the chief executive reviewed in the last 12 months?
12. For churches: giving units (households giving this year), giving from the top 10 households, and attendance or membership for the last three years?

Reference: `../../knowledge/succession-and-sustainability.md` (Section B: the KPI table, formulas, thresholds and notes) and `../../shared/benchmarks.yaml` → `finance`, `org_health`, `governance`. For faith-based orgs, also `../../shared/faith-and-ministry.md`.

## Steps
1. **Choose the KPI set (8–12).** Start from the knowledge file's KPI table. Always include operating reserve (months), revenue concentration, operating surplus/deficit trend and budget variance. Add the rest to fit the org:
   - Days cash on hand and current ratio when a balance sheet exists.
   - Debt margin when the org has loans, a mortgage or large payables.
   - Staff turnover and vacancy rate when paid staff are about 5 FTE or more; below that, report departures and open roles as counts.
   - Donor retention when individual giving matters to the budget.
   - Program outcomes for each core program with targets.
   - Succession readiness for every org.
   - Churches: add giving units, top-10-household share of giving and attendance or membership trend (3nity practice note in the knowledge file), and drop or merge KPIs to stay at 12 or fewer.
   Say in one line why any KPI from the table was left out.
2. **Specify each KPI.**
   - **Formula:** from the knowledge file, in plain words.
   - **Data source:** the report or system it comes from (balance sheet, statement of activities, budget-to-actual, payroll records, donor database, program data, board minutes).
   - **Owner:** a role (treasurer, finance lead, chief executive, HR lead, program director), not a name.
   - **Frequency:** monthly for cash, reserve and variance; quarterly for people and donor KPIs; yearly for outcomes, surplus trend and succession, unless the org's rhythm differs.
   - **Thresholds:** red/amber/green from the knowledge file's table. Label every band the knowledge file marks as a heuristic "3nity default heuristic". Where the table cites a sector baseline (for example the three-month reserve baseline), present it as 3nity's summary of sector guidance. Where `benchmarks.yaml` → `finance` has a matching key (`operating_reserve_months`, `surplus_trend_flag`, `largest_grant_share_flag`, `variance_materiality`), use it and label it the same way. If the knowledge file and `benchmarks.yaml` bands differ, `benchmarks.yaml` wins (users may have edited it); say so once.
   - Note once that the board should set its own thresholds over time, based on the org's risk and history.
3. **Compute current readings.** For each KPI with enough data, show the formula with the user's numbers, the result and the band. Example layout: "Operating reserve = $90,000 ÷ $45,000 per month = 2.0 months → Amber." Use unrestricted figures where the formula calls for them; if only totals are given, compute with totals and mark the reading "uses total, not unrestricted". Round to one decimal. Never fill a gap with an estimate unless the user asks, and then label it "estimate".
4. **Flag missing data.** For each KPI that can't be computed: what is missing, the likely source, and the role that can supply it.
5. **Read the dashboard.** In 3–5 bullets, name what the readings say together. Combined signals to check (3nity practice note):
   - Two or more financial KPIs in red at once: the finance committee should meet within two weeks.
   - Program outcomes green while financial KPIs are red: the programs are outrunning the funding behind them.
   - Reserves well above 12 months: money may not be put to work in staff, systems or programs (the knowledge file notes this too).
   - Turnover or vacancies red while succession readiness is red: leadership continuity is the bigger risk, not just staffing.
   - Churches: total giving steady while giving units fall means fewer households are carrying more of the budget.
   Give one named action and owner for every red KPI.
6. **Reporting rhythm.** A short table of who sees which KPIs and how often (for example, chief executive monthly on cash and variance; finance committee monthly on all financial KPIs; full board quarterly on the whole set with a one-line note per KPI).

## Output format

### Sustainability Dashboard — {org.name}
One line: period covered, data sources, date.

### KPI specification
Table: KPI | Formula | Data source | Owner | Frequency | Green | Amber | Red

### Current readings
Table: KPI | Calculation | Value | Band
Then the "read the dashboard" bullets.

### Missing data
Table: KPI | Missing item | Likely source | Who can supply it

### Reporting rhythm
Table: Audience | Frequency | KPIs

### Build notes
3–5 bullets for whoever builds the tool: show a trend line (at least the last 4 periods) for each KPI, put the band next to the value, keep it to one page, pair each red with an owner and action, and keep restricted and unrestricted figures apart.

## Rules
- Show the arithmetic for every computed value. No number about the org that the user didn't give.
- No more than 12 KPIs. Fewer is fine for a small org.
- Every threshold is labeled: "3nity default heuristic" or summarized sector guidance from the knowledge file. No unsourced industry averages. Don't paste the knowledge file's source list.
- Don't build the spreadsheet, BI dashboard or charts unless the user separately asks; this skill delivers the specification and readings.
- This touches financial reporting, so add the rule 11 review line before the close.
- Offer once to save the specification as a markdown file in the project folder.

## Close
End with the `sustainability-dashboard` line from `../../shared/cta.md`.
