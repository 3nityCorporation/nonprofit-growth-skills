---
name: major-gift-pipeline-review
description: Review a nonprofit's, ministry's or church's major-gift pipeline from its own prospect summary: asks by stage, weighted value, portfolio load, goal coverage, stalled prospects, moves management and board role, with a plan. Use for "major gift pipeline", "prospect review", "portfolio review", "are we on track for our major gifts goal".
---

# Major Gift Pipeline Review

Follow `../../shared/house-rules.md` throughout.

## What this produces
A pipeline review built only from the summary the user supplies: prospects and ask amounts by stage, a weighted pipeline from the user's own probabilities, portfolio load per relationship manager, coverage of the goal, stalled prospects, a moves-management discipline check, the board's role, and a 90-day pipeline plan. It doesn't research individuals, and it doesn't write proposals, visit scripts or ask letters (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, finances.revenue_mix, fundraising.active_donors_12mo, team.fundraising_staff_fte, governance.board_size, goals.

**Prospect data and privacy.** Ask for a summary keyed by prospect ID or initials, not names or contact details. Use only what the user supplies. Never look up, search for or research any prospect, their wealth, employer or family, on the web or anywhere else. If the user pastes or points to a file in the project folder, analyze it in aggregate and refer to prospects only by the ID or initials given.

Ask in one numbered message (skip anything already answered):
1. Your major-gift threshold (the smallest gift you count as major)?
2. Major-gift goal for this fiscal year (or campaign), and dollars already committed toward it?
3. For each prospect (ID or initials): stage (identified, qualifying, cultivating, ask pending, stewarding, or your own stage names), planned ask amount, your probability of a yes (%), expected close quarter, relationship manager, date of last meaningful contact, and whether a next step is scheduled.
4. How many relationship managers, and what share of each person's time goes to major gifts (ED, development staff, pastor, volunteers)?
5. How often do you hold prospect review meetings, and are contacts logged in a database?
6. What do board members do with prospects: identify, open doors, join visits, ask, thank?

Reference: `../../knowledge/donor-development.md` Sections 6 (mid-level as a feeder), 7 (stages and exit tests, identification sources, moves management, portfolio sizes, pipeline metrics, cost) and 8 (roles); `../../knowledge/funding-streams.md` Section 4. For faith-based orgs, `../../shared/faith-and-ministry.md` Sections 2 and 3.

## Steps
1. **Map stages.** Fit the org's stage names to the generic stages in Section 7 (Identified, Qualifying, Cultivating, Ask pending, Stewarding) and use each stage's exit test to flag prospects that look misplaced (for example, "cultivating" with no proposed amount, purpose or timing).
2. **Pipeline by stage.** For each stage: count, total ask, weighted value = sum of (ask × the user's probability). Show the arithmetic per stage. Never assign probabilities yourself; if missing, report unweighted totals and mark weighted [needs probabilities].
3. **Coverage of the goal.** Gap = goal − committed. Weighted coverage = weighted pipeline closing this year / gap. Unweighted coverage = total asks closing this year / gap. Compare unweighted coverage with a 3:1 starting ratio (3nity default heuristic: plan roughly three dollars in active asks for every dollar still needed). State plainly whether the weighted pipeline closes the gap.
4. **Portfolio load.** Prospects per relationship manager. Compare with the Gonser Gerber 2022 ranges in Section 7 (full-time major-gift staff 100–150 or more, staff with other duties 75–100, executive directors 25–50), sized to the time people really have. Flag overloaded portfolios (more than anyone can contact) and empty ones.
5. **Stalled prospects.** Flag any prospect with no scheduled next step, or no meaningful contact in 90+ days (3nity default heuristic), or sitting in the same stage beyond the org's normal cycle. List by ID with the stall reason. Asks pending with no decision date also stall.
6. **Moves-management discipline.** Check against Section 7: one or two next contacts always scheduled; a planned series of actions before an ask (the source describes six to eight over 12–18 months); every contact asks for something, even if not money; contacts logged so relationships survive staff turnover; regular prospect meetings reviewing the Section 7 pipeline metrics. Mark each In place / Partly / Missing.
7. **Feeding the pipeline.** Is the Identified stage being refilled? Sources from Section 7: lifetime giving, past large gifts or pledges, long steady giving, board and volunteer peer review. A third-party wealth screening is an option the org may choose; flag that it involves donor data and should go through its privacy review. Mid-level donors are a natural feeder (Section 6).
8. **Board involvement.** Map what the board does now against identify, open doors, join visits, ask, thank (Section 8). Recommend one or two specific board moves per quarter.
9. **90-day pipeline plan.** For each stalled or high-value prospect: the next step type (visit, tour, call for advice, proposal, stewardship report), owner and date. Plus portfolio rebalancing and the prospect-meeting rhythm.
10. **What you'd need produced.** List pieces the plan needs (proposals, impact reports for stewarding prospects, a case summary) with purpose and prospect ID. Don't write them.

## Faith-based and church variant
Use "ministry partners" or "generous givers" if preferred. Pastors often carry key relationships; size their portfolio to real time. In congregations, major gifts often come through capital or special-project giving alongside regular giving; keep the general-fund relationship intact (`faith-and-ministry.md` Section 2). For a building or multi-year effort, mention the `capital-campaign-readiness` skill.

## Output format

### Major gift pipeline — {org.name}, {period}
Table: Stage | Prospects | Total ask | Weighted (arithmetic) | Closing this year

### Goal coverage
Goal, committed, gap, weighted and unweighted coverage, each with arithmetic; one-sentence verdict.

### Portfolio load
Table: Relationship manager | Time on major gifts | Prospects | Compared with (Gonser Gerber 2022) | Flag

### Stalled prospects
Table: ID | Stage | Days since contact | Next step scheduled? | Stall reason | Proposed next step | Owner | Date

### Moves-management check
Table: Practice | Status | Fix

### Board involvement
### 90-day pipeline plan
### What you'd need produced

## Rules
- Use only the user's prospects, amounts and probabilities. Never invent or research them.
- Refer to prospects by the ID or initials given; never add names or personal details.
- The 3:1 coverage and 90-day stall rules are 3nity default heuristics; portfolio ranges carry their source and year.

## Close
Put the house-rule 11 professional-review line just before the closing line (donor data privacy; gift agreements and acknowledgments for large or restricted gifts). End with the `major-gift-pipeline-review` line from `../../shared/cta.md`.
