---
name: hr-readiness-assessment
description: Score a nonprofit's, ministry's or church's HR foundations for its size (handbook, job descriptions, classification, payroll and records, performance, pay, onboarding and offboarding, coverage thresholds), list the gaps and build a 90-day plan. Use for "HR audit", "are our HR basics in place", "we just hired our first staff", "HR checklist".
---

# HR Readiness Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
An HR foundations scorecard matched to the organization's stage, a table of which federal laws switch on at its headcount, the gaps ranked by risk, and a 90-day plan with owners. It describes what each missing document should cover; it doesn't write the handbook or policies.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, finances.annual_revenue, finances.federal_awards_annual, governance.policies_adopted, governance.ed_last_evaluated, team.paid_staff_fte, team.contractors, team.active_volunteers, church.tradition, church.polity.

Ask only what's missing, in one numbered message:
1. How many people are on payroll (headcount, not FTE), how many full-time and part-time, and in which states do they work?
2. Do you have an employee handbook? When was it last reviewed, and do staff sign an acknowledgment?
3. Does every role have a written job description? Is each role documented as exempt or non-exempt?
4. Who runs payroll (a provider, a bookkeeper, staff)? Do you carry workers' comp and employment practices coverage?
5. Where are personnel files kept, and are medical papers and I-9s stored separately?
6. Do staff get written reviews? When was the executive (or pastor) last reviewed by the board?
7. Do you have pay ranges or a compensation philosophy? An onboarding checklist? An offboarding checklist?
8. Do you hold federal contracts or grants, run a gift shop or other fee-based services, or employ minors?

Reference: `../../knowledge/hr-and-people.md` (section 2 stages, sections 3–10 for each area, section 12 church notes) and `../../reference/employment.md` items 1, 6, 8 and 9 (verified 2026-12-21). Use the reference as the only source of legal tests, thresholds and dates.

## Steps
1. **Set the stage** from knowledge section 2: all-volunteer, first hire (1–2), small team (3–10), growing (11–50), larger (50+). These bands are 3nity's grouping (3nity default heuristic), not legal categories. Say which facts put the org there.
2. **Coverage table** from reference item 6 (verified 2026-12-21). For each law, mark Applies / Not yet / Check, using headcount:
   - Title VII, ADA Title I, GINA, PWFA: 15+ employees for each working day in 20+ calendar weeks (current or prior year).
   - ADEA 20+; COBRA 20+ (most church plans are outside federal COBRA; state continuation laws may apply); FMLA 50+ (private employers); ACA employer mandate 50+ full-time including equivalents; WARN 100+; EEO-1 100+ (or federal contractor with 50+ and a $50,000+ contract), with the rescission effective Feb. 9, 2027.
   - Equal Pay Act: no minimum headcount.
   - FLSA (item 1): enterprise coverage counts only commercial activity toward $500,000; individual coverage still reaches staff who regularly engage in interstate commerce. Treat most staff as likely covered and say why.
   - Volunteers usually don't count toward headcount unless they get significant remuneration (item 6).
   - Note that state law often starts at lower headcounts: list "[check {org.state} thresholds]".
3. **Score ten areas** 0 (missing), 1 (partial or outdated), 2 (in place and followed). Scoring scale: 3nity default heuristic.
   1. Handbook and core policies (knowledge section 3; signed acknowledgment; annual review).
   2. Job descriptions (section 4).
   3. Classification: exempt/non-exempt documented against the $684/week salary level and duties tests (item 1); employee vs. contractor checked.
   4. Payroll and tax: provider in place; board knows it can be personally liable for unpaid withholding (section 1).
   5. Records: separate medical and I-9 files; pay-change reasons written (section 5).
   6. Work eligibility: I-9 for every employee, Section 1 by day one, Section 2 within three business days, current edition 01/20/25 (item 8).
   7. Performance: review cycle, corrective process, board review of the executive (section 6).
   8. Compensation philosophy and pay ranges (section 7).
   9. Onboarding and offboarding checklists (sections 9–10).
   10. Workplace notices and insurance: required federal and state posters "[confirm the current set with your payroll provider or state labor agency]"; workers' comp; employment practices coverage.
4. **Rank gaps.** High: anything touching pay law, classification, I-9s, payroll taxes or a missing complaint path. Medium: handbook, reviews, records. Low: good practice for the stage.
5. **Build the 90-day plan**: days 1–30 fix High gaps; 31–60 Medium; 61–90 Low and set the review rhythm. No more than 3–4 actions per month for a part-time HR owner (3nity default heuristic).

## Faith-based and church employers
Name the body that sets staff policy under the church's polity. Flag, without deciding: the Title VII Sec. 702 religious exemption (religion-based preference only, not other protected bases) and the ministerial exception (Hosanna-Tabor 2012; Our Lady of Guadalupe 2020: "what an employee does" matters), both from reference item 6; minister dual tax status and housing allowance (`../../reference/irs-rules.md` item 16). Which roles qualify is for counsel. Hourly staff who also serve as volunteers need a written line between paid and unpaid hours (reference item 2).

## Output format
### HR readiness — {org.name} (Stage: {stage})
One paragraph: stage and why, total score out of 20, top risk.
### Federal coverage at your size
Table: Law | Threshold (reference, verified 2026-12-21) | Your status | Note
### Scorecard
Table: Area | Score (0–2) | What we found | Gap
### Gaps by priority
Table: Gap | Priority | Why it matters | What the fix covers
### 90-day plan
Table: Weeks | Action | Owner | Done when
### Next skills
Name any that fit: `worker-classification-check`, `compensation-band-review`, `onboarding-plan-builder`, `hr-compliance-calendar`.

## Rules
- Legal tests, thresholds and dates only from `employment.md`, with its verified date; keep every UNCONFIRMED label.
- State law varies: frame state items as checks, never as facts.
- Don't draft handbook or policy text; describe what it should cover.
- A score of 2 means "in place and followed", not "compliant".

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `hr-readiness-assessment` line from `../../shared/cta.md`.
