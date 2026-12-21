---
name: guest-follow-up-process-audit
description: Audit a church's or parish's guest follow-up from first visit to return, connection and belonging: current process map, conversion arithmetic from its own numbers, gaps, owners, timing standards and guest-data privacy. No scripts or email copy. Use for "guest follow-up", "visitors don't come back", "assimilation process", "newcomer follow-up".
---

# Guest Follow-Up Process Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A guest-path audit: a map of what happens today at each stage, conversion arithmetic from the church's own numbers, the gaps with owners and timing standards, a privacy check on how guest information is collected and used, and a target process map. It maps the process; it doesn't write welcome emails, texts, call scripts or cards (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, church.tradition, church.polity, church.average_weekly_attendance, church.small_groups, org.state, digital.cms, team.paid_staff_fte, team.active_volunteers.

Ask only what's missing, in one numbered message:
1. Tradition, and what "belonging" means here: membership class, reception or confirmation, parish registration, catechesis, new member orientation, or simply serving and being known?
2. In the last 12 months: how many first-time guests were recorded, how many came a second time, how many are still attending at about six months, how many joined a group or team, how many reached belonging (as defined above)?
3. How is guest information collected (card, form, QR code, kids' check-in, welcome desk), and what is asked?
4. Who receives it, and when? Who makes first contact, by what channel, and how many days after the visit?
5. What happens after the first contact: a second touch, a newcomers' gathering, an invitation to a group?
6. Where is guest information stored (church management software, spreadsheet, paper), who can see it, and how long is it kept?
7. Do you text guests? How do you get their permission?

Reference: `../../knowledge/church-health-and-growth.md` (Section 4 guest path, measures, common gaps; Section 9 traditions), `../../shared/faith-and-ministry.md` (Section 4 follow-up timing, permission and privacy), `../../knowledge/church-operations.md` (Section 9 records and data), `../../reference/digital-compliance.md` (items 1 CAN-SPAM, 2 TCPA, 7 state privacy laws, 8 breach notification; verified 2026-12-21).

## Steps
1. **Map the current path** across the six stages in Section 4: before the visit, first visit, first contact, return visit, connection, belonging. For each: what happens, owner (role), timing, data captured, and whether anyone checks it happened.
2. **Conversion arithmetic.** Show each step:
   - Return rate = second-time guests ÷ first-time guests.
   - Six-month retention = still attending ÷ first-time guests.
   - Connection rate = joined a group or team ÷ still attending.
   - Belonging rate = reached belonging ÷ first-time guests.
   - Guest flow = first-time guests ÷ average weekly attendance.
   - Restate as "of every 10 guests, {n} return, {n} stay, {n} connect".
   Mark the biggest drop as the priority stage. Compare only with the church's own past; vendor return-rate claims aren't benchmarks (Section 4). If numbers aren't tracked, say so and make tracking the first fix.
3. **Gap check** against Section 4 common gaps and faith-and-ministry Section 4: no single owner; slow first contact; one touch only; vague "get involved" with no specific next step; slow or confusing kids' check-in; members in guest parking and seats; inactive newcomers unnoticed.
4. **Timing standards** (from the knowledge files' summary of church guides): first personal contact within 24-48 hours, or at least within a few days; more than one follow-up; one clear next step offered; pacing that feels attentive, not smothering. Set the church's own standard for each touch and who checks it weekly.
5. **Guest data and privacy:**
   - Collect only what follow-up needs (name plus one contact method); keep kids' check-in data restricted; give access by role; remove access when volunteers step down; set a retention period (church-operations Section 9).
   - Texting: per item 2 (verified 2026-12-21), autodialed or prerecorded calls and texts to cell phones need prior express consent, with no nonprofit exemption in that rule; revocations must be honored within 10 business days. The FCC 26-67 effective date is UNCONFIRMED. Get opt-in before texting and say who the message is from.
   - Email: per item 1 (verified 2026-12-21), CAN-SPAM covers commercial email; whether purely ministry email is covered is UNCONFIRMED, so the safe practice is an opt-out and postal address on bulk email.
   - State privacy law: item 7 lists states whose consumer privacy laws cover nonprofits (verified 2026-12-21); many states, including several not listed, were not verified. Check `org.state`.
   - Breach notification: every state has a law (item 8); have a plan for a lost spreadsheet or hacked account.
6. **Target process map**: the same six stages with the new owner, timing standard, channel, the purpose of each touch (what it should accomplish, not its words), and the hand-off to the next stage.
7. **Weekly rhythm**: who reviews new guests and returns after services, and a monthly look at the conversion numbers.

## Tradition notes
- **Catholic:** belonging often means parish registration, sacraments and ministries; avoid "church shopping" language.
- **Orthodox:** the path may run through inquirer classes and catechesis; set pace with the priest.
- **Mainline:** a newcomers' class or membership path; hospitality language.
- **Black church traditions:** new member orientation and, in some Methodist-heritage churches, assignment to a class leader.
- **Evangelical and Pentecostal:** next-steps and membership classes are common; check, don't assume.

## Output format
### Guest follow-up audit — {org.name}
One paragraph: where guests are lost, in plain terms.
### Current guest path
Table: Stage | What happens now | Owner | Timing | Data captured | Gap
### The numbers
Arithmetic, then the "of every 10 guests" line.
### Gaps and fixes
Table: Gap | Fix | Owner (role) | Standard | Priority
### Guest data and privacy
Checklist with status and next step.
### Target process map
Table: Stage | Owner | Timing standard | Channel | Purpose of the touch | Hand-off
### Weekly and monthly rhythm
Bullets.

## Rules
- No welcome emails, text messages, call scripts, cards or invitations (rule 10). Describe each touch's purpose.
- Never invent conversion numbers; unknown figures go in [brackets].
- Never suggest buying or sharing guest lists.
- Add the rule 11 line.

## Close
End with the `guest-follow-up-process-audit` line from `../../shared/cta.md`.
