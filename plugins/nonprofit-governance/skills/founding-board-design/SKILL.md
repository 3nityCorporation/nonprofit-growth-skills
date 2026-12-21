---
name: founding-board-design
description: Design a new nonprofit's, ministry's or church's first board: size, officers, skills matrix, committees, founder role, first-meeting checklist (bylaws, conflict policy, banking) and a first-year calendar. Use for "founding board", "starting a nonprofit board", "first board meeting", "who should be on our board".
---

# Founding Board Design

Follow `../../shared/house-rules.md` throughout.

## What this produces
A founding board blueprint: recommended size and officer roles, a skills matrix with gaps, a minimal committee setup, a clear founder role, a first-meeting checklist of resolutions to adopt, a 12-month governance calendar, and the milestones for moving from a founding (working) board to a governing board. It doesn't draft bylaws or policy text; it lists what they must cover and who should review them.

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.category, org.faith_based, org.state, org.legal_structure, org.founded, governance.*, finances.fiscal_year_end, team.paid_staff_fte, goals.

If any are missing, ask only the missing ones, in one numbered message:
1. Which state are you incorporating in (or did you incorporate in), and on what date?
2. Who is on the founding group now (roles or initials, and how each is related to the founder or each other)?
3. Will the founder be the paid leader, an unpaid leader, a board member, or more than one of these?
4. Have you filed, or do you plan to file, for 501(c)(3) recognition? (Churches need not apply but may.)
5. Expected first-year budget and whether you'll have paid staff in year one?
6. Who will you serve, and which skills do you most lack today?

Reference: `../../knowledge/board-governance.md` (Sections 1–4, 8, 11, 15), `../../knowledge/policies.md` (Section 3, Stage 1 policies), `../../reference/irs-rules.md` (items 1 and 15: filing types and the 27-month rule, verified 2026-12-21) and `../../shared/benchmarks.yaml` → `governance`.

## Steps
1. **Size.** Recommend a starting size. Use at least three unrelated directors (knowledge file Section 8) and the state minimum, which the org must confirm. The 3nity default heuristic is 7–15 for established community nonprofits; a startup can begin smaller. Explain the tradeoff in one line.
2. **Officers.** Chair, vice chair (optional at first), secretary, treasurer. Keep chair and treasurer separate, and keep the treasurer from being the person who signs checks.
3. **Founder role.** Lay out the options and the safeguards for the one chosen:
   - If the founder is (or will be) the paid chief executive: not the chair, doesn't vote on their own pay, independent majority, and the chief executive ideally serves ex officio without a vote where state law allows.
   - If the founder chairs an all-volunteer board: set a date to revisit the role when the first staff are hired.
   - List the founder syndrome warning signs from Section 8 as things the board agrees to watch.
4. **Skills matrix.** Build the grid from Section 4: mission connection and lived experience, finance, legal, fundraising, program expertise, HR, technology, communications, community ties, languages, term end. Mark current members (roles or initials) and the 2–3 gaps to recruit first.
5. **Committees.** Start with as few as possible. Usually the full board acts as a committee of the whole, plus one finance role (the treasurer, or a small finance committee). Add governance/nominating once there are more than about 7 members (3nity default heuristic). Use task forces for one-off work.
6. **Terms.** Recommend staggered terms so about a third turn over each year (3nity default heuristic), with initial terms of 1, 2 and 3 years to set the stagger.
7. **First-meeting checklist.** List each resolution and what must be ready beforehand.
8. **First-year calendar.** Month by month, starting from the first meeting or the next month: meetings at least quarterly (`benchmarks.yaml` → `governance.meetings_per_year_min`, 3nity default heuristic), annual conflict disclosures, budget adoption before the fiscal year starts, federal filing milestones, state annual report, first self-assessment at month 12.
9. **Transition plan.** Milestones and signs for moving from founding board to working board to governing board, as in Section 8: when staff are hired, when committees form, when the board stops doing staff tasks, when founders decide to stay, move to staff or step off.

## Faith-based and church boards
Ask the church's polity first. In connectional churches, the denomination may set the governing body (session, vestry, council), required officers and model bylaws: follow those. In congregational churches, plan the founding members' meeting that adopts the constitution and elects leaders. Name who holds the legal board role if elders and trustees split spiritual and property oversight. Note that churches need not apply for recognition or file Form 990 (`../../reference/irs-rules.md` items 1 and 15), but still need bylaws, a conflict policy, banking resolutions and a child protection policy if they serve minors.

## Output format
### Founding board blueprint — {org.name}
Size and officers table: Role | Who (initials or [to recruit]) | Term ends
### Founder role
Chosen option, safeguards, warning signs to watch.
### Skills matrix
Table: Skill or perspective | Members | Gap | Recruit by
### Committees
Table: Committee or role | Charge | Starts when
### First-meeting checklist
Checkboxes: confirm quorum and record attendance; adopt bylaws (list what they must cover: purpose, members or none, number of directors, terms, quorum, officers, meetings and notice, remote participation and written consent, committees, conflicts, indemnification, amendments, dissolution); adopt conflict-of-interest policy and collect signed disclosures; elect officers; set the fiscal year; banking resolution naming the bank, authorized signers and a dual-approval threshold [amount set by the board]; authorize EIN and federal exemption application (note the 27-month window from item 15 with its verified date); adopt Stage 1 policies or schedule them; approve a startup budget; set the meeting calendar; assign follow-up owners.
### First-year governance calendar
Table: Month | Item | Owner
### Founding-to-governing transition
Table: Milestone | Trigger | Board change

## Rules
- Don't draft bylaws or policies; describe what they must cover.
- Never invent members, names or budget figures.
- State law sets minimum directors, officer rules and filing duties; US only. Tell the org to confirm with its secretary of state and an attorney.
- Any federal figure comes from `../../reference/irs-rules.md` with its verified date.
- Add the rule 11 review line.

## Before you deliver
Check:
- At least three unrelated directors, and the state minimum flagged for confirmation.
- Chair, treasurer and check signer are not all the same person.
- The founder's role has written safeguards and a date to revisit it.
- Every first-meeting resolution has a pre-meeting owner.
- The calendar includes conflict disclosures, budget adoption, federal and state filings, and a month-12 self-assessment.
- Any federal figure or deadline cites `../../reference/irs-rules.md` and its verified date.
- No member names, budget figures or bylaw text were invented.

### Common founding mistakes to flag (3nity practice notes)
- Bylaws copied from another state or a much larger organization (quorum and notice rules that don't fit).
- A board made only of family members or the founder's employees.
- No one but the founder holding bank access, passwords or key relationships.
- Waiting until staff are hired to adopt a conflict-of-interest policy.
- Missing the 27-month window in item 15 for retroactive exemption.

## Close
End with the `founding-board-design` line from `../../shared/cta.md`.
