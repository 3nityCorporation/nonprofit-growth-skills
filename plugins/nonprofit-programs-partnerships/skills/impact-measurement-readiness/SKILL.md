---
name: impact-measurement-readiness
description: Score a nonprofit's, ministry's, church's or museum's readiness to measure program outcomes (theory of change, indicators, data systems, staff capacity, culture of use, ethics and consent), sized to the org, with a 90-day plan. Use for "are we ready to measure impact", "where do we start with outcomes", "evaluation readiness", "we only count attendance".
---

# Impact Measurement Readiness

Follow `../../shared/house-rules.md` throughout.

## What this produces
A readiness scorecard across six areas, the org's overall readiness level (0 to 3), a proportionality check (how much measurement fits its size and the decisions at stake), the three biggest gaps, and a 90-day plan with owners. It assesses and plans; it doesn't write impact reports, stories or donor-facing copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.mission, programs (name, description, people_served_per_year, outcome_metric), finances.annual_revenue, team.paid_staff_fte, team.active_volunteers, goals.

Ask only what's missing, in one numbered message:
1. Which program should we start with, and what does success look like for its participants, in your words?
2. What do you collect today (attendance, intake forms, surveys, case notes, test scores), and where is it kept (paper, spreadsheet, database, CRM)?
3. Who would own measurement, and about how many hours a month could they give it?
4. When did data last change a decision? Who looks at it, and how often?
5. How do you tell participants what you collect and why? Do you collect anything from minors or sensitive data (health, immigration, justice involvement)?
6. Is a funder asking for specific outcomes or an evaluation? By when?

Reference: `../../knowledge/program-evaluation.md` (Section 1 readiness and levels, 2 theory of change, 3 outputs vs. outcomes, 4 indicator quality, 8 data quality, 9 ethics, 10 using results, 11 proportionality). If faith-based, read `../../shared/faith-and-ministry.md` and the faith-aware note in Section 2.

## Steps
1. **Set the level** using Section 1: Level 0 counting activity only, Level 1 a few tracked outcomes, Level 2 results reviewed and used, Level 3 learning system. State the evidence for the level.
2. **Score six areas** 1 to 4 (1 absent, 2 started, 3 working, 4 strong; scale is a 3nity default heuristic). Give evidence and the next step for each:
   - **Theory of change clarity**: can leaders say what success looks like and why the work leads to it (Sections 1–2)?
   - **Indicators**: defined outcomes and indicators, not only outputs; a manageable number (Sections 3–4).
   - **Data systems**: where data lives, whether definitions are written down, completeness checks (Section 8). A spreadsheet is enough to start.
   - **Staff capacity**: a named owner with time; outside help such as a university partner where needed (Section 1).
   - **Culture of use**: a standing review time and a recent decision that data changed (Sections 1, 10).
   - **Ethics and consent**: participants told what is collected and why, voluntary participation, anonymous vs. confidential stated honestly, guardian permission and review for minors or risky data (Section 9).
3. **Flag hard stops.** A 1 in ethics and consent comes before any new data collection. A 1 in theory of change means start with a logic model, not a survey (Section 1).
4. **Proportionality check** (Section 11): compare ambition to size (revenue, staff, volunteers) and to the decision at stake. Recommend the design that fits: for Level 0–1, a short pre/post survey, attendance and completion tracking, a few structured participant interviews a year, and a quarterly reflection meeting. Three to five outcome indicators per program at Levels 0–1 (3nity default heuristic). If a funder requires more rigor, say what that would add in time and cost, using only the org's figures or [placeholders].
5. **Pick the three biggest gaps**, ranked by what blocks use of data soonest.
6. **Build the 90-day plan**: weeks 1–4, 5–8, 9–12. Each item has an owner, a concrete output (for example "logic model for [program] approved by ED") and a done-test. Start with one program and one cycle (Section 11).
7. **Name the next skills** where they fit: `logic-model-builder`, `indicator-dictionary-builder`, `outcome-survey-designer`, `evaluation-plan-builder`, `story-consent-ethics-checklist`.

## Faith-based organizations
Ministries can state spiritual aims honestly. Pair them with things the ministry can observe, such as participation, relationships, service hours or stated changes in practice, and never score a person's faith (Section 2).

## Output format
### Impact measurement readiness — {org.name}
One paragraph: level, the evidence for it, and the program in focus.
### Readiness scorecard
Table: Area | Score (1–4) | Evidence | Next step
### Hard stops
Bullets, or "None".
### Right-sized approach
3–5 bullets on what fits this org now, and what to leave for later.
### Top three gaps
Numbered.
### 90-day plan
Table: Weeks | Action | Owner | Output | Done when

## Rules
- Score only on evidence given; mark unknowns "Not confirmed" rather than guessing.
- Don't claim the org's program "works" or causes community change; say "contributes to" unless a design supports more (Section 3).
- No impact reports, stories or funder copy. Describe what's needed instead.
- Human-subjects rules vary by funder, sector and state; name the concept and point to qualified advice.

## Close
End with the `impact-measurement-readiness` line from `../../shared/cta.md`.
