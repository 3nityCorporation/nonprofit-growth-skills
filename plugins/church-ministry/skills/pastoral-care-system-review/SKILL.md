---
name: pastoral-care-system-review
description: Review a church's care system: care layers, intake and triage, referrals, crisis steps, confidentiality and its limits (mandatory reporting), boundaries, carer training, pastor rest. Scorecard and 90-day plan. Use for "pastoral care review", "care ministry system", "people fall through the cracks".
---

# Pastoral Care System Review

Follow `../../shared/house-rules.md` throughout. Read `../../shared/faith-and-ministry.md` and use the church's terms (care team, deacons, lay care ministers, class leaders, elders, shepherds, visitors to the homebound).

## What this produces
A review of the church's care system: who provides care at each layer, how requests come in and are triaged, how referrals and crises are handled, where confidentiality and boundaries are clear or not, how carers are trained, and whether the pastor is getting rest. Each area is scored, with the top fixes and a 90-day plan. It designs the system; it doesn't provide counseling, write prayers or devotional content, or write care-team training materials (rule 10). It is not a mental-health or crisis service.

## Inputs
Reads from `org-context.yaml`: org.name, org.state, church.tradition, church.denomination, church.polity, church.average_weekly_attendance, church.small_groups, team.paid_staff_fte, team.active_volunteers.

Ask in one numbered message (skip anything already answered):
1. Tradition and structure: who carries care in your church today (pastor, other clergy, deacons, elders, class leaders, care team, small group leaders)?
2. How do care needs reach you (cards, form, phone, text, group leaders, word of mouth), and who sees them first?
3. Is there a log or list of open care needs, and how do you know each one got followed up?
4. Do you have a referral list (counselors, crisis lines, domestic violence, addiction, food and housing help)? When was it last checked?
5. What happens in a crisis: suicide risk, abuse disclosure, a death, a hospital admission after hours?
6. What do carers and prayer chains do with private information? Is there written guidance on confidentiality and its limits?
7. Are carers trained before they visit? On what, and how often?
8. For the pastor: written agreement on hours and days off? Vacation taken last year? A confidant, supervisor or peer group outside the congregation? Sabbatical, where your tradition offers it?

Reference: `../../knowledge/church-operations.md` section 3 (care layers, triage and referral, confidentiality, boundaries, self-care), section 1 (pastor workload), section 5 (vulnerable adults, reporting) and section 9 (records). Mandatory reporting from `../../reference/employment.md` item 10 (verified 2026-12-21). Size dynamics from `../../knowledge/church-health-and-growth.md` section 2.

## Steps
1. **Map the care layers** (knowledge section 3): Layer 1 everyday care (group or class leaders, deacons, care team, each with a manageable set of households); Layer 2 trained lay care ministers (hospital, homebound, grief, meals); Layer 3 clergy and pastoral staff (sacramental and end-of-life ministry, crisis, complex situations); Layer 4 outside professionals. Name who fills each layer and where it's empty. Use the tradition's own structure (for example, class leaders in some Methodist-heritage and Black church traditions, per the knowledge file; deacons, elders or a care team elsewhere). Ask; don't assume.
2. **Coverage arithmetic.** Households per Layer 1 carer = households in care ÷ Layer 1 carers, showing the numbers. Ask what load the church considers manageable; none is sourced. In churches past the single-cell size, note that care has to move beyond the pastor and people may at first feel this as the pastor caring less (church-health section 2).
3. **Intake and triage.** Check for one or two clear intake channels, a named person who reviews needs on a set schedule, urgency levels with response windows the church sets, and assignment by urgency and fit. A simple 3nity structure: Urgent (risk to life or safety, same day, clergy or care lead, emergency services first), High (death, hospital, acute crisis, within a day or two, clergy or trained lay minister), Routine (ongoing support, check-ins, lay carers). Response windows are 3nity default heuristics for the church to adjust.
4. **Tracking.** A log with date, need, who responded and next step (knowledge section 3), restricted to those who need it, so no need is forgotten. Check that open items are reviewed and closed.
5. **Referral.** Lay carers aren't counselors; serious matters go to a care supervisor or pastor right away; life-or-death and medical decisions belong with clergy and family. Check for a current referral list, including counselors outside the church's tradition, and a yearly review.
6. **Crisis protocols.** Check that the church has written steps for: risk of self-harm or harm to others (call emergency services or a crisis line first); abuse disclosure (route to `ministry-safety-child-protection-audit`); a death; after-hours contact. Name who is on call.
7. **Confidentiality and its limits.** Check for written guidance: carers keep private what they learn; common exceptions are risk of harm, permission given, public knowledge, and what law or church policy requires to be reported (knowledge section 3). Mandatory reporting is mostly state law and states define their own reporters, some including clergy or every adult (employment item 10); clergy-communication rules vary. Tell the church to confirm its state's rules with counsel and to train carers that confidentiality never covers abuse of a child or vulnerable adult. Prayer chains share only what the person approved.
8. **Boundaries** (knowledge section 3): no secret one-on-one relationships with minors; visits to the opposite sex or vulnerable adults follow policy; carers don't handle a recipient's money; records of care are kept securely.
9. **Training.** Before first visit: listening, knowing one's limits, confidentiality and its limits, reporting, boundaries, when to escalate. Refresh yearly (3nity default heuristic). Record who's trained.
10. **Pastor and carer rest.** Check the written agreement, weekly day off, vacation actually taken, sabbatical where offered, and an outside confidant or peer group (knowledge sections 1 and 3). Carers who serve without rest burn out; check carer rotation too.
11. **Score six areas 1–4** (3nity default heuristic): structure and coverage, intake and tracking, referral and crisis, confidentiality and boundaries, training, rest. Pick the top four fixes.

## Output format
### Pastoral care system review — {org.name}
One paragraph: tradition, size, who carries care, the main risk.
### Care layers
Layer | Who serves | Households or cases | Gap
### Scorecard
Area | Score | Evidence | Gap
### Crisis and reporting checklist
Item | In place? | Fix
### Top fixes
Numbered: Fix | Why | Owner | First step
### 90-day plan
Days 1–30 (crisis steps, reporting, referral list), 31–60 (intake, log, triage), 61–90 (training, rest plan, review). Owner per line.

## Rules
- No counseling, diagnosis or crisis advice beyond "contact emergency services or a crisis line".
- No state reporting rules or clergy-privilege claims as fact.
- No added scripture or prayers unless asked. Don't judge the church's theology of care.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `pastoral-care-system-review` line from `../../shared/cta.md`.
