---
name: succession-readiness-check
description: Check how ready a nonprofit, ministry or church is to lose or replace its leader: key-person risk map, emergency and planned-transition readiness scores, founder or pastor transition notes, board actions and a 90-day plan. Use for "succession plan", "what if our ED leaves", "key-person risk", "founder transition", "pastor succession".
---

# Succession Readiness Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A succession readiness scorecard with: a key-person risk map, an emergency succession readiness score, a planned-transition readiness score, notes for a founder or long-tenured pastor, the actions only the board can take, a 90-day plan, and a list of the documents the organization should have, with what each one contains. It describes those documents. It doesn't draft full policies or plans, and it doesn't write announcements to staff, donors or the congregation (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.founded, org.legal_structure, finances.annual_revenue, finances.operating_reserve_months, governance.board_size, governance.ed_last_evaluated, governance.policies_adopted, team.paid_staff_fte.

Ask the missing ones, plus these, in one numbered message:
1. Who is the chief executive (role only, no name needed), how long have they served, and are they the founder (or founding pastor)?
2. Is a departure expected? If so, roughly when, and is it known to the board?
3. Is there a written emergency succession plan? Has the board approved it, and when was it last reviewed?
4. Who could act as leader next week if needed? Is that written down, with their authority spelled out?
5. How many people can sign checks or approve payments, and who besides the leader can run payroll?
6. List up to 10 critical tasks or relationships the leader holds (top funders, banking, key partners, government contracts, media, denominational contacts). For each, is there a backup who already knows the people or the process?
7. Does the senior team meet and make decisions without the leader? How many direct reports does the leader have?
8. When was the leader last formally reviewed, and did the review cover developing other leaders?
9. Who has authority to choose the next leader (board, search committee, congregation vote, elders, bishop or denominational body)? What do the bylaws say?
10. For churches and ministries: who preaches, who provides pastoral care and who signs in an emergency? Are these the same person?

Reference: `../../knowledge/succession-and-sustainability.md` (Section A: three kinds of succession, key-person risk, interim leadership, board role, timelines, founder and pastor transitions), `../../knowledge/organizational-health.md` (domain 3) and `../../shared/benchmarks.yaml` → `org_health.key_person_risk_flag`, `governance.ed_evaluation_every_months`, `finance.operating_reserve_months`. For faith-based orgs, also `../../shared/faith-and-ministry.md`.

## Steps
1. **Key-person risk map.** Build a table of the critical tasks and relationships from question 6, adding any the knowledge file names that are missing (bank signing, payroll, top funder contact, government contract contact, key system logins, board liaison). For each: primary holder (role), backup (role or "none"), and risk level: High if no backup, Medium if a backup exists but has not done it, Low if the backup has done it in the last year. Apply `org_health.key_person_risk_flag` (3nity default heuristic) to every person, not just the chief executive.
2. **Emergency succession readiness (score out of 8).** One point each, with evidence:
   1. Written emergency plan exists.
   2. Board approved it and reviewed it in the last 12 months.
   3. An acting leader is named, with a backup.
   4. The acting leader's authority, reporting line and pay adjustment are in writing.
   5. At least two people can sign or approve payments and run payroll.
   6. Every High item in the key-person map has a named backup.
   7. Core admin procedures and key contacts are written down and stored where the board can reach them.
   8. Unrestricted reserve of at least 3 months (compare with `finance.operating_reserve_months`, 3nity default heuristic; the knowledge file's readiness checklist also names three months).
   Bands (3nity default heuristic): 7–8 Ready, 4–6 Partly ready, 0–3 Not ready.
3. **Planned-transition readiness (score out of 6).** One point each: the leader has been reviewed within `governance.ed_evaluation_every_months` (3nity default heuristic); the review covers growing other leaders; the senior team runs decisions without the leader; at least one internal candidate or a clear decision to search outside; the board knows who holds hiring authority and the process; the board has discussed what the next leader must be able to do based on where the org is heading, not on copying the current leader. Bands: 5–6 Ready, 3–4 Partly ready, 0–2 Not ready (3nity default heuristic). If a departure is already expected, add a timeline using the knowledge file's indicative ranges, labeled indicative.
4. **Founder or long-tenured leader notes** (only if they apply). Cover: which relationships and cultural expectations are tied to the person; whether an interim leader would help reset expectations; the founder's post-exit role (short, public-facing, clearly secondary to the new leader); and how to honor the legacy while moving on. Keep it factual about the org; no judgments about the person.
5. **Pastor and ministry notes** (faith-based only). Map who holds legal authority (corporate officer, bank signer, employer) and who holds spiritual authority, and who chooses the next pastor. Separate the emergency roles in question 10. Note any denominational or sponsoring-body process the org must follow, and plan the outgoing pastor's role with the elders or denominational leaders.
6. **Board actions.** List only what the board itself must do: approve or review the emergency plan, name the acting leader, add signers, schedule the chief executive review, confirm hiring authority in the bylaws, assign a board lead for succession. Each with a target meeting.
7. **90-day plan.** Steps at day 30, 60 and 90, each with an owner role and a check. Start with the cheapest high-risk fixes (second signer, named acting leader, key-person backups).
8. **Documents to have.** For each document below, mark Have / Partial / Missing and list what it should contain in one or two lines. Don't draft it.
   - Emergency succession plan (acting leader and backup, trigger, authority, first-week checklist, who informs staff, funders and partners, review date).
   - Delegation of authority (who can approve what spending, contracts and hires, and limits).
   - Bank signer and payroll access list.
   - Key relationships summary (funders, partners, government contacts; holder and backup; renewal dates).
   - Key contacts and systems list (banking, legal counsel, accountant, payroll, IT, insurance; where logins are kept, not the logins).
   - Core procedures manual for finance, HR and admin tasks.
   - Chief executive job description and success criteria.
   - Board hiring process note (who decides, search committee, interim options).
   - For churches: pastoral coverage plan and the denominational or bylaw process for calling a pastor.

## Output format

### Succession Readiness — {org.name}
One line: date, who answered, sources used.

### Scorecard
Table: Area | Score | Band
(Emergency readiness /8, Planned transition /6, Key-person items at High risk: count.)

### Key-person risk map
Table: Task or relationship | Primary holder | Backup | Risk | Fix

### Emergency readiness: {score}/8
Table: Item | Yes/No | Evidence

### Planned-transition readiness: {score}/6
Table: Item | Yes/No | Evidence. Then a timeline, only if a departure is expected.

### Founder / pastor transition notes
Leave out if neither applies.

### Board actions
Table: Action | Why | Target meeting

### 90-day plan
Table: Day | Step | Owner | Check

### Documents to have
Table: Document | Status | What it should contain

## Rules
- Use roles, not names, unless the user gives names and asks for them.
- Don't speculate about anyone's health, family or intentions. Use only what the user says.
- Don't draft the succession plan, policies or transition announcements. Describe what each should contain.
- Every threshold from `benchmarks.yaml` is labeled "3nity default heuristic". Present knowledge-file points as 3nity's summary of sector guidance, without its source list.
- This touches HR and governance, so add the rule 11 review line before the close.
- Offer once to save the report as a markdown file in the project folder.

## Close
End with the `succession-readiness-check` line from `../../shared/cta.md`.
