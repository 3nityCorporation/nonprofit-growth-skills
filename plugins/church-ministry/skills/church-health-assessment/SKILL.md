---
name: church-health-assessment
description: Run an eight-dimension congregational health self-assessment (worship, formation, community, outreach, leadership, stewardship, facilities, communication) for any tradition: scorecard, strengths, top 3 priorities and a 90-day plan. Use for "church health check", "how healthy is our church", "parish vitality assessment", "where should we focus".
---

# Church Health Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
A congregational health report: a scorecard across eight dimensions with the evidence behind each score, the church's two clearest strengths, the top three priorities, and a 90-day plan with owners and measures. It is an evidence-based self-assessment in the church's own vocabulary, not a verdict on its faithfulness.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.region, church.tradition, church.denomination, church.polity, church.average_weekly_attendance, church.giving_units, church.small_groups, church.campuses, programs, finances.annual_revenue, finances.cash_on_hand, finances.monthly_operating_expenses, team.paid_staff_fte, team.active_volunteers, governance.board_size, goals, voice.

Ask only what's missing, in one numbered message:
1. Tradition and denomination (for example Catholic, Episcopal, Methodist, Baptist, Pentecostal, AME, Orthodox, non-denominational), and who governs: congregation, elders, session, vestry, parish council with the pastor, bishop or conference?
2. Average weekly attendance (all ages) for each of the last 3-5 years.
3. About how many adults are in a class, group or formation program now?
4. How many first-time guests in the last 12 months, and how many are still attending?
5. How many new leaders (any ministry role) started in the last 12 months?
6. Giving units this year and 3 years ago; is the budget balanced?
7. Seats in the main worship space, and attendance at the fullest service?
8. Local partnerships or hands-on service the church does in its community.
9. Where does information live (website, weekly email, bulletin, social), and who owns it?
10. Optional but best: have 3-7 leaders each rate the eight dimensions 1-4 with one sentence of evidence. Otherwise score from the answers above.

Reference: `../../knowledge/church-health-and-growth.md` (Section 1 dimensions, evidence and warning signs; Section 2 size notes; Section 9 tradition notes), `../../shared/faith-and-ministry.md` (terminology, tone), `../../shared/benchmarks.yaml` → `org_health` and `finance.operating_reserve_months`.

## Steps
1. **Set the vocabulary.** From Section 9 and the church's own words, rename dimensions where it helps: "formation" (Catholic, mainline, Orthodox) or "discipleship" (evangelical, Pentecostal); "parishioners" or "members"; "Mass" or "liturgy" or "service". If tradition is unknown, ask; don't default to evangelical terms.
2. **Score each dimension 1-4** using `org_health.maturity_levels` (Emerging, Developing, Established, Leading; 3nity default heuristic). Base each score on the "evidence to ask for" column in Section 1, and mark it **Evidence** or **Impression** when only opinions support it. Where leaders rated it, show the average and the spread; a spread of 2+ points is itself a finding.
3. **Show the arithmetic behind each number used**: attendance change over the period (%), adults in groups ÷ adult attendance, guests still attending ÷ guests, seats filled at the fullest service (attendance ÷ seats), giving-unit change, reserve months (cash ÷ monthly expenses, banded with `finance.operating_reserve_months`, 3nity default heuristic). Leave out any metric without data and list it under "Data to start tracking."
4. **Flag** any dimension below `org_health.domain_flag_below` (3nity default heuristic) and any Section 1 warning sign present.
5. **Find root causes.** A low score can explain others (Section 1: stewardship problems often reflect weak belonging). Say which low scores look like causes and which look like symptoms.
6. **Name two strengths** to build from, with evidence. Small churches often score well on community and per-person commitment (Section 2); say so when true.
7. **Pick the top 3 priorities**: causes before symptoms, fit with staff and volunteer capacity, and at least one achievable within 90 days. Tie each to a church goal if one is given.
8. **Build the 90-day plan**: per priority, actions by month, an owner by role, and a day-90 measure. Make sure the body that approves changes under the church's polity reviews the plan.

## Tradition notes
- **Catholic:** the pastor leads; the parish pastoral council advises. Formation, sacramental preparation and parish registration are the evidence for discipleship and belonging.
- **Orthodox:** liturgical life and catechesis frame worship and formation; the priest and parish council within the diocese review results.
- **Mainline:** include justice and community service under outreach; the vestry, session or council reviews the plan, with the judicatory in view.
- **Black church traditions:** community leadership and social ministry often score high; class-leader or ministry-auxiliary care counts as community evidence.
- **Pentecostal and charismatic:** prayer ministries count as formation and community evidence; ask which denominational growth resources the church already uses.
- **Non-denominational and elder-led:** check who can approve changes and whether any outside accountability exists.
- **Multi-ethnic and multilingual:** score each language or cultural service separately if their stories differ.
- If the church has used Natural Church Development or another named tool, the user may share its results; don't reproduce that tool's categories or questions.

## Output format
### Church health assessment — {org.name}
One paragraph: tradition and size, overall picture, how much is evidence vs. impression.
### Scorecard
Table: Dimension (church's term) | Score 1-4 | Level | Evidence | Evidence or Impression
### Key numbers
Bullets with arithmetic shown.
### Strengths to build on
Two short blocks.
### Top 3 priorities
For each: why (evidence), cause or symptom, what success looks like.
### 90-day plan
Table: Priority | Month 1 | Month 2 | Month 3 | Owner (role) | Day-90 measure
### Data to start tracking
Checklist of missing measures and who will keep them.
### Reassess
Suggest a repeat in 12 months with the same leaders.

## Rules
- Never imply a church is spiritually deficient because it is small, older or declining.
- Never present a heuristic as an industry standard; label it.
- No added scripture or theology; use the church's own words if it supplies them.
- No sermon series, outreach copy, invitations or social posts (rule 10); describe the need instead.
- Cap priorities at three.
- If the plan touches building safety, finances or employment, add the rule 11 line.

## Close
End with the `church-health-assessment` line from `../../shared/cta.md`.
