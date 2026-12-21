---
name: social-enterprise-feasibility-scorecard
description: Score one earned revenue or social enterprise idea on 10 feasibility factors, work unit economics and break-even from the org's numbers, name structure options for counsel, and make a go / not yet / no-go call. Use for "is this business idea feasible", "social enterprise feasibility", "break-even for our cafe".
---

# Social Enterprise Feasibility Scorecard

Follow `../../shared/house-rules.md` throughout.

## What this produces
A scorecard for one idea: 10 factors scored 1–4 with the evidence behind each score, unit economics and break-even arithmetic from the user's numbers, a cash check on start-up losses, structure options named generally for a conversation with counsel, and a go / not yet / no-go call with what would change it. It does not write a business plan, marketing plan or sales copy (rule 10). If the org has no specific idea yet, use the earned-revenue-opportunity-scan skill first.

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.category, org.faith_based, org.state, org.legal_structure, programs, finances.annual_revenue, finances.cash_on_hand, finances.monthly_operating_expenses, finances.operating_reserve_months, finances.financial_review, governance.board_size, team.paid_staff_fte.

Ask in one numbered message (skip anything already answered):
1. The idea in two sentences: what you will sell, to whom, and how it connects to the mission.
2. Demand evidence you have: pre-orders, waitlists, letters of intent, past sales, inquiries (counts, not impressions).
3. Competitors or alternatives your customers use now, and what would make yours different.
4. Unit economics: price per unit (or per hour, seat, contract), variable cost per unit (materials, direct labor, fees), and fixed costs per month (staff, space, insurance, software).
5. Expected volume per month in year 1, and how you arrived at it.
6. Start-up costs (one-time) and where the money would come from (reserves, grant, loan, investor).
7. Who would run it, and do they have industry experience? Has the board discussed the risks and timeline?
8. Does your accounting system track a venture separately? Any licenses, permits or special insurance needed?

Reference: `../../knowledge/earned-revenue-and-campaigns.md` A2 (fit), A3 (factors and rule), A4 (pricing), A5 (structures), A6 (UBIT concepts); `../../reference/revenue-church-museum.md` items 1–4, 6 and 7 and `../../reference/irs-rules.md` item 6 (verified 2026-12-21) for tax flags only.

## Steps
1. **Score the 10 factors** from A3, 1–4 each, citing the user's evidence; no evidence scores 1 or 2, never higher:
   1. Mission fit (A2 scale: core, related, neutral, conflicting; conflicting is an automatic no-go).
   2. Demand (real customers who will pay).
   3. Market (size, competitors, difference).
   4. Capacity (staff time, skills, industry expertise or the ability to hire it).
   5. Systems (separate accounting, pricing, payments, inventory).
   6. Cash (can absorb start-up losses without hurting programs).
   7. Capital source (grants, loans or investment identified).
   8. Board readiness (understands risks, timeline, costs).
   9. Risk and liability (insurance, contracts, licenses).
   10. Tax and structure exposure (flag for review; see step 4).
2. **Unit economics** (show every calculation; label user projections "user estimate"):
   - Contribution margin per unit = price - variable cost per unit. Margin % = margin / price.
   - Break-even units per month = monthly fixed costs / contribution margin per unit. Round up.
   - Compare break-even units with expected volume: volume / break-even = coverage.
   - Monthly profit or loss at expected volume = (volume x margin) - fixed costs.
   - If the price is below full cost (A4), state the planned subsidy per unit and who funds it.
   - If margin is zero or negative, stop the arithmetic and say the model loses money on every sale.
3. **Cash check.** Cumulative cash need = start-up costs + monthly losses until break-even (use the user's ramp, or show a flat-volume case). Compare with cash on hand and reserves. Flag if covering it would drop reserves below 3 months (3nity default heuristic, `../../shared/benchmarks.yaml`). Note A1: few nonprofits run purely on fees; plan for three years, not one.
4. **Tax and structure flags** (concepts from the reference; never conclude):
   - UBI elements: trade or business, regularly carried on, not substantially related; spending profits on the mission does not make it related (item 1). Possible exceptions (item 2) and modifications (item 3).
   - If the org already has another unrelated business, each is computed separately and losses in one generally can't offset another (item 6; irs-rules item 6). 990-T at $1,000 or more of gross UBI.
   - **Structure options to discuss with counsel** (A5, named generally): run it as a program; a separate division with its own books; a wholly owned taxable subsidiary; a single-member LLC; a tandem or hybrid pairing of nonprofit and for-profit. Per reference item 7, a disregarded single-member LLC is treated as a branch or division of the charity for federal tax and information reporting. Payments from a controlled entity can be taxable to the charity (item 3 caveat). Forms, costs and liability protection depend on state law: refer to counsel.
   - A5 signals that a separate entity is worth discussing: large relative to the org, likely unrelated income, liability the charity shouldn't hold, investors wanting equity.
5. **Call it** (3nity default heuristic, A3): any factor scored 1, or an average under 2.5, means **not yet**; conflicting mission fit or negative unit margin means **no-go**; otherwise **go to a limited pilot** with a stop rule. Name the two or three changes that would raise the lowest scores.

## Output format

### Feasibility scorecard — {idea}, {org.name}
Table: Factor | Score (1–4) | Evidence | What would raise it
Average: {x.x} (arithmetic shown).

### Unit economics
Table: Line | Figure | Calculation. Then one sentence on coverage of break-even.

### Cash need
Table: Month | Volume | Profit / loss | Cumulative. Then the reserve check.

### Tax and structure questions for counsel and CPA
Bullets.

### Call: {Go to pilot / Not yet / No-go}
2–3 sentences, plus stop rule or conditions to revisit.

## Rules
- Never invent prices, costs, volumes or demand. Missing numbers go in [brackets] and the affected calculation is marked "incomplete".
- Never recommend a specific legal structure; name options and refer to counsel.
- Tax items are flags, not conclusions.
- No business plan narrative, pitch or marketing copy.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `social-enterprise-feasibility-scorecard` line from `../../shared/cta.md`.
