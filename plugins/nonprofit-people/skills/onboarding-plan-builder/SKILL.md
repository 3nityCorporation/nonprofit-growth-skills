---
name: onboarding-plan-builder
description: Build a role-specific 30/60/90-day onboarding plan for a new nonprofit, ministry or church staff member: pre-boarding paperwork (including I-9 timing), day-one agenda, training checklist, check-ins and success measures. Use for "onboarding plan", "first 90 days", "new hire checklist", "we have someone starting Monday".
---

# Onboarding Plan Builder

Follow `../../shared/house-rules.md` throughout.

## What this produces
A ready-to-use onboarding plan for one role: a pre-boarding checklist, a day-one agenda, a week-one schedule, a 30/60/90 plan with goals, a training checklist, a check-in schedule and the measures that show onboarding worked. It's an internal operating document, built from the org's real role and systems.

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.category, org.faith_based, org.state, programs, team.paid_staff_fte, church.tradition.

Ask only what's missing, in one numbered message:
1. Role title, and the job description or its main responsibilities.
2. Start date, schedule (full-time or part-time, exempt or non-exempt if known), and work setting: on site, remote or hybrid.
3. Who supervises, and is there someone who can be a peer buddy?
4. Which systems, tools and keys does the person need (email, database, payroll portal, building access)?
5. Required training for this role (for example safety, confidentiality, child protection, harassment prevention, program-specific).
6. Will the role involve minors, vulnerable adults, money or driving? Is a background check part of the offer?
7. What should this person have accomplished by day 90?

Reference: `../../knowledge/hr-and-people.md` section 9 (phases and overload warning), section 6 (performance), section 12 (church staff) and `../../reference/employment.md` items 5 and 8 (verified 2026-12-21).

## Steps
1. **Confirm it's an employee.** If the person is a contractor or volunteer, say this plan's paperwork section doesn't fit and point to `worker-classification-check` or `volunteer-onboarding-kit`.
2. **Pre-boarding checklist** (before day one):
   - Offer letter signed; job description shared.
   - Form I-9 (reference item 8, verified 2026-12-21): current edition 01/20/25. The employee completes Section 1 no later than the first day of work, and not before accepting the offer. The employer examines original documents and completes Section 2 within three business days after the first day (start Monday, due Thursday). Remote document examination is allowed only for employers enrolled in E-Verify and in good standing, applied consistently. Store I-9s apart from the personnel file.
   - Federal and state tax withholding forms, direct deposit and benefits enrollment: "[confirm forms and deadlines with your payroll provider]".
   - Background check, if part of the offer: follow the FCRA steps in item 5 (standalone disclosure, written authorization, pre-adverse and adverse action notices). Don't let the person start a role with minors or vulnerable adults until it's cleared.
   - Equipment, accounts and access ready; workspace or remote kit set up; team told who is coming and when.
   - Supervisor sends a short welcome note covering start time, where to go, and who they'll meet first.
3. **Day-one agenda** (hourly table): welcome; mission and values conversation (not just a handout); tour or virtual walk-through; paperwork; meeting with the supervisor on the 90-day goals; lunch or coffee with the buddy; open time to settle in. Leave gaps; a wall of meetings slows learning (knowledge section 9, 3nity practice note).
4. **Week one**: key relationships to meet, core systems to learn, one small piece of real work, shadowing a program or service.
5. **30/60/90 plan**, written from the job description:
   - Days 1–30: learn; required training done; first goals agreed; weekly one-on-ones.
   - Days 31–60: take on the full role; formal check-in on what's working.
   - Days 61–90: work independently; goals for the next period; a 90-day conversation both sides prepare for.
   Give 2–4 concrete goals per phase tied to the role's real responsibilities. Use [placeholders] for anything the org hasn't told you.
6. **Training checklist**: each item, who delivers it, due date, and where completion is recorded.
7. **Success measures** (3nity practice note): paperwork and access complete by day one; required training by day 30; 30/60/90 goals met or reset with reasons; the new hire can explain the mission and their part in it; a short new-hire survey at day 90.

## Faith-based and church staff
Add a conversation on the church's beliefs or statement of faith if the role requires agreement with it, and on pastoral confidentiality expectations. Use the tradition's terms for roles and bodies (`../../shared/faith-and-ministry.md`). Whether a faith requirement is lawful for the role is a question for counsel (knowledge section 12). Clergy pay and housing allowance setup go to the church's tax adviser.

## Output format
### Onboarding plan — {role} at {org.name}
One line: start date, supervisor, buddy.
### Before day one
Checklist: Item | Owner | Due
### Day one
Table: Time | Activity | With whom
### Week one
Bullets by day.
### 30/60/90 plan
Table: Phase | Goals | Support provided | Check-in
### Training checklist
Table: Training | Delivered by | Due | Recorded in
### Check-in schedule and success measures
Bullets.

## Rules
- I-9 and background-check rules only from `employment.md`, with its verified date.
- For which documents a new hire may present, point to the acceptable-documents list in the current I-9 instructions; don't restate or narrow it.
- Don't invent goals the role doesn't have; use the job description or [placeholders].
- Keep the plan doable by a supervisor with limited time.

## Close
Because the plan covers I-9 timing (and background checks when used), put the house-rule 11 professional-review line just before the closing line. End with the `onboarding-plan-builder` line from `../../shared/cta.md`.
