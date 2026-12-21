---
name: small-group-leadership-pipeline-review
description: Review a church's or parish's small groups and leader pipeline: participation ratio, group health, pipeline stages (apprentice, leader, coach), bottlenecks, leader training and care, and a 6-month plan. Use for "small group participation", "we need more group leaders", "leadership pipeline".
---

# Small Group and Leadership Pipeline Review

Follow `../../shared/house-rules.md` throughout.

## What this produces
A groups-and-leaders review: participation arithmetic, a group health table, a pipeline count from first serving role to coach, the bottlenecks, an outline of leader training and care, and a 6-month plan with owners and measures. It uses the church's own name for groups (home groups, life groups, Sunday school classes, Bible studies, faith-sharing groups, class meetings). It doesn't write curriculum or recruitment copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, church.tradition, church.polity, church.average_weekly_attendance, church.small_groups, team.paid_staff_fte, team.active_volunteers, goals.

Ask only what's missing, in one numbered message:
1. Tradition, what you call groups, and how leaders are chosen (staff invite, elders or council approve, elected office)?
2. Average adult attendance (or total attendance and about how many are children).
3. For each group (or in total): type, number of adults who attend regularly, leader, co-leader or apprentice (yes/no), coach (yes/no), when it started, whether anyone new joined in the last 12 months.
4. Unique adults in at least one group (count people once even if in two groups).
5. Groups started and groups ended in the last 12 months.
6. How do people join: year-round, set seasons, by invitation only?
7. What training, gatherings and personal support do leaders get now, and who provides it?
8. Do any groups include minors or meet in homes where children are present?

Reference: `../../knowledge/church-health-and-growth.md` (Section 5 small groups and leadership pipelines; Section 9 traditions), `../../knowledge/church-operations.md` (Section 2 volunteer teams; Section 3 pastoral care; Section 5 safety; Section 7 governance), `../../reference/employment.md` (item 5 background checks through consumer reporting agencies; item 10 child protection; verified 2026-12-21).

## Steps
1. **Participation arithmetic:**
   - Participation ratio = unique adults in groups ÷ average adult attendance (as %). If only group rosters are given, note that adding rosters double-counts people in two groups.
   - Average group size = adults in groups ÷ number of groups; list groups at 16-20 or more, the size at which groups tend to split (Section 5).
   - Net group change = started − ended in the last 12 months.
   - There is no benchmark for participation in our files; compare with the church's own past and its goal.
2. **Group health table.** For each group (or the system), mark Yes / Partly / No against the Section 5 factors: clear purpose, open to newcomers or a year-round way to join, trained leader, co-leader or apprentice, coach, plan to start a new group, new people in the last 12 months (groups with none may be turning inward), care for members between meetings.
3. **Pipeline count.** Stages (3nity structure from Section 5): serving in any role → apprentice or co-leader → group leader → coach of leaders → ministry leader or elected office where the polity has one. Count people at each stage and show the ratios: apprentices ÷ leaders, leaders ÷ coaches. One coach for about five leaders is a 3nity default heuristic.
4. **Bottlenecks** (Section 5 stuck-pipeline signals): same names on every list; roles filled by announcement only; no apprentices; coaches stretched; leaders who can't step down; training only at launch; in elected polities, a nominating process or term limits that the pipeline ignores. Name the two that most limit new groups.
5. **Training and care outline** (topics and rhythm, not curriculum): purpose and the church's own formation approach, facilitating discussion, welcoming new people, care and when to refer to pastoral care (church-operations Section 3), confidentiality and boundaries, apprenticing someone, and child and vulnerable-adult safety where it applies. Care rhythm: coach contact monthly, leader gathering each season, a clear way to step back or rest (3nity default heuristic). Lewis Center guidance in Section 5: easy start, personal invitation, look past the usual volunteers, mentoring, thanking leaders.
6. **Safety check** (if any group includes minors or meets where children are present): screening, two-adult practices and training per the church's child-protection policy; per employment.md item 10 (verified 2026-12-21), mandatory reporting is mostly set by state law; item 5 covers consumer-report rules for background checks. Point to `ministry-safety-child-protection-audit` for a full review and add the rule 11 line.
7. **6-month plan**: month by month, with owner (role) and measure. Include naming an apprentice in each group, launching new groups rather than only growing existing ones (Section 5), coach assignments, and one leader gathering.

## Tradition notes
- **Catholic:** parish small groups can use co-leader, apprentice and coach roles (Section 5 notes a Catholic parish model); the pastor or a staff member approves; tie groups to formation and seasons the parish keeps.
- **Black church traditions:** class leaders in some Methodist-heritage churches already form a care pipeline; build on it.
- **Mainline and Baptist:** Sunday school classes count as groups; check whether classes ever start new classes.
- **Orthodox:** study and catechism groups with the priest's blessing; leaders may need his approval.
- **Elected polities** (elders, deacons, vestry, councils): connect the pipeline to the nominating process and term limits in the governing documents.

## Output format
### Groups and leaders review — {org.name}
One paragraph: participation, pipeline health and the main bottleneck.
### Participation
Arithmetic, with any oversized groups listed.
### Group health
Table: Group | Purpose | Open | Leader trained | Apprentice | Coach | New people (12 mo) | Notes
### Pipeline
Table: Stage | Count | Ratio | Gap
### Bottlenecks
Two short blocks with evidence.
### Leader training and care
Table: Topic or practice | Rhythm | Owner
### 6-month plan
Table: Month | Actions | Owner (role) | Measure

## Rules
- Use the church's names for groups and roles; don't assume evangelical small-group models.
- No sign-up promotions, announcements or curriculum (rule 10).
- Never invent counts; unknowns go in [brackets].

## Close
End with the `small-group-leadership-pipeline-review` line from `../../shared/cta.md`.
