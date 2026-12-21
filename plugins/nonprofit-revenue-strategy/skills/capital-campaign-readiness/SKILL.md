---
name: capital-campaign-readiness
description: Assess a nonprofit's, ministry's or church's readiness for a capital or building campaign: readiness scorecard, gift range chart from your goal, prospect gap, phases, church notes and top risks. Use for "are we ready for a capital campaign", "gift range chart", "building campaign", "feasibility study".
---

# Capital Campaign Readiness

Follow `../../shared/house-rules.md` throughout.

## What this produces
A readiness report: 10 factors scored 1–4 with evidence, a gift range chart worked from the org's own goal, a prospect gap analysis, a phased timeline with progress markers, a campaign cost check, the top five risks, and a ready / build first / not yet call. It does not write the case for support, campaign brochure, pledge cards, appeal letters or campaign web copy (rule 10); it describes what's needed.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, finances.annual_revenue, finances.cash_on_hand, finances.operating_reserve_months, fundraising.*, governance.board_size, team.fundraising_staff_fte, church.tradition, church.polity, church.giving_units, church.average_weekly_attendance, goals.

Ask in one numbered message (skip anything already answered):
1. Campaign goal, what it pays for (build, buy, renovate, endowment, debt payoff), and how firm the cost figures are: bids, architect's estimate, or a guess?
2. Is the project in a current strategic plan? Is there a plan to fund the new space's yearly operating costs?
3. Can you name your top 10 lead prospects and top 100 major-gift prospects? How many of each, today?
4. Board: how many members have given to the campaign or pledged to, and could any one give about 10% of the goal?
5. Who will lead: can the chief executive (or pastor) give 40–50% of their time for the campaign's length? Who staffs it, and is there campaign experience?
6. Feasibility study: done, planned, or not considered? If done, what did it recommend?
7. Annual fund health: last year's donors, retention, and total giving. Any borrowing planned?
8. Churches: tradition and polity, and who must approve the campaign (congregation vote, session, vestry, parish finance council, diocese)?

Reference: `../../knowledge/earned-revenue-and-campaigns.md` Part B (B1 factors and rule, B2 study, B3 phases, B4 gift range method, B5 leadership, B6 church notes). Tax and compliance items: `../../reference/irs-rules.md` item 9 (acknowledgments) and `../../reference/state-solicitation.md` section 1 (registration), verified 2026-12-21. Churches: `../../shared/faith-and-ministry.md` sections 2 and 6.

## Steps
1. **Score readiness** (B1; 1–4 each, evidence cited, no evidence scores 1 or 2):
   1. Case clarity: a clear, costed need tied to the plan.
   2. Strategic plan current.
   3. Project cost certainty (bids or estimate vs guess) and operating costs funded.
   4. Prospect depth: named top 10 and top 100.
   5. Leadership time: CEO or pastor at 40–50% (AFP, 2018).
   6. Board commitment and giving: 100% participation; a potential 10% donor (B5).
   7. Staff capacity and systems: experienced staff, CRM, pledge tracking.
   8. Annual fund strength (AFP calls it helpful, not essential).
   9. Legal basics: determination letter (churches need not apply, though some funders ask for one; faith-and-ministry.md section 6) and registration in states where you'll ask.
   10. Feasibility study status (B2).
2. **Gate** (3nity default heuristic, B1): don't start the quiet phase until prospect depth, leadership time and board giving all score 3 or higher. Call: **ready** (gate met, average 3+), **build first** (gate not met, plan fixable within 6–12 months), **not yet**.
3. **Build the gift range chart** (B4 method; show arithmetic; these are planning shapes, not norms):
   - Goal G from the user.
   - Top gift = 10% of G (scouting campaign guide, 2011, dated). Say the study must confirm such a gift exists.
   - Top ten gifts ≈ one third of G; next hundred ≈ one third; everyone else ≈ one third (same guide, dated). Split gifts 2–10 and the next hundred into two or three levels with round gift sizes; label the split "planning choice".
   - Each level: gifts needed x gift size = subtotal. Subtotals must add to G; show the check and adjust the last level for rounding.
   - Prospects needed = gifts x 3 at the top levels, x 2 lower down (3nity default heuristic).
   - Note AFP (2018): 5–10% of donors give 90–95% of a campaign goal, as a second shape.
4. **Prospect gap:** prospects needed vs named at each level. A gap at the top is the most serious finding. Suggest lowering the goal, phasing the project, or more prospect research, not a bigger public phase.
5. **Timeline and phases** (B3): planning, internal (board and staff first, 100% board), quiet (half the goal per one guide; 70–80%+ before launch per another; 75% by end of leadership phase), public (go public with under about 10% left), close and steward. Give month ranges only from the user's dates; otherwise show phases in order with [dates]. Campaign cost check: over 12% of the goal is high except in unusual cases (scouting guide, 2011, dated; rough check only).
6. **Church building campaigns** (B6; `../../shared/faith-and-ministry.md`): adapt to `church.tradition` and `church.polity` (ask if missing; don't assume one tradition). Include who approves; explain how the goal was set and say plainly if funds pay existing debt; plan the campaign as over-and-above giving and watch general fund giving monthly; consider a fall launch; match pastors and connected leaders to top prospects; pledges usually run two to three years; if borrowing, have the finance committee model debt payments against conservative pledge collection and flag debt-financed property for tax review.
7. **Pledge, gift and compliance items to flag for the CPA** (no rules stated beyond the reference): how multi-year pledges are recorded and reported in financial statements; designated vs general fund gifts and what happens to excess funds; acknowledgments for each single gift of $250 or more (irs-rules item 9) and quid pro quo disclosure for any campaign event or premium over $75; solicitation registration in each state where you'll ask (state-solicitation.md).
8. **Top five risks**, each with an early-warning sign and a mitigation (for example: top-gift gap; leader time; cost overruns; annual fund decline; donor fatigue before the public phase).

## Output format

### Capital campaign readiness — {org.name}, {goal}
Table: Factor | Score | Evidence | Fix before quiet phase
Average and gate result. **Call: {Ready / Build first / Not yet}.**

### Gift range chart
Table: Level | Gift size | Gifts needed | Subtotal | Cumulative | % of goal | Prospects needed | Prospects named | Gap
Arithmetic check line: subtotals = G.

### Phases and timeline
Table: Phase | What happens | Progress marker (source) | Dates

### Church notes (churches only)

### Top five risks
Table: Risk | Early warning | Mitigation | Owner

### Questions for your CPA and attorney
Numbered.

## Rules
- Never invent the goal, costs, prospect counts or gift capacity. Missing values go in [brackets].
- Keep every outside figure with its source and "(dated)" label; never call them norms.
- No case statement, brochure, pledge card or campaign copy.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `capital-campaign-readiness` line from `../../shared/cta.md`.
