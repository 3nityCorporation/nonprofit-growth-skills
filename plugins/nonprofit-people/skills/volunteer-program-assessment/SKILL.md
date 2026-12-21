---
name: volunteer-program-assessment
description: Score a nonprofit's, ministry's or church's volunteer program across its lifecycle (planning, roles, recruitment, screening, training, supervision, recognition, retention, evaluation), value volunteer time and rank the top fixes. Use for "volunteer program review", "how healthy is our volunteer program", "serve team assessment", "value of volunteer hours".
---

# Volunteer Program Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
A lifecycle scorecard for the volunteer program, key metrics with the arithmetic shown, the dollar value of volunteer time using the published national rate, and the five fixes that matter most. It assesses the program; it doesn't write recruitment postings, appeals or thank-you copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, programs, audiences, team.paid_staff_fte, team.active_volunteers, team.volunteer_hours_year, church.tradition, church.small_groups.

Ask only what's missing, in one numbered message:
1. How many people volunteered in the last 12 months, and how many hours did they give in total (from your records)?
2. Of volunteers who started 12 months ago, how many are still active? (And at 3 months, if you track it.)
3. Which volunteer roles do you have? Does each have a written description? Which involve minors, vulnerable adults, money or driving?
4. Who manages volunteers, and how many paid hours a week go to it? Is there a budget line?
5. How do you screen, orient and train? Does anyone serve in a higher-risk role before screening is done?
6. How are volunteers supervised and thanked? Do you survey them or hold exit conversations?
7. Are any volunteers paid stipends, or are any paid staff also volunteering?

Reference: `../../knowledge/volunteers.md` (sections 1–8 lifecycle, 9 risk, 11 value of time, 12 church teams, 14 readiness check) and `../../reference/employment.md` items 2, 4 and 11 (verified 2026-12-21).

## Steps
1. **Score nine stages** 1 (absent), 2 (informal), 3 (written and mostly followed), 4 (written, followed and reviewed). Scale: 3nity default heuristic. Use the knowledge file for what "good" looks like at each stage:
   1. Planning: needs-based goals, named owner with paid time, budget (section 1).
   2. Role design: written descriptions with commitment, supervisor and risk rating (section 2).
   3. Recruitment: audience defined per role, direct asks, partners (section 3). Assess the approach; don't write postings.
   4. Screening: scaled to risk; no one in a higher-risk role before it's done (section 4).
   5. Orientation and training: same orientation for all, role-specific training (section 5).
   6. Supervision: named supervisor for every volunteer, early check-ins, a written problem process (section 6).
   7. Recognition: through the year, matched to motivation (section 7).
   8. Retention: return rates tracked, skills used, belonging (section 8).
   9. Evaluation: program-level targets and a yearly review (section 8).
2. **Metrics** (show arithmetic; data only from the org):
   - 12-month retention = still active ÷ started 12 months ago × 100.
   - Hours per active volunteer = total hours ÷ active volunteers.
   - Volunteers per paid hour of management = active volunteers ÷ weekly paid management hours.
3. **Red flags** (knowledge section 8, 3nity default heuristic): fewer than half of new volunteers active after 12 months; anyone in a high-risk role before screening is complete; no written role descriptions.
4. **Value of volunteer time** (reference item 11, verified 2026-12-21): $36.14 per hour for 2025, national, preliminary pending final wage data; state rates are published separately. Value = hours given × $36.14 (e.g., 2,400 hours × $36.14 = $86,736). Use only hours from the org's records. Label it a 2025 preliminary national rate. Note: useful for impact reporting and grant match narratives; ordinary volunteer hours usually can't be recorded as revenue in financial statements, and that accounting point is UNCONFIRMED in the reference; confirm with the accountant.
5. **Legal lines to flag** (reference item 2): paid staff can't volunteer to do their own job unpaid; stipends can blur volunteer status; volunteers generally shouldn't work in commercial activities. The Volunteer Protection Act (item 4) shields individual volunteers, not the org, and not for vehicle-related harm. Refer details to `worker-classification-check` and `volunteer-screening-risk-matrix`.
6. **Top five fixes**, ranked: safety gaps first, then ownership and capacity, then retention. Each with owner, first step and a 90-day measure.

## Church serve teams
Use the church's own terms (serve teams, ministry teams). Children's and youth ministry are the highest-risk roles. Watch for the faithful few: count how many teams each person serves on and suggest rest seasons (knowledge section 12). Name who oversees ministry teams under the church's polity.

## Output format
### Volunteer program assessment — {org.name}
One paragraph: total score out of 36, strongest and weakest stage, red flags.
### Lifecycle scorecard
Table: Stage | Score (1–4) | Evidence | Gap
### Key metrics
Table: Metric | Value | Arithmetic
### Value of volunteer time
Calculation with the rate's year, status and verified date.
### Top five fixes
Table: Fix | Why | Owner | First step | 90-day measure
### Legal lines to check
Bullets.

## Rules
- No recruitment, recognition or appeal copy; describe what's needed.
- Never estimate hours or volunteer counts; ask or use [brackets].
- The volunteer-time rate comes only from `employment.md`; keep "2025, preliminary".

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `volunteer-program-assessment` line from `../../shared/cta.md`.
