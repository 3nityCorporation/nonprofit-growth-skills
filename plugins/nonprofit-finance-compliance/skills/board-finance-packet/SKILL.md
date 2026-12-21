---
name: board-finance-packet
description: Assemble a board or finance committee packet for a nonprofit, ministry or church from the figures you provide: metrics dashboard, treasurer narrative, restricted funds, board questions and decisions. Use for "board finance packet", "treasurer's report", "finance committee report", "monthly financials for the board", "explain our financials to the board".
---

# Board Finance Packet

Follow `../../shared/house-rules.md` throughout.

## What this produces
A ready-to-send finance packet for one reporting period: a one-page dashboard of key measures (with the arithmetic shown), a plain-language treasurer narrative of what changed and why, a restricted-funds roll-forward, a short list of questions the board should ask, and the decisions the board is being asked to make. It uses only figures the user supplies. Anything missing is marked, never filled in.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.legal_structure, finances.fiscal_year_end, finances.annual_revenue, finances.revenue_mix, finances.cash_on_hand, finances.monthly_operating_expenses, finances.operating_reserve_months, finances.financial_review, governance.committees, governance.board_meetings_per_year.

Ask only for what's missing, in one numbered message:
1. Which period does this cover, and when is the meeting?
2. Please paste or attach the statement of financial position (this period end and last fiscal year end) and the statement of activities, year to date against budget. An export or CSV from the accounting system is fine.
3. Cash balances by account. How much is donor-restricted, and is there a board-designated reserve?
4. Receivables and payables: totals, the amount over 90 days old, and any grant money spent but not yet reimbursed.
5. Restricted funds: for each one, the opening balance, new gifts, amounts released and closing balance (or your tracker).
6. What changed this period and why? Staff notes in any form. The narrative will use only these.
7. What decisions do you need from the board, and are there follow-ups from the last meeting?
8. Does the board have a reserve target or a variance policy? If not, the 3nity default heuristics will be used and labeled.
9. Compliance items you know of: filings due, audit or review status, insurance renewals, payroll tax status.

Reference: `../../knowledge/financial-management.md` (sections 2, 3, 6.3, 7.3, 8 and 9 for statement content, formulas and packet contents) and `../../shared/benchmarks.yaml` → `finance`.

## Steps
1. **Check that the numbers hold together** before using them:
   - Total assets = total liabilities + total net assets.
   - Closing restricted-fund balances add up to "net assets with donor restrictions".
   - Ask whether every bank account is reconciled through period end. If not, say so at the top of the packet.
   Report each break as "Does not tie: {item}, difference ${x}". Don't adjust the numbers yourself.
2. **Build the dashboard** (five to eight measures; keep the same set every period so trends mean something). Show the formula and arithmetic for each. Use the formulas in `financial-management.md` section 6.3 and 7.3 and say which version you used.
   - Unrestricted cash and months of cash = unrestricted cash ÷ monthly cash operating cost.
   - Months of operating reserve, compared with `finance.operating_reserve_months` bands (label "3nity default heuristic") or the board's own target.
   - Year-to-date revenue, expense and surplus or deficit against budget.
   - Net assets without and with donor restrictions, compared with last year end.
   - Receivables total and share over 90 days; grant money awaiting reimbursement.
   - Current ratio, if current assets and liabilities are given.
   - Largest revenue source share, flagged against `finance.largest_grant_share_flag` when grant detail is given.
   Any measure without data shows "[not provided]".
3. **Restricted funds.** Roll each fund forward (opening + new gifts − releases = closing). Run the cash test: restricted cash on hand should be at least the unspent restricted balance already received. If it's lower, state the shortfall in dollars and put it in the decisions section.
4. **Material variances.** Flag lines using the board's policy, or the `finance.variance_materiality` default (state which). List only the flagged lines with the cause the user gave. For a full analysis, point to the `budget-variance-memo` skill.
5. **Treasurer narrative** (150–250 words, plain language, no jargon a volunteer board member wouldn't know). Cover: where cash stands, how the year is tracking against budget, what changed since last period and why, and what's ahead. Use only the causes the user supplied. Where a cause is unknown, write "[cause to confirm with {owner}]".
6. **Questions the board should ask**: five to eight, tied to this period's numbers (for example, "Cash covers 1.8 months; what is the plan if the state reimbursement slips again?"). Not generic.
7. **Decisions needed**: each stated as a clear request with the supporting figure, the options, and the date it's needed by. Include repair of any restricted-cash shortfall and any budget amendment the variances call for.
8. **Compliance notes**: list only what the user reported, plus a "[status not provided]" line for each standard item they didn't mention (annual return, audit or review, insurance, payroll taxes).

## Faith-based and church notes
- Churches often report to a finance committee and the congregation approves the budget. Address the packet to the right body.
- Separate church-designated funds (the church created them; unrestricted in accounting terms) from donor-restricted gifts. See `financial-management.md` section 13.
- Show benevolence fund activity as a total with the number of requests approved. Never list recipients.
- Use "giving" and "offerings" for contribution lines unless the church uses other words.

## Output format
### {org.name} — Finance Packet, {period}
Status line: books closed through {date}; bank reconciliations complete / not complete.

### Dashboard
Table: Measure | This period | Last period or year end | Target or band | Arithmetic

### Treasurer's report
The narrative from step 5.

### Budget vs. actual highlights
Table: Line | YTD budget | YTD actual | Variance $ | Variance % | Cause (user's) | Timing or permanent

### Restricted funds
Table: Fund | Opening | New gifts | Released | Closing. Then the cash test result.

### Questions for the board

### Decisions requested
Numbered: Request | Why (figure) | Options | Needed by

### Compliance notes

### Data gaps
Every "[not provided]" item in one list, so staff can fix it before the next packet.

## Rules
- Never fabricate or estimate a figure about the organization. Calculated figures show their arithmetic.
- Show a trend only when the user gave prior-period numbers.
- Don't count restricted or board-designated cash as available operating cash.
- Flag negative unrestricted net assets alongside positive restricted net assets as a warning sign (`financial-management.md` section 2).
- Every benchmark is labeled "3nity default heuristic" unless it's the board's own policy.

## Close
*Review this with qualified legal and accounting professionals before relying on it. Rules change; figures are current only as of the dates shown.*

End with the `board-finance-packet` line from `../../shared/cta.md`.
