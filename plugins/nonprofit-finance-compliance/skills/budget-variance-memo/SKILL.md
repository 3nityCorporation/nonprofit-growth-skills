---
name: budget-variance-memo
description: Compare a nonprofit's, ministry's or church's actual results with budget, flag material variances under a stated rule, classify them, forecast year end and write the finance committee memo. Use for "budget vs actual", "variance report", "why are we over budget", "explain the variances", "year-end forecast", "finance committee memo".
---

# Budget Variance Memo

Follow `../../shared/house-rules.md` throughout.

## What this produces
A variance analysis and a one-page memo for the finance committee: a budget-to-actual table, the material lines under a stated materiality rule, each classified as timing or permanent and favorable or unfavorable, drivers taken only from what staff report, a year-end forecast with the arithmetic shown, and recommended actions with owners.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.fiscal_year_end, finances.annual_revenue, finances.monthly_operating_expenses, governance.committees.

Ask only for what's missing, in one numbered message:
1. Which period does this cover, and how many months of the fiscal year have passed?
2. Please paste or attach year-to-date budget and actual by line. An export or CSV is fine.
3. The full-year budget by line, for the year-end forecast.
4. Is the budget spread by month to match when income and costs really happen, or divided evenly by 12?
5. Does the board have a variance or materiality policy? If not, the 3nity default will be used and stated.
6. Which lines are funded by restricted grants or gifts?
7. What do staff know about the causes: late grants, one-time costs, vacancies, price changes, enrollment, attendance? Notes in any form.

Reference: `../../knowledge/financial-management.md` (section 5.3 for re-forecasting, section 8 for materiality and write-up) and `../../shared/benchmarks.yaml` → `finance.variance_materiality`.

## Steps
1. **Tidy and tie.** Confirm the lines add up to the reported totals and that revenue and expense signs are consistent. Report any break as "Does not tie: {item}, difference ${x}" and don't adjust it.
2. **Phase the budget.** If the budget is only annual, year-to-date budget = annual budget × months elapsed ÷ 12. Say so, and warn that seasonal lines (year-end giving, events, summer programs) will show false variances under an even split.
3. **Compute each line**: variance $ = actual − budget; variance % = variance $ ÷ budget. Favorable means revenue above budget or expense below budget. Unfavorable is the reverse. Show the arithmetic for each flagged line.
4. **Apply the materiality rule and state it at the top of the memo.** Use the board's policy if it has one. Otherwise use `finance.variance_materiality` ("10% and $5,000 on a line, or any line the board flagged", labeled "3nity default heuristic"). Also flag, labeled the same way (`financial-management.md` section 8.1):
   - any variance on a restricted-grant line, because overspending there may not be recoverable;
   - a line that has missed in the same direction three months running, if monthly data is given;
   - any set of variances that turns a budgeted surplus into a deficit.
   For a very large or very small budget, offer the knowledge file's alternative of 1% of total annual expenses in place of $5,000, and say which was used.
5. **Classify each material line**:
   - **Timing** (will reverse: a grant recorded late, a bill paid early) or **permanent** (won't reverse: a lost grant, a rate increase).
   - Driver type: timing, volume, price, mix or one-time.
   - The cause comes only from the user's notes. If a cause is unknown, list the line in "Causes to confirm" with the person who would know, and ask in one message before finalizing. Never supply a plausible-sounding cause.
6. **Forecast year end** for each material line, showing the arithmetic:
   - Timing variance: forecast = annual budget.
   - Permanent variance: forecast = annual budget + the variance to date, or the run rate (YTD actual ÷ months elapsed × 12) if staff say the trend will continue. State which.
   - Lines without a material variance: forecast = annual budget.
   Then total the forecast surplus or deficit and compare it with the budgeted one. Note any cash effect separately (for example, a reimbursement that is earned but not yet paid).
7. **Recommend actions**: for each unfavorable permanent variance, one or two options (adjust spending, re-forecast, seek a budget amendment, talk to the funder), each with an owner and date. Revenue gaps may call for fundraising. Name the effort and its target, don't write it (rule 10).
8. **Write the memo** (one page) for the finance committee.

## Restricted and church notes
- Underspending a restricted grant usually means revenue is released later too. Check both sides before calling it favorable.
- Overspending a restricted line may leave the excess for unrestricted funds to cover. Flag it as a decision.
- Churches: giving lines often follow the church calendar. Compare with the same period last year if given. Keep church-designated funds and donor-restricted gifts on separate lines. Address the memo to the finance committee or council the church uses.

## Output format
### Budget vs. actual — {org.name}, {period}
Materiality rule used: {rule and its label}
Table: Line | YTD budget | YTD actual | Variance $ | Variance % | Fav/Unfav | Material?

### Material variances
Table: Line | Variance $ | Timing or permanent | Driver | Cause (user's) | Year-end effect

### Causes to confirm
Line | Question | Who would know. Leave this out if none.

### Year-end forecast
Table: Line | Annual budget | Forecast | Difference | Method. Then: budgeted surplus/deficit ${a} → forecast ${b} (arithmetic shown).

### Recommended actions
Table: Action | Line | Owner | By when

### Memo to the finance committee
To / From / Date / Re. Four short paragraphs: the headline, what drove it, the year-end outlook, decisions requested.

## Rules
- Never invent causes, figures or staff explanations.
- State the materiality rule used, and its source or label, every time.
- Show arithmetic for every variance and forecast figure you calculate.
- Don't net favorable and unfavorable lines to hide a problem. Show both.

## Close
*Review this with qualified legal and accounting professionals before relying on it. Rules change; figures are current only as of the dates shown.*

End with the `budget-variance-memo` line from `../../shared/cta.md`.
