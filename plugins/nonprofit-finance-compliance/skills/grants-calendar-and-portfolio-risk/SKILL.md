---
name: grants-calendar-and-portfolio-risk
description: Build a dated grants calendar (reports, renewals, closeouts, back-planned prep dates) from a nonprofit's or ministry's award list, and assess portfolio risk: funder concentration, reimbursement cash gaps, cliff dates, match and renewal odds. Use for "grants calendar", "grant deadlines", "grant portfolio risk", "what if a grant ends".
---

# Grants Calendar and Portfolio Risk

Follow `../../shared/house-rules.md` throughout.

## What this produces
One grants calendar for every award (each report, renewal and closeout with back-planned prep dates and owners), a portfolio risk heatmap, and a short action list. It can also save the calendar as a CSV or ICS file in the project folder. It doesn't write reports or renewal proposals.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, finances.revenue_mix, finances.cash_on_hand, finances.monthly_operating_expenses, finances.fiscal_year_end, team.paid_staff_fte.

Ask in one numbered message (skip anything already answered):
1. For each award: funder, type (private, federal, state or local), annual amount, start and end dates, payment method (advance, installments, reimbursement).
2. Report due dates (or the schedule, for example "quarterly, 30 days after quarter end") and the renewal or reapplication date for each.
3. For reimbursement awards: average days from spending to payment, if known.
4. Match required for each award (cash and in-kind) and how much is secured.
5. Your own rating of renewal likelihood for each award: high, medium or low (and why, in a few words).
6. What each award pays for (staff positions, programs) and who owns its reporting.
7. Annual revenue and monthly operating expenses, if not already given.

Reference: `../../knowledge/grants-management.md` sections 5, 7 and 9; `../../shared/benchmarks.yaml` → `finance.largest_grant_share_flag` and `finance.cash_runway_alert_months`; for federal closeout periods, `../../reference/federal-grants.md` item 4 (verified 2026-12-21). If faith-based, use the org's own terms (`../../shared/faith-and-ministry.md`).

## Steps
1. **Expand every deadline** into real dates for the next 12 months from today's date. Schedules like "30 days after quarter end" become specific dates. Note any date the user must confirm in [brackets].
2. **Back-plan each report** (3nity default heuristic, `grants-management.md` section 5): data pull and draft due 15 business days before the funder deadline; final review 5 business days before. Skip weekends when counting.
3. **Closeouts:** for each award ending within 12 months, start closeout prep 90 days before the end date (3nity default heuristic, section 7). Federal final reports and liquidation are due 120 days after the period ends (90 days for subrecipients, or earlier if the pass-through sets it) per 2 CFR 200.344, verified 2026-12-21. Private: per the grant letter. No-cost extensions on federal awards are requested at least 10 days before the end date (reference item 11).
4. **Renewals:** put each renewal or reapplication date on the calendar with a prep start date the user confirms (suggest 60 days before as 3nity practice).
5. **Portfolio risk**, each rated High / Medium / Low with the arithmetic shown:
   - **Concentration:** each funder's share of annual revenue. Flag any above 25% (`largest_grant_share_flag`, 3nity default heuristic) and the top three above 60% (3nity default heuristic, section 9). Also show the government share.
   - **Reimbursement cash gap:**
     - For each reimbursement award, estimated float = monthly award spending × (lag days ÷ 30). Label it "estimate".
     - Flag lags over 60 days (3nity default heuristic).
     - Compare total float with cash on hand. Months covered after float = (cash on hand − total float) ÷ monthly operating expenses; flag if below `cash_runway_alert_months` (3nity default heuristic).
     - Note late contracts too: government services that start before the contract is signed are funded from the org's own cash.
   - **Cliff dates:** any month in the next 18 months where awards covering more than 10% of the budget end without a renewal decision (3nity default heuristic). Name the staff or programs affected and the date a decision is needed to give notice or find other funding.
   - **Match:** required minus secured, per award and in total.
   - **Renewal odds:** use the user's own rating only. Show dollars at risk = amount of awards rated medium or low, by quarter. Don't assign probabilities yourself.
   - **Reporting load:** reports due per month; flag months with 3 or more when the finance team is under 2 FTE (3nity default heuristic).
6. **Actions:** the top 5, ordered by dollars or deadline at risk, each with owner and date. For concentration and cliff risk, name the decision needed (for example "board decides by {date} whether to fund the position if the grant isn't renewed"), not a fundraising plan.
7. **Offer to save** the calendar once, after the deliverable: as `grants-calendar.csv` (columns: date, award, item, type, owner, funder_deadline, notes) and/or `grants-calendar.ics` (one all-day event per row, each with a unique ID, the item as the title and the award and owner in the description), written only to the user's project folder. Don't overwrite an existing file without asking.

## Output format

### Grants calendar — {org.name}, {start month}–{end month}
Table: Date | Award | Item (report / renewal / closeout / prep milestone) | Funder deadline | Owner | Notes
Sorted by date.

### Portfolio risk heatmap
Table: Award | Share of revenue | Cash gap | Cliff date | Match gap | Renewal (your rating) | Reporting load | Overall
Each risk cell High / Medium / Low, plus a totals row.

### What the numbers show
3–5 bullets with the arithmetic (shares, float estimate, dollars at risk by quarter).

### Actions
Numbered, top 5, each with owner and date.

## Rules
- Never invent award amounts, dates or renewal odds. Bracket missing items and leave them off the risk math.
- Label every heuristic "3nity default heuristic" and every calculated projection "estimate".
- Federal figures only from `federal-grants.md`, with the verified date. Award terms govern where they differ.
- Write files only inside the project folder, and only after the user says yes.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `grants-calendar-and-portfolio-risk` line from `../../shared/cta.md`.
