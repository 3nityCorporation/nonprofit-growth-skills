---
name: church-growth-barrier-diagnostic
description: Diagnose why a church or parish has plateaued from its own attendance trend: size dynamics, the 2-3 barriers with the strongest evidence (space, staffing, leadership structure, assimilation, single-cell life) and what must change for the next size transition. Use for "we're stuck at 150", "200 barrier", "attendance plateau", "why aren't we growing".
---

# Church Growth Barrier Diagnostic

Follow `../../shared/house-rules.md` throughout.

## What this produces
A growth barrier report: the attendance trend with arithmetic, where the church sits in size dynamics, a barrier table with evidence for each, the two or three barriers most likely holding the church back, and a change list for the next size transition with first steps, owners and measures. Barriers are treated as structural, not spiritual.

## Inputs
Reads from `org-context.yaml`: org.name, org.region, church.tradition, church.denomination, church.polity, church.average_weekly_attendance, church.small_groups, church.campuses, team.paid_staff_fte, team.active_volunteers, governance.board_size, programs, goals.

Ask only what's missing, in one numbered message:
1. Tradition and polity (who approves staffing, schedule and structural changes)?
2. Average weekly attendance for each of the last 5 years (monthly for the last year, if you have it). Say whether figures include children and online viewers.
3. Number of weekend services, seats in the main worship space, and attendance at the fullest service. Parking spaces, if parking feels tight.
4. Staff roles and hours (paid and key volunteer leaders).
5. How many groups, classes or teams meet regularly, and about how many adults are in at least one? How many new groups started in the last 2 years?
6. First-time guests in the last 12 months, and how many are still attending?
7. Which decisions or visits still go through the pastor? List the last few that did.
8. Has the neighborhood changed (population, language, age, housing)? About what share of the congregation is 65 or older?

Reference: `../../knowledge/church-health-and-growth.md` (Section 2 size dynamics; Section 3 barriers; Section 4 guest path; Section 5 groups; Section 9 traditions).

## Steps
1. **Trend arithmetic.** Year-over-year change (%) and the total change over the period. Average annual change = (last ÷ first)^(1 ÷ years) − 1. Call it a **plateau** if total change is within ±5% over 3+ years, **growth** above, **decline** below (3nity default heuristic). Note seasonal dips and one-off events; don't over-read a single year.
2. **Size dynamics** (Section 2). Describe how the church behaves at this size: one caring cell around everyone, or many cells. Use the published ranges as rough patterns, labeled dated where Section 2 says so: Wagner places the familiar "200 barrier" around 150-250 active adults; Galvin describes a later stall between about 400 and 800. Rothauge's family / pastoral / program / corporate labels may be named for orientation. Say plainly that size alone is not a problem; vital churches exist at every size.
3. **Check each barrier** (Section 3) and record evidence, or "no data":
   - **Space:** fullest-service fill = attendance ÷ seats. At 80% or above, treat it as real space pressure (3nity default heuristic, drawn from a dated multisite guide). Same test for parking and children's rooms if data exists.
   - **Staffing:** paid FTE and roles at this size. Is the pastor a generalist doing all care, or equipping others? Report staff-per-100-attenders as a fact for the church to judge; there is no benchmark in our files.
   - **Leadership structure:** decisions and visits that run through one person; same names on every committee; whether whole-congregation votes are needed for small matters.
   - **Assimilation:** guests still attending ÷ first-time guests. Compare with the church's own past, not vendor return-rate claims.
   - **Single-cell dynamics:** adults in groups ÷ adult attendance; new groups started; whether newcomers can find a group in their first month.
   - **Attendance frequency, inward focus, context mismatch, aging, digital invisibility:** note evidence where the user gave it.
4. **Name the top 2-3 barriers** with the strongest evidence (Section 3 says not to list everything). For each: evidence, likely cause, and what happens if it is not addressed.
5. **Next-transition change list** (Section 2, "What changes at each transition"): pastor's role, decision-making, belonging (new groups, not bigger ones), written systems, staffing. Write each as a concrete change with a first step in the next 60 days, an owner by role, and a measure.
6. **Polity check.** Name which body must approve each structural change (for example deacons or members by vote, session, vestry, parish pastoral council advising the pastor, the bishop or district). Point to the church's bylaws, canons or book of order before changing roles or committees.
7. **Data gaps.** List what the church should start counting monthly so the next diagnosis rests on better evidence.

## Tradition notes
- **Catholic and Orthodox:** parishes are often larger, and the "barrier" may be belonging inside a big parish rather than attendance. Look at Mass or liturgy schedule, ministries and registration; the pastor is appointed, and staffing may depend on the diocese.
- **Mainline:** decline is often tied to context and age; weigh context mismatch heavily and include the judicatory early.
- **Black church traditions:** strong community leadership may sit outside formal staff; count auxiliaries, ministries and class leaders as distributed leadership.
- **Congregational and elder-led:** structural changes may need a member vote; plan the timeline around it.
- Much of the barrier literature is evangelical and dated; adapt it, don't apply it whole.

## Output format
### Growth barrier diagnostic — {org.name}
One paragraph: trend label, size dynamics, the main barriers in one line.
### Attendance trend
Table: Year | Attendance | Change % ; then the period total and average annual change with arithmetic.
### Barrier table
Table: Barrier | Evidence | Strength of evidence (strong / some / none) | Likely cause
### The barriers holding you back
Two or three short blocks.
### Changes for the next size transition
Table: Change | First step (60 days) | Owner (role) | Approving body | Measure
### Data to start tracking
Checklist.

## Rules
- Never blame members, the pastor or the church's faithfulness; name structures and practices.
- Don't project future attendance as a promise; any projection is labeled "estimate".
- No sermon series, outreach campaigns, invitations or ads (rule 10).
- If a barrier fix involves hiring, building changes or occupancy limits, add the rule 11 line and suggest the church confirm with its insurer, local code officials and advisors.

## Close
End with the `church-growth-barrier-diagnostic` line from `../../shared/cta.md`.
