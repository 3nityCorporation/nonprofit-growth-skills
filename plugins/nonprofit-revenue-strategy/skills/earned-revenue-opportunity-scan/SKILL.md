---
name: earned-revenue-opportunity-scan
description: Inventory a nonprofit's, ministry's or church's skills, space, IP and audiences, screen earned revenue options for mission fit, demand, capacity, risk and UBIT flags, and shortlist three with validation tests. Use for "earned revenue ideas", "how can we make money from what we do", "should we charge fees", "rent our building".
---

# Earned Revenue Opportunity Scan

Follow `../../shared/house-rules.md` throughout.

## What this produces
An asset inventory, a screened long list of earned revenue options by model type, and a shortlist of three, each with the cheapest test that would prove or disprove demand in 60–90 days. It screens; it does not build a business plan, set final prices or write sales or marketing copy (rule 10). For a full score of one idea, hand off to the social-enterprise-feasibility-scorecard skill.

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.category, org.faith_based, org.legal_structure, programs, audiences, finances.annual_revenue, finances.revenue_mix.earned_income, finances.cash_on_hand, finances.operating_reserve_months, team.paid_staff_fte, team.active_volunteers, church.*, museum.*, goals.

Ask in one numbered message (skip anything already answered):
1. **Skills:** what does your staff know how to do that others ask about or pay for elsewhere (training, assessment, consulting, a trade)?
2. **Facilities and equipment:** space, kitchen, vehicles, parking, land, studios or equipment, and when they sit idle. Is any of it bought with a loan or mortgage?
3. **Intellectual property:** curricula, toolkits, research, data, methods, a recognized name, collections or content.
4. **Audiences:** who already comes to you (clients, members, visitors, alumni, families, congregation, partner agencies) and roughly how many.
5. **Evidence:** has anyone asked to buy, license or rent something from you? Any past sales, waitlists or inquiries?
6. **Limits:** how much staff time and start-up cash could you put toward a test without hurting programs? Anything the board has ruled out?

Reference: `../../knowledge/earned-revenue-and-campaigns.md` Part A (A1 models, A2 fit scale, A3 factors, A4 pricing, A6 UBIT concepts); `../../knowledge/funding-streams.md` section 10 and "Choosing the next stream by capacity"; `../../reference/revenue-church-museum.md` items 1–4 (verified 2026-12-21) for UBIT flags only. Churches: `../../shared/faith-and-ministry.md` section 6.

## Steps
1. **Inventory assets** in four groups: skills, facilities and equipment, intellectual property, audiences. Record only what the user named.
2. **Generate candidates** by pairing assets with the model types in A1: fee for service, pay for results, social enterprise, licensing, rentals, retail, memberships with benefits. Aim for 6–10 candidates; each is a category plus the asset it uses (for example, "licensing: the after-school reading curriculum to other agencies"). No invented market sizes or prices.
3. **Screen each candidate** on five lenses:
   - **Mission fit** using the A2 scale: core, related, neutral or conflicting. Conflicting stops here.
   - **Market evidence:** only what the user reported (inquiries, past sales, waitlists). None = "untested".
   - **Capacity:** staff time and skills needed against what the user said is available.
   - **Risk:** liability, wear on facilities, pricing out the people you serve, reputation, mission drift signs (A2).
   - **UBIT flag** (revenue-church-museum items 1–4, concepts only): is it a trade or business, regularly carried on, and not substantially related? Note possible exceptions (substantially all volunteer labor, donated goods) and modifications (real-property rent, royalties), and the caveats: services provided with space, personal property over 10% of rent, debt-financed property, payments from a controlled entity. Mark "flag for CPA" or "likely low concern, confirm"; never conclude.
4. **Apply capacity guardrails** from funding-streams.md: under $250K revenue, earned income only if it is a simple fee for something already done. Reserves under 3 months (3nity default heuristic, `../../shared/benchmarks.yaml`): no option that needs start-up losses.
5. **Shortlist three.** Prefer core or related fit, some existing demand signal, low start-up cost and low UBIT concern. At most one neutral-fit option, and only with tax review.
6. **Design a validation test for each**: what you will offer, to whom, how many responses or sales count as a pass (user sets the number; suggest a placeholder), cost cap, owner, 60–90 day deadline. Examples: a priced pilot workshop for partner agencies; a letter of intent from three likely licensees; a two-month rental trial with a written agreement and certificate of insurance.
7. **Faith-aware:** for churches, consider tradition and polity before facility rentals (who approves, whether uses fit the congregation's practice); note rental income may be taxable if unrelated, and that churches still file 990-T at $1,000 or more of gross UBI (faith-and-ministry.md section 6).

## Output format

### Earned revenue opportunity scan — {org.name}
Table: Asset group | Assets named

### Screened candidates
Table: Candidate (model + asset) | Mission fit | Market evidence | Capacity | Risk | UBIT flag | Result (shortlist / hold / stop)

### Shortlist
For each of 3: **{Candidate}** — why it made the list (1–2 sentences) — **Validation test** (offer, audience, pass mark, cost cap, owner, deadline) — **Questions for the CPA**.

### Not now
One or two attractive ideas held back, and what would change that.

## Rules
- Never invent demand, prices, market sizes or revenue projections. Estimates the user asks for are labeled "estimate" with the arithmetic.
- Earned revenue supplements, not replaces, fundraising (A1). Say so if the org is counting on it to close a gap fast.
- UBIT findings are flags for professional review, never conclusions.
- No sales pages, product descriptions or promotional copy.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `earned-revenue-opportunity-scan` line from `../../shared/cta.md`.
