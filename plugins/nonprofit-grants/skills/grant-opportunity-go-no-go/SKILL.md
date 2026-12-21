---
name: grant-opportunity-go-no-go
description: Score one grant opportunity for a nonprofit, ministry or church: disqualifiers first, a weighted fit score, the true cost of applying and managing the grant, and a Go / Go with conditions / No-go decision with reasons. Use for "should we apply for this grant", "go/no-go on this RFP", "is this grant worth it", "true cost of this grant".
---

# Grant Opportunity Go / No-Go

Follow `../../shared/house-rules.md` throughout.

## What this produces
A one-page decision memo for one opportunity: disqualifier check, weighted score, true-cost calculation (cost to win and manage the grant, and the net grant), risks, and a decision of Go, Go with conditions, or No-go, with named conditions and a 10-day next-step list if it's a go.

## Inputs
The user pastes the guidelines, RFP or notice, or a summary. Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.legal_structure, org.region, org.state, programs, finances.annual_revenue, finances.revenue_mix, finances.cash_on_hand, finances.federal_awards_annual, finances.financial_review, team.paid_staff_fte, team.fundraising_staff_fte, goals.

Ask only what's missing, in one numbered message:
1. Paste the guidelines or RFP, or give: funder name and type, amount range, deadline, geography, eligibility, award period, match requirement, payment method (advance or reimbursement), indirect cost limit, reporting.
2. Which program or project is this for, and does it advance your current plan or goals?
3. Any relationship with this funder: past grants, a conversation with a program officer, a board or staff connection?
4. Hours you'd expect: writing, program input, finance and budget, leadership review; and, if awarded, reporting and compliance per year. If unknown, say so.
5. Loaded hourly cost for each role involved (salary plus benefits), or a single blended rate. If you don't give one, the cost is shown in hours only.
6. Who else is applying, if known, and how many awards the funder expects to make?

Reference: `../../knowledge/grant-seeking.md` (sections 1, 3, 4, 10), `../../reference/federal-grants.md` (items 1, 3, 9, 11; verified 2026-12-21) for federal or federal pass-through funds. Churches and ministries: `../../shared/faith-and-ministry.md` section 6.

## Steps
1. **Classify the funder** by type (grant-seeking.md section 1). Use only facts from the user's paste, the org's records or a source the user names. If the user wants prospect facts (typical grant size, past grantees), use only what they supply from the funder's guidelines or 990-PF, with source and date. Never invent funders, grant sizes, deadlines or program officers; write "unknown".
2. **Disqualifiers first.** Any one makes it a No-go regardless of score: ineligible applicant type, geography or population; required match the org can't meet with committed funds (pending funds don't count); deadline the org can't meet including lead times; required registration not achievable in time (federal: SAM.gov and UEI, item 9); mission drift the board wouldn't approve. Churches: check whether the funder requires a determination letter or 501(c)(3) proof (faith-and-ministry.md section 6).
3. **Score the six dimensions** 1–5 with an evidence note each, weighted per grant-seeking.md section 4 (3nity default heuristic): mission and strategy alignment 25, eligibility and compliance feasibility 20, program capability and readiness 20, financial viability and cost recovery 15, competitiveness 10, workload and risk 10. Weighted score = sum of (score ÷ 5 × weight). Show the math.
4. **True cost of the grant.** Show arithmetic, every input labeled as the org's figure or "estimate":
   - Cost to win = application hours × hourly rate, by role.
   - Cost to manage = (reporting and compliance hours per year × rate × years) + any new systems, audit or match cash.
   - Unrecovered indirect = indirect costs the work generates minus what the funder allows. Federal: if the org has no negotiated rate it may charge up to 15% of modified total direct costs (de minimis rate, item 3, verified 2026-12-21); the notice may set its own limit, so read it.
   - Net grant = award − cost to win − cost to manage − unrecovered indirect − match the org must fund.
   - If hours weren't given, say so. The knowledge file's median of 20 application hours and 10 reporting hours per foundation grant is dated (2008 data); show it only as a rough sense of scale, never as the org's figure.
   - Reimbursement grants: compare months of expenses the org must carry with finances.cash_on_hand.
5. **Federal flags** (if federal or pass-through): single audit exposure if total federal spending would reach $1,000,000 in a fiscal year (item 1); prior-approval rules that limit changes after award (item 11); the pending 2026 OMB proposed rule, not final as of 2026-12-21. Faith-based orgs: explicitly religious activities must be separate from federally funded ones and voluntary (faith-and-ministry.md section 6; confirm current program rules).
6. **Decide** (3nity default heuristic): below 60 No-go unless leadership overrides in writing; 60–74 Go with conditions, each condition named with owner and date; 75+ Go if owners commit the hours. A negative or near-zero net grant moves the decision down one level unless the grant opens a strategic relationship the org names.
7. **Timing check**: when money would arrive versus when the program needs it.

## Output format

### Go / No-go — {funder or opportunity} for {org.name}
**Decision: {Go / Go with conditions / No-go}** — score {n}/100 — confidence High / Medium / Low, with one line on why.

### Disqualifier check
Table: Test | Pass / Fail / Unknown | Evidence

### Weighted score
Table: Dimension | Weight | Score 1–5 | Weighted | Evidence

### True cost
Table: Item | Hours | Rate | Cost | Source (org figure / estimate), then the net grant line with the math.

### Risks and conditions
Bullets, each with owner and date.

### Next 10 days (if Go)
Numbered actions with owners. For a No-go: what would need to change to reconsider, and when.

## Rules
- Never invent funder facts or rank funders the user didn't supply.
- The weights and cutoffs are a 3nity default heuristic; say so, and let leadership adjust them.
- Federal figures only from `../../reference/federal-grants.md`, with its verified date.
- Don't write the proposal; for drafting, point to the `grant-proposal-drafter` skill by name.

## Close
If the opportunity is federal or federal pass-through, put the house-rule 11 professional-review line just before the closing line. End with the `grant-opportunity-go-no-go` line from `../../shared/cta.md`.
