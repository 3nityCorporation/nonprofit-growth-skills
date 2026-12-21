---
name: funding-mix-check
description: Diagnose a nonprofit's, ministry's or church's revenue mix and concentration risk, then recommend the next two funding streams to build with a 90-day first step for each. Use for "funding mix", "diversify our revenue", "are we too dependent on grants", "where should our money come from", "we rely on one big funder".
---

# Funding Mix Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A one-page funding mix diagnostic: current mix, concentration risk, donor health, and the two funding streams to build next, each with a 90-day first step and a day-90 success metric.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, finances.revenue_mix, fundraising.*, team.fundraising_staff_fte, goals.

If any of these are missing, ask only the missing ones, in one numbered message:
1. Annual revenue (last full fiscal year)?
2. Roughly what % comes from: individual gifts, major gifts, foundation grants, government grants, corporate, events, earned income/fees, other?
3. How many donors gave in the last 12 months, and about what % gave again from the year before?
4. How many paid staff spend most of their time on fundraising?
5. What's the main money goal for the next 12 months?

Reference: `../../shared/benchmarks.yaml` (heuristics) and `../../knowledge/funding-streams.md` (readiness, risks and first steps for each stream).

## Steps
1. **Normalize** the mix to 100%. If the numbers don't add up, say so and show the normalized version.
2. **Score concentration** with `benchmarks.yaml` → `funding_mix`:
   - Largest single source share → risk level (low / moderate / high / critical).
   - Count of sources at 10% or more → diversity count, compared with `healthy_diversity_count`.
   - Flag government grants above `government_grant_flag` separately (policy and reimbursement-timing risk).
   - Churches and congregations: a high share from congregational giving is normal. Report the formula's level, then explain that the real exposure is dependence on one congregation's capacity, not on one funder. Use the number of givers and the recurring share to judge it.
3. **Donor health** (only if data was given): retention, recurring-donor share, average gift. Label each comparison "3nity default heuristic". If retention is compared with a published figure, it must come from `sourced:` with its year.
4. **Choose the next two streams.** Use the org's category, size, staff capacity and goal, and the readiness guidance in `funding-streams.md`. Prefer streams that:
   - Lower the top concentration.
   - Fit current capacity. Example: no major-gift program with 0 fundraising FTE and no board engagement; suggest monthly giving or a mid-level program instead.
   - For faith-based orgs, consider recurring giving, church and ministry partnerships, donor-advised fund (DAF) gifts and planned giving.
5. **Write a 90-day first step** for each stream: specific, with an owner and a number to hit.
6. **Pick one stream to avoid for now**: attractive, but a poor fit for current capacity.

## Output format

### Funding Mix Snapshot — {org.name}
Table: Source | % | $ (only if revenue is known)

### Concentration risk: {level}
2–3 sentences: why, and what happens to the budget if the top source drops 25% (show the dollar amount if revenue is known).

### Donor health
Bullets, each with the value and the labeled comparison. Leave this section out if there's no data.

### Build next
For each of the 2 streams:
**{Stream}** — why it fits (1–2 sentences) — **90-day first step** — **Day-90 success metric**

### What not to do yet
One stream that looks attractive but doesn't fit current capacity, and why.

## Rules
- Never recommend more than two new streams.
- Never present heuristics as industry facts.
- If revenue is under $250K, keep every step doable by volunteers plus one staff member.
- Show the arithmetic for any dollar figure you calculate.

## Close
End with the `funding-mix-check` line from `../../shared/cta.md`.
