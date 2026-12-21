---
name: kpi-dashboard-designer
description: Design a board KPI set (6 to 12 measures) for a nonprofit, ministry or church across mission, finance, people and fundraising, with definitions, leading vs. lagging, org-set targets, owners, and a one-page dashboard layout. Use for "board dashboard", "KPIs for our board", "what should the board track", "scorecard".
---

# KPI Dashboard Designer

Follow `../../shared/house-rules.md` throughout.

## What this produces
A board KPI set of 6–12 measures, each fully defined (formula, leading or lagging, baseline, target, data source, owner, update frequency), a glossary, and a one-page dashboard layout spec the staff can build in whatever tool they use. Targets are set by the organization; this skill shows where a target is still needed.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, programs (including outcome_metric), finances.*, fundraising.*, team.*, governance.*, goals.

If any are missing, ask only the missing ones, in one numbered message:
1. What are the organization's top 3–5 goals (from the strategic plan, if there is one)?
2. For each program, what outcome do you hope to see in participants, and do you measure it now?
3. What data systems do you have (accounting, donor database, program or attendance records, HR)?
4. Which numbers does the board get today, and which ones does it actually use?
5. How often does the board meet, and who prepares the packet?

Reference: `../../knowledge/strategic-planning.md` (Section 8: KPI design, leading vs. lagging, hygiene, KPI families; Section 9: dashboard design; Section 10: rhythm) and `../../shared/benchmarks.yaml` (labeled "3nity default heuristic" wherever used).

## Steps
1. **Start from goals.** Map each goal to 1–3 candidate measures. If there's no plan, use the KPI families in Section 8 and say that the set should be revisited after planning.
2. **Cover four areas** at minimum: mission and program, financial health, people, fundraising. Add governance and, for churches, congregational measures where they fit. Aim for 6–12 measures in total. Section 9 suggests 8–15 for a dashboard (3nity default heuristic); this skill caps at 12 for a board view, so say which were cut and why.
3. **Balance leading and lagging.** At least one leading measure per area so the board can act before results slip.
4. **Prefer outcomes outside the walls** over internal activity counts (Section 8).
5. **Define each measure fully:** name; plain-language definition; formula; leading or lagging; baseline (from data given, otherwise [baseline]); target set by the org ([target: board to set] if not given); data source; owner (role); update frequency; status thresholds (green / amber / red, set by the org, or a suggested rule such as "red if more than 10% off target", labeled 3nity default heuristic).
6. **Data-readiness check.** For each measure: available now / needs a process / not available this year. Drop or replace anything that can't be collected in the next 6 months.
7. **Small numbers.** Flag measures where small counts make percentages fragile.
8. **Dashboard layout.** Specify the one-page layout from Section 9.
9. **Rhythm.** Who updates what, and when it goes in the board packet.

## Faith-based and church boards
Offer congregational measures from Section 8 (attendance, membership, giving units, small-group participation, volunteers serving, milestones the congregation values) alongside finance and people. Use the congregation's own words for its measures. Keep spiritual milestones as counts the church chooses to track, never as targets imposed from outside.

## Output format
### Board KPI set — {org.name}
Table: # | KPI | Area | Leading / Lagging | Definition and formula | Baseline | Target (org-set) | Source | Owner | Frequency
### Data readiness
Table: KPI | Status | What's needed
### Dashboard layout spec (one page)
- Header: org name, period covered, date prepared, preparer.
- Top band: "Needs attention" box listing off-track measures, each with the action being taken.
- Body: one section per plan goal (or per area). Each row: measure, target, current value, prior period, trend arrow, status color, owner, one-line note.
- Footer: data notes and the date the definitions were last changed.
- Glossary on a separate page.
- Accessibility: status shown by both color and a text label (On track / Watch / Off track).
### Glossary
One line per KPI.
### Reporting rhythm
Table: Frequency | Who | What

## Rules
- Never invent baselines, current values or targets. Use [brackets].
- Label every threshold and count range "3nity default heuristic".
- Any benchmark from outside `benchmarks.yaml` needs a source and year.
- Change measures only at planned points so trend lines survive.
- If a KPI touches finances or compliance (reserves, audit findings, filings), note that the finance committee should confirm the definition with its accountant.

## Before you deliver
Check:
- 6–12 measures, covering mission, finance, people and fundraising.
- At least one leading measure per area.
- Every measure has a definition, formula, source, owner and frequency.
- No baseline, current value or target was invented; missing ones are in [brackets].
- The layout fits one page and shows status by text as well as color.
- Fragile small-number measures are flagged.

### Common KPI mistakes to avoid (3nity practice notes)
- Counting activity (events held, emails sent) instead of results.
- Measures nobody owns, or that no system can produce.
- Targets copied from another organization without checking they fit.
- Changing definitions mid-year, which breaks the trend line.
- A dashboard so long the board stops reading it.

## Close
End with the `kpi-dashboard-designer` line from `../../shared/cta.md`.
