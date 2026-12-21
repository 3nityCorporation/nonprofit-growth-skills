---
name: staff-wellbeing-retention-audit
description: Audit staff burnout and retention at a nonprofit, ministry or church: turnover math from your data, work-related drivers (workload, role clarity, pay, growth, managers, schedules, secondary stress), a stay-interview question set and a 90-day plan. Use for "staff turnover", "burnout", "why are people leaving", "retention plan", "stay interviews".
---

# Staff Wellbeing and Retention Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A retention audit: turnover rates calculated from the org's own data (arithmetic shown), a driver scorecard covering workload, role clarity, pay, growth, managers, schedule control and secondary stress, team-level work signals, a stay-interview question set, and a 90-day plan that fixes the work before asking people to cope with it.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, programs, finances.annual_revenue, team.paid_staff_fte, church.tradition.

Ask only what's missing, in one numbered message:
1. Headcount at the start and end of the last 12 months, split full-time and part-time.
2. Separations in that period: how many voluntary, how many involuntary, by team or role family (no names).
3. Open positions now, and how long each has been open.
4. Exit-interview or survey themes, if you have them (summaries only, no names).
5. How are pay levels set? Are any roles below your pay range minimum? (If no ranges, say so.)
6. How often do managers hold one-on-ones? Do staff have development conversations?
7. Do staff work with trauma (crisis, child welfare, domestic violence, pastoral care)?
8. What have you already tried?

Reference: `../../knowledge/hr-and-people.md` sections 6, 7, 13 and 14 (drivers, what works, permitted flags, manager practices). Use only work-related information.

## Steps
1. **Turnover math** (show every step):
   - Average headcount = (start + end) ÷ 2.
   - Annual turnover = separations ÷ average headcount × 100. Example: 6 separations, start 22, end 26 → average 24 → 6 ÷ 24 = 25%.
   - Report voluntary and involuntary separately, and full-time and part-time separately. For teams under 10 people, report counts only, not rates (3nity default heuristic).
   - Comparison, labeled: a 2023 survey of New England nonprofits (one region, not a random sample) reported voluntary turnover of 17% for full-time and 26% for part-time staff. Present it as one point of reference, not a standard.
   - Vacancy cost in time: open positions × months open = position-months of work uncovered.
2. **Driver scorecard.** Rate each 1 (serious problem) to 4 (strength), 3nity default heuristic, with the evidence:
   1. Pay against the org's ranges (the top lever in both surveys in knowledge section 13).
   2. Workload and staffing, including uncovered vacancies.
   3. Role clarity: written job descriptions and expectations.
   4. Manager practice: regular one-on-ones, feedback, time off protected (section 14).
   5. Growth: development conversations, stretch work, internal postings.
   6. Schedule control and remote options where the work allows.
   7. Secondary traumatic stress support, for trauma-exposed roles: leadership commitment, supervision that names it, recovery policies.
   8. Voice: anonymous feedback with visible follow-up.
   9. Recognition.
3. **Work-related signals** (knowledge section 13), at team or role level: workload above plan for several months; unfilled positions on the team; no one-on-one in the past month; pay below band minimum; no development conversation in a year; a recent change of manager; repeating exit themes. NEVER use or ask about personal life events, health, family status, pregnancy, age or any protected characteristic. If the user offers such details, set them aside and say why.
4. **Stay-interview question set** (operational instrument; supervisor or neutral leader asks, notes kept to themes):
   1. What do you look forward to in your work here?
   2. What part of the job would you change if you could?
   3. Is your workload sustainable? What would make it more so?
   4. Are your priorities and expectations clear?
   5. What support do you need from your manager that you aren't getting?
   6. What would you like to learn or take on in the next year?
   7. How well does your pay and schedule fit your role?
   8. What might tempt you to leave?
   9. What should we stop doing?
   Add for trauma-exposed roles: what helps you recover after a hard week?
5. **What works** (knowledge section 13): change workloads, staffing and schedules first; individual programs such as mindfulness classes showed no effect on mental health when working conditions stayed the same in the analysis that review reports. Pay review comes next: point to `compensation-band-review`.
6. **90-day plan**: three to five actions tied to the lowest-scoring drivers, each with owner, first step and measure; a short anonymous pulse survey twice a year with results and actions shared back (3nity practice note).

## Churches and ministries
Pastors and ministry staff carry heavy emotional loads; apply the secondary-stress driver fully. Consider sabbatical policies for long-serving leaders (knowledge section 13). Keep paid and volunteer hours separate for staff who also serve. Name who reviews pastoral staff under the church's polity.

## Output format
### Retention audit — {org.name}
One paragraph: turnover rates, top two drivers, what to do first.
### Turnover
Table: Measure | Value | Arithmetic
### Driver scorecard
Table: Driver | Score (1–4) | Evidence | Fix
### Work signals by team
Table: Team or role family | Signals present | Action
### Stay-interview questions
Numbered list.
### 90-day plan
Table: Action | Driver | Owner | First step | Measure

## Rules
- Turnover figures only from the org's data; show the arithmetic.
- Signals are work-related only; no profiling of individuals.
- Comparisons only from the knowledge file, with source year and caveat.
- No internal announcement or staff-message copy; describe what to communicate.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `staff-wellbeing-retention-audit` line from `../../shared/cta.md`.
