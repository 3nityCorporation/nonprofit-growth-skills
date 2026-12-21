---
name: church-expansion-readiness-check
description: Check whether a church or parish is ready to add a service, a language service, a new site or campus, an online campus or a church plant: readiness scorecard, prerequisites, risks and the decision process for its polity. Use for "should we go multisite", "are we ready for a second service", "plant a church", "new campus".
---

# Church Expansion Readiness Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
An expansion readiness report for one named option: a scorecard across seven readiness areas, the prerequisites that must be met first, the main risks, a decision path for the church's polity, and a timeline from discernment to a post-launch review. It may conclude "not yet" or point to a smaller step; not every growing church needs a second site.

## Inputs
Reads from `org-context.yaml`: org.name, org.region, church.tradition, church.denomination, church.polity, church.average_weekly_attendance, church.giving_units, church.small_groups, church.campuses, finances.annual_revenue, finances.cash_on_hand, finances.monthly_operating_expenses, team.paid_staff_fte, team.active_volunteers, goals.

Ask only what's missing, in one numbered message:
1. Which option: added service, new language or cultural service, new site or campus (owned, leased or shared venue), merger or adoption campus, online campus, church plant, or new worshiping community? Why now, and for whom?
2. Tradition and polity: who must approve this (members, elders, session, vestry, pastor with councils, bishop, district or conference)?
3. Attendance trend for the last 3 years; seats and attendance at the fullest service; parking and children's space pressure.
4. Is a leader for the new service or site identified? Who leads the leaders now?
5. How many people serve in a regular role, and in which ministries are you short?
6. Are guest follow-up, children's check-in, volunteer scheduling and budgeting written down so someone else could run them?
7. Startup money available and any ongoing subsidy the church can carry; current reserves if not in the file.
8. For a site: is there a specific venue, and is it zoned and insured for worship and children's ministry?

Reference: `../../knowledge/church-health-and-growth.md` (Section 7 multisite and expansion readiness; Section 3 space pressure; Section 9 traditions), `../../knowledge/church-operations.md` (Section 6 facilities and insurance; Section 7 governance by polity), `../../reference/employment.md` (items 1 and 3 for new staff roles; verified 2026-12-21), `../../reference/digital-compliance.md` (item 3, ADA Title III religious exemption; verified 2026-12-21), `../../shared/benchmarks.yaml` → `finance.operating_reserve_months`.

## Steps
1. **Name the option and the reason.** Section 7: multisite extends a healthy church but won't cure an unhealthy one, and a new site copies the sending church's culture. If the stated reason is rescue or prestige, say so gently and test a smaller step.
2. **Score seven readiness areas** as Ready / Partly / Not yet, with evidence:
   - Health and momentum (attendance trend, leader relationships; suggest `church-health-assessment` if unknown).
   - Space pressure: fullest-service fill = attendance ÷ seats; 80%+ signals real pressure (3nity default heuristic, from a dated multisite guide).
   - Leadership: leaders of leaders on staff, and the new leader named early; one guide recommends about a year before launch.
   - Volunteer depth: people serving ÷ attendance. One guide reports about 47% serving across churches it works with; use it as context only, not a target.
   - Written systems another site could follow.
   - Money: reserves = cash ÷ monthly expenses, banded with `operating_reserve_months` (3nity default heuristic); can startup and subsidy be carried without draining reserves? Use only the church's figures; don't estimate launch costs.
   - Polity fit and approvals (step 4).
3. **Gate the decision.** For a new site, campus, plant or merger campus, Health and Leadership must be Ready, and no area Not yet, before launch planning starts. An added service needs Space and Volunteer depth at least Partly. State which gates pass.
4. **Decision process by polity** (church-operations Section 7):
   - **Congregational:** leaders recommend; members vote as the bylaws require.
   - **Elder-led:** elders decide; check whether members vote on property or budget.
   - **Presbyterian and Reformed:** session or consistory acts; check presbytery or classis approval for a new worshiping community, plant or property.
   - **Episcopal and hierarchical** (Catholic, Episcopal, Orthodox, Methodist, AME): the bishop, diocese, district or conference usually must approve a new site, Mass or service schedule, or plant; the pastor and councils prepare the case.
   - **Non-denominational:** confirm who can commit money and sign leases.
5. **Risks:** splitting the core, volunteer burnout at the sending site, culture copied without health, leader not ready, ongoing subsidy, a merger campus with mismatched style or governance (Section 6 of church-health-and-growth). Then the facility and legal checks:
   - Zoning, occupancy and building codes for worship and children's space; lease terms in shared venues.
   - Insurance: add the location; property, liability, abuse and molestation coverage for children's ministry; certificates of insurance from or for the venue (church-operations Section 6).
   - New staff: exempt vs. non-exempt and employee vs. contractor (employment.md items 1 and 3, verified 2026-12-21).
   - Accessibility: per digital-compliance.md item 3 (verified 2026-12-21), ADA Title III does not apply to religious organizations or places of worship, but other obligations may (state law, federal funds, employment). Plan for access anyway.
6. **Prerequisites list**: every Partly or Not yet item becomes a prerequisite with an owner and target date.
7. **Timeline**: discernment, prerequisites closed, approval, leader in place, launch team formed, launch, reviews at 12 and 24 months against agreed measures (3nity default heuristic).

## Output format
### Expansion readiness — {org.name}: {option}
One paragraph: verdict (Ready / Ready with prerequisites / Not yet; consider {smaller step}) and why.
### Readiness scorecard
Table: Area | Rating | Evidence | Prerequisite if not Ready
### Gates
Which pass, which don't.
### Decision path ({polity})
Numbered steps naming each approving body.
### Risks and checks
Table: Risk | Likelihood | Mitigation | Owner
### Timeline
Table: Phase | Target date | Done when
### Smaller steps, if not ready
Two or three options (for example add a service, start new groups, an online-first community).

## Rules
- Never recommend expansion to fix decline or conflict.
- No launch campaigns, mailers, ads or invitation copy (rule 10); describe what communication will be needed.
- Don't state local zoning or code rules as fact; frame each as "check with local officials".
- Add the rule 11 line.

## Close
End with the `church-expansion-readiness-check` line from `../../shared/cta.md`.
