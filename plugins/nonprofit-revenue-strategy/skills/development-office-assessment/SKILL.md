---
name: development-office-assessment
description: Assess a nonprofit's, ministry's or church's fundraising function by size (staffing, systems, plans, board role, metrics, culture): scorecard and 12-month build plan, with a church stewardship-team variant. Use for "development audit", "assess our fundraising office", "do we need a development director", "build our fundraising team".
---

# Development Office Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
A development audit sized to the organization's stage: a scorecard across six areas (staffing and roles, systems and data, plans, board role, metrics, culture), the key gaps, what the right setup looks like at this size, and a 12-month build plan with owners and quarterly milestones. Role outlines are fine (what a role does and how much time it needs); job postings and recruitment copy are not (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, finances.revenue_mix, fundraising.*, team.paid_staff_fte, team.fundraising_staff_fte, team.marketing_staff_fte, team.contractors, team.active_volunteers, governance.board_size, governance.committees, digital.donation_platform, church.*, goals.

If any are missing, ask only the missing ones, in one numbered message:
1. Who does fundraising work today, and how much of their time (ED or pastor, staff, contractors, volunteers, board)?
2. What system holds donor records (CRM, giving platform, spreadsheets)? Are there written data-entry rules? Who keeps it clean?
3. Is there a written annual fundraising plan with goals by stream, and a calendar? Who approved it?
4. What does the board do in fundraising: give, open doors, ask, thank? Is there a board giving expectation and a development committee?
5. Which fundraising numbers are reported, to whom, and how often?
6. How does the organization talk about fundraising: shared by everyone, or "the development person's job"? Has a key fundraiser left in the last two years?
7. What's the 12-month money goal?

Reference: `../../knowledge/donor-development.md` Sections 7 (major gifts and portfolio sizes), 8 (structure and metrics by size; roles; development audit) and 9 (data and CRM basics); `../../knowledge/funding-streams.md` "Choosing the next stream by capacity"; `../../shared/benchmarks.yaml` → `org_health` (maturity levels, key-person risk). For churches, `../../shared/faith-and-ministry.md` Sections 1, 2 and 6.

## Steps
1. **Set the size stage** from Section 8's table (under ~$250K, ~$250K–$1M, ~$1M–$5M, over ~$5M; thresholds are 3nity default heuristics). Say which facts put the org there.
2. **Score six areas** on the `org_health.maturity_levels` scale (Emerging 1, Developing 2, Established 3, Leading 4; 3nity default heuristic), judged against what fits this stage, not against a large shop. For each give the evidence and the one change that would raise the score.
   - **Staffing and roles:** time actually spent on fundraising versus the stage's typical setup; the ED's or pastor's role in key relationships (Section 8); portfolio loads if major gifts exist (Section 7).
   - **Systems and data:** one system of record, written entry rules, household and credit rules, protective flags, interaction logging, monthly hygiene (Section 9).
   - **Plans:** written annual plan with goals by stream, calendar, budget, owner for each stream.
   - **Board role:** giving, identifying, opening doors, asking, thanking (Section 8); a development committee if the size warrants.
   - **Metrics:** at minimum retention, average gift and cost to raise a dollar (Section 8), plus the stage's "measure first" column; reported on a set rhythm.
   - **Culture:** fundraising shared across leadership, program staff feeding impact stories, donors thanked by more than one person.
3. **Key-person risk.** Flag if one person holds 2+ critical fundraising roles or relationships with no backup (`org_health.key_person_risk_flag`, 3nity default heuristic). Check whether donor relationships live only in someone's head or inbox.
4. **Risk register.** Any area scored below `domain_flag_below` goes in a short register with impact and fix.
5. **Right setup for this stage.** Describe the target structure for 12 months out: roles, hours, who owns which streams, and when the next hire or contractor makes sense. Keep it to what the budget supports; if revenue is under $250K, every step must be doable by volunteers plus one staff member.
6. **12-month build plan.** By quarter: the 2–3 changes per quarter, owner, cost type (time, software, hire), and the metric that shows it worked. Sequence: data and thank-you basics first, then plan and board role, then new roles or streams.
7. **Where other skills go deeper.** Name them where relevant: `donor-retention-health-check`, `stewardship-journey-audit`, `major-gift-pipeline-review`, `recurring-giving-audit`, `funding-mix-check`, `board-health-assessment`.

## Church variant: stewardship ministry and giving team
Score the same six areas in church terms: who leads stewardship (pastor, stewardship committee or giving team, finance committee, business administrator); giving-unit records and contribution statements; a year-round generosity plan versus a single fall season; the pledge or commitment cycle tied to the budget; how leaders model and teach generosity; and reporting to the congregation (narrative or missional budget). A volunteer stewardship committee with finance or business backgrounds is common (`donor-development.md` Section 10). Who decides depends on polity (elders, session, vestry, council, congregation): ask `church.tradition` and `church.polity` if missing and adapt. Honor the church's own theology of giving; don't assume a tithing norm.

## Output format

### Development office assessment — {org.name} (stage: {stage})
Table: Area | Score (1–4) | Evidence | One change to raise it

### Key-person risk
### Risk register
Table: Area | Risk | Impact | Fix | Owner
### Right setup at this stage
Bullets, or a role table: Role | Owner | Hours/week | Streams owned
### 12-month build plan
Table: Quarter | Change | Owner | Cost type | Success metric
### Fix first (next 30 days)
3 items.

## Rules
- Scores and stage thresholds are 3nity default heuristics; say so.
- Never recommend a hire the budget can't support. Show the arithmetic if you compare a salary the user gave with revenue.
- Role outlines only; no job postings or recruitment copy.

## Close
If the plan touches hiring, pay, contractor status or other HR matters, put the house-rule 11 professional-review line just before the closing line. End with the `development-office-assessment` line from `../../shared/cta.md`.
