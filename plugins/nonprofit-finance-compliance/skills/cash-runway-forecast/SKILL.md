---
name: cash-runway-forecast
description: Build a 13-week and/or 12-month cash forecast for a nonprofit, ministry or church from your own figures, with runway in months, the low-point date, alerts, three scenarios and actions to extend runway. Use for "cash flow forecast", "how long will our cash last", "cash runway", "13-week cash", "can we make payroll", "grant payment is late".
---

# Cash Runway Forecast

Follow `../../shared/house-rules.md` throughout.

## What this produces
A cash forecast built on when money actually moves: a weekly grid for the next 13 weeks, a monthly grid for the next 12 months, or both. It shows runway in months, the lowest projected balance and its date, alerts against the runway heuristic, a base case plus two stress scenarios (grant delay and revenue shortfall), and a short list of actions to extend runway, each with an owner and its cash effect.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.fiscal_year_end, finances.annual_revenue, finances.revenue_mix, finances.cash_on_hand, finances.monthly_operating_expenses, finances.operating_reserve_months, finances.federal_awards_annual.

Ask only for what's missing, in one numbered message:
1. Horizon: 13 weeks, 12 months, or both? What start date?
2. Opening cash by account, split into unrestricted, donor-restricted and board-designated.
3. Expected receipts by source: amount, expected date, whether it's restricted, and how sure you are (committed in writing / likely / possible).
4. Payroll: net pay per run, pay frequency, next pay date, and employer taxes and benefits per run.
5. Committed payments: rent or mortgage, loan payments, insurance, key vendors, and any large one-time costs, with dates.
6. For reimbursement grants: how long after you spend does the money usually arrive?
7. Any line of credit (limit and amount drawn) and any minimum cash balance the board has set?
8. For churches: weekly or monthly giving for the last 12 months, if you have it, so seasonal patterns come from your own history.

Reference: `../../knowledge/financial-management.md` (section 6 for forecast build, gap responses and runway formulas; section 7.3 for reserve months) and `../../shared/benchmarks.yaml` → `finance.cash_runway_alert_months`.

## Steps
1. **Set up the grid.** Weekly columns for a 13-week view, monthly columns for a 12-month view. Rows:
   - Opening unrestricted cash.
   - Receipts by source, with restricted receipts on their own lines.
   - Payroll (net pay plus taxes and benefits on their actual dates).
   - Committed payments, then other operating payments.
   - Spending funded by restricted money, on its own lines.
   - Net change; closing unrestricted cash; closing restricted cash.
2. **Place receipts by real timing.** Reimbursement grants land on the lag the user gave. Pledges land on their schedule. Year-end or seasonal giving lands in the months it arrived in the user's history. If no history is given, spread general giving evenly and label it "estimate: even spread, no history provided".
3. **Base case** = committed receipts + likely receipts on their stated dates. "Possible" receipts stay out of the base case and appear in a separate line below the grid as upside.
4. **Compute runway** using `financial-management.md` section 6.3, showing the arithmetic:
   - Gross runway (months of cash) = opening unrestricted cash ÷ monthly cash operating cost.
   - Net runway = opening unrestricted cash ÷ net monthly burn, when burn is positive. If receipts cover outflows, say "cash-positive over the horizon" instead of a runway figure.
   - Low point: the lowest closing unrestricted balance in the grid and the week or month it occurs.
5. **Alerts.** Flag each of these with the period it happens:
   - Runway under `finance.cash_runway_alert_months` (label "3nity default heuristic") or the board's own minimum.
   - Closing unrestricted cash below the next payroll plus 30 days of committed payments.
   - Closing unrestricted cash below zero while restricted cash is positive. That means restricted money is paying general bills. Say it plainly and put it first.
   - Line of credit drawn past half its limit, if a line exists.
6. **Scenarios.** Rerun the grid twice and show only the summary rows:
   - **Grant delay**: the largest reimbursement or grant receipt arrives later by the lag the user names. If they don't name one, test 30 and 60 days and label it "assumption".
   - **Revenue shortfall**: unrestricted contributed revenue falls by a percentage the user picks. If they don't pick, test 15% and label it "assumption".
   For each: new low point, low-point date, runway, and which alerts fire.
7. **Actions to extend runway.** Choose from the timing and income options in `financial-management.md` section 6.2. Keep timing fixes (they move cash) separate from income or cost fixes (they change the total). For each: owner, the period it would affect, and the cash effect in dollars, labeled "estimate" unless the user supplied it. Fundraising actions are named and sized, not written (rule 10).
8. **Offer once** to save the base-case grid as a CSV in the user's project folder (for example `cash-forecast-{start-date}.csv`), with one row per line item and one column per period.

## Faith-based and church notes
- Many congregations see giving swing around holidays and summer. Use the church's own history for this. Never assume a pattern.
- Keep designated funds, benevolence funds and building funds out of free cash unless the church confirms they are church designations it can lawfully redirect. Donor-restricted gifts stay restricted.
- Use "giving" and "offerings" for receipt lines.

## Output format
### {org.name} — Cash Forecast from {start date}
Opening position: unrestricted ${x} | restricted ${y} | board-designated ${z}

### Runway summary
Table: Measure | Base case | Grant delay | Revenue shortfall
Rows: gross runway (months), net runway (months), low point ($), low-point date, alerts fired.

### 13-week grid (if requested)
Table: rows from step 1; columns week 1 to week 13.

### 12-month grid (if requested)
Table: rows from step 1; columns month 1 to month 12.

### Alerts
Each alert: what, when, how far below the threshold.

### Actions to extend runway
Table: Action | Type (timing / income / cost) | Owner | Period affected | Cash effect

### Assumptions log
Every timing assumption, estimate and label, with the date it was made.

## Rules
- Never invent receipts, payments or balances. Missing items show "[not provided]" in the grid.
- Never count restricted or board-designated cash as available to pay general bills.
- Show the arithmetic for runway and every calculated total.
- Label `benchmarks.yaml` thresholds "3nity default heuristic". Scenario percentages and lags not given by the user are labeled "assumption".
- Write files only inside the user's project folder, and only after the user agrees.

## Close
*Review this with qualified legal and accounting professionals before relying on it. Rules change; figures are current only as of the dates shown.*

End with the `cash-runway-forecast` line from `../../shared/cta.md`.
