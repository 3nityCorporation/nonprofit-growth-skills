---
name: compensation-band-review
description: Build or review a nonprofit's, ministry's or church's pay bands from salary survey data the org supplies: midpoints and ranges, compa-ratios, range penetration, cost to fix, FLSA exempt salary check, and a pay-equity review process. Use for "salary bands", "are we paying fairly", "pay ranges", "compensation review", "compa-ratio".
---

# Compensation Band Review

Follow `../../shared/house-rules.md` throughout.

## What this produces
A pay band table built from the org's own market data, each employee placed in their band with compa-ratio and range penetration (arithmetic shown), the cost to bring anyone below minimum up to it, an FLSA exempt-salary check, and a pay-equity review process based on job-related factors. It never invents salaries or market figures.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, finances.annual_revenue, team.paid_staff_fte, church.tradition.

Ask only what's missing, in one numbered message:
1. A list of roles with: main duties, level or scope (people supervised, budget owned), FTE, pay basis (salaried or hourly), current annual pay or hourly rate, and exempt/non-exempt status. Use role IDs, not names.
2. Your market data: source, year, geography and org size it covers, and the figure for each role (for example the median). If you have none, say so.
3. Your target market point (for example the median, or higher for hard-to-fill roles), or your written compensation philosophy.
4. How much can the budget put toward adjustments this year?
5. In which states do staff work?

If no market data is supplied, stop after step 2 and list what data to gather: a nonprofit salary survey for the region and budget size, the state nonprofit association's survey, and for executive pay, comparable organizations' published pay. Don't estimate market pay.

Reference: `../../knowledge/hr-and-people.md` sections 7 (philosophy and band-building steps) and 8 (pay-equity process), `../../reference/employment.md` items 1 and 9, and `../../reference/irs-rules.md` items 13 and 16 (all verified 2026-12-21).

## Steps
1. **Philosophy check.** Does the org have a written philosophy naming its market point, what the budget can carry, and non-cash rewards? If not, list what it should state (knowledge section 7).
2. **Families and levels.** Group roles into families (program, development, finance and operations, leadership, ministry or curatorial) and levels by scope. Match each role to the supplied survey benchmark by duties, not title; flag weak matches.
3. **Build bands.** Midpoint (M) = the market figure at the org's target point. Range spread (s) = (max − min) ÷ min; use 30–50% for small orgs (3nity default heuristic) unless the org sets its own. Then min = 2M ÷ (2 + s) and max = min × (1 + s). Show the arithmetic for each band. Example: M = $50,000, s = 40% → min = 100,000 ÷ 2.4 = $41,667; max = 41,667 × 1.4 = $58,333.
4. **Place each employee.** Annualize hourly pay (rate × scheduled weekly hours × 52, shown).
   - Compa-ratio = pay ÷ midpoint (e.g., 46,000 ÷ 50,000 = 0.92).
   - Range penetration = (pay − min) ÷ (max − min) (e.g., (46,000 − 41,667) ÷ 16,666 = 26%).
   - Flags: below minimum, above maximum, compression (newer staff paid at or above longer-serving staff in the same level), and placement that written criteria (experience in role, performance) don't explain.
5. **Cost to fix.** Sum (minimum − pay) for everyone below minimum, shown line by line. Compare with the adjustment budget; if short, phase it (lowest compa-ratio first) and name the date of each phase.
6. **FLSA exempt check** (reference item 1, verified 2026-12-21). For every role marked exempt: weekly salary = annual salary ÷ 52; compare with $684/week ($35,568/year). Highly compensated employee level: $107,432 total annual pay, with at least $684/week on a salary basis. Salary alone isn't enough: the executive, administrative or professional duties test must also be met, and titles don't decide it. Mark Pass / Below salary level / Duties unclear. Note that many states set higher thresholds "[check {org.state}]" and the federal minimum wage is $7.25/hour (item 9), with higher state or local rates controlling.
7. **Executive pay.** The board approves it. To get the rebuttable presumption of reasonableness (irs-rules item 13): approval in advance by people with no conflict, comparability data obtained before the decision, and documentation at the time. Organizations with gross receipts under $1 million may rely on data from 3 comparable organizations.
8. **Pay-equity review process** (knowledge section 8): scope and privilege decided with counsel first; compare pay within groups of substantially similar work against job-related factors only (level, time in role, relevant experience, performance, location, hours); find unexplained gaps and fix them going forward through a funded plan, recording each reason. Any look at patterns across legally protected groups happens only with legal guidance and only to find and fix unexplained gaps. Pay is never set by demographic group.
9. **Pay transparency.** Some states require pay ranges in postings or on request: verify your state. Share the philosophy and bands with staff and board; never individual salaries.

## Church and ministry pay
Pastor pay follows the same independent, documented board process. Housing allowance must be designated in advance, in a definite amount, and excludes income tax only (irs-rules item 16). Flag; refer to the church's tax adviser. The tax test for who is a minister is separate from the employment-law question (knowledge section 12).

## Output format
### Compensation review — {org.name}
One paragraph: data source and year, market point, number of roles, headline findings.
### Bands
Table: Family | Level | Benchmark match | Min | Midpoint | Max | Spread (arithmetic below)
### Placement
Table: Role ID | Pay (annualized) | Band | Compa-ratio | Penetration | Flag
### Cost to bring to minimum
Line-by-line arithmetic, total, phasing.
### FLSA exempt check
Table: Role ID | Weekly salary | vs. $684 | Duties test | Status
### Pay-equity review plan and exceptions log
Numbered process; table: Exception | Reason | Approver | Review date.

## Rules
- Use only market data the user supplies, with its source and year. No invented salaries.
- Show every calculation.
- No demographic-based pay setting, targets or adjustments.
- Legal figures only from the reference files, with their verified date.

## Before you deliver
Check:
- Every market figure names its source and year; none was invented.
- Each band, compa-ratio, penetration and cost line shows its arithmetic.
- Every exempt role was checked against $684/week and flagged for the duties test.
- The pay-equity process uses job-related factors only and routes any protected-group look through counsel.
- Employees appear by role ID, not name.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `compensation-band-review` line from `../../shared/cta.md`.
