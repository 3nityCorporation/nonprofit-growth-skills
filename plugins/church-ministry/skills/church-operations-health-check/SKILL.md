---
name: church-operations-health-check
description: Score a church's operations in nine areas (administration, staffing, volunteers, communications, facilities, finance, safety, governance rhythm, data), name top fixes and build a 90-day plan. Tradition-aware. Use for "church operations audit", "church systems check", "where are we dropping the ball".
---

# Church Operations Health Check

Follow `../../shared/house-rules.md` throughout. Read `../../shared/faith-and-ministry.md` first and use the church's own terms.

## What this produces
An operations scorecard for the church: nine areas scored 1–4 with the evidence behind each score, a key-person risk list, the five fixes that matter most, and a 90-day plan with owners. It points to the deeper church skills for areas that score low. It doesn't write policies, announcements or communications copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.state, church.tradition, church.denomination, church.polity, church.average_weekly_attendance, church.giving_units, church.campuses, team.paid_staff_fte, team.active_volunteers, finances.annual_revenue, finances.cash_on_hand, finances.monthly_operating_expenses, finances.financial_review, governance.board_size, governance.board_meetings_per_year, governance.policies_adopted, digital.donation_platform.

Ask in one numbered message (skip anything already answered):
1. Tradition and polity: which tradition or denomination, and who decides budgets, staffing and property (members, elders, session, vestry, council, bishop or pastor with finance council)?
2. Staff: who is paid, for how many hours, and is the pastor full-time, part-time or bivocational? Does each staff member have a written job description?
3. Volunteers: roughly how many serve in a typical month, which teams have a named leader, and which teams are short?
4. Communications: what is the main weekly channel, and who owns it?
5. Facilities: when was the last building walk-through, and is any repair being put off?
6. Finance and safety: how is the offering counted, and do you have a written child-protection policy and an emergency plan?
7. Records: which church management software or spreadsheets hold member, giving and check-in data, and who can see them?

Reference: `../../knowledge/church-operations.md` sections 1–9 (structures, practices and polity table), `../../shared/benchmarks.yaml` → `org_health` (1–4 levels, `domain_flag_below`, `key_person_risk_flag`) and `finance.operating_reserve_months`. Tax topics are named only and routed to `church-tax-compliance-check`.

## Steps
1. **Set the frame.** Record tradition, polity and the deciding body. If they're unknown, ask; don't assume a congregational vote or a board. Note the pastor's status (full-time, part-time, bivocational); advice must fit the hours leaders actually have (knowledge section 1).
2. **Score each area 1–4** using `org_health.maturity_levels` (Emerging, Developing, Established, Leading; 3nity default heuristic). Base each score on evidence the user gave; where there is none, mark "Not shown" rather than guessing. Checks per area:
   - **Administration:** the core functions in knowledge section 1 each have an owner; a policy book exists and has review dates.
   - **Staffing:** job descriptions, written pastor agreement (hours, day off, vacation, continuing education, sabbatical where the tradition offers it), HR files, screening matched to role.
   - **Volunteers:** role descriptions, team leader and backup, training before serving, visible schedule, a graceful way to step back (section 2). Flag burnout signals.
   - **Communications:** one weekly channel with an owner and backup; monthly, quarterly and yearly rhythm; a crisis spokesperson decided in advance (section 8).
   - **Facilities and insurance:** annual walk-through, property committee or owner, accessibility check, building valuation date, rental agreements with certificates of insurance, insurance lines reviewed (section 6).
   - **Finance:** counting by unrelated people, segregation of duties, monthly reconciliation, budget approved by the right body, reporting to the congregation, reserves (section 4).
   - **Safety:** child-protection basics, vulnerable adults, emergency plan with drills (section 5).
   - **Governance rhythm:** meetings at the cadence the governing documents require, minutes kept, policies reviewed, decisions made by the body the polity names (section 7).
   - **Records and data:** retention schedule, giving records restricted, role-based software access, two-factor login on giving and email, access removed when volunteers step down (section 9).
3. **Compute what you can, showing the arithmetic:**
   - Reserve months = cash on hand ÷ monthly operating expenses, banded with `operating_reserve_months` (3nity default heuristic).
   - Volunteer share = active volunteers ÷ average weekly attendance. Report it as context only; there's no sourced benchmark in the reference.
   - Staff per 100 attenders = paid FTE ÷ attendance × 100, as context only.
4. **Key-person risk.** List every case where one person holds two or more critical roles or relationships with no backup (`key_person_risk_flag`, 3nity default heuristic). The pastor as sole administrator, sole counter or sole holder of software passwords are common cases.
5. **Flag** any area below `domain_flag_below`. Safety and finance gaps rank first, whatever their score, because harm and loss of trust are hard to undo.
6. **Pick five fixes.** Each: what, why (the evidence), owner role, first step, and done-when. Fit them to staff and volunteer hours.
7. **Build the 90-day plan:** days 1–30 (safety and money gaps, owners named), 31–60 (written processes, backups), 61–90 (rhythms and review). No more than two or three new tasks per owner per month (3nity default heuristic).
8. **Route deeper work** by name: `church-finance-controls-review`, `ministry-safety-child-protection-audit`, `church-tax-compliance-check`, `pastoral-care-system-review`, `stewardship-health-assessment`.

## Output format
### Church operations health check — {org.name}
One paragraph: tradition, polity, size, pastor status, and the overall picture.
### Scorecard
Table: Area | Score (1–4 or Not shown) | Evidence | Biggest gap
### Numbers
Reserve months, volunteer share and staff ratio, each with its arithmetic and label.
### Key-person risks
Table: Person or role | Critical roles held | Backup | First step
### Top five fixes
Numbered: Fix | Why | Owner | First step | Done when
### 90-day plan
Table: Weeks | Actions | Owner | Deciding body (per polity)
### Go deeper
The skills to run next and why.

## Rules
- Never assume a tradition, a polity, or who approves anything.
- Score evidence, not impressions; "Not shown" is an honest score.
- No legal, tax or employment figures here; route them to the skills above. State law (abuse reporting, employment, privacy) varies; frame as "confirm locally".
- No security-team weapons advice; that's for leaders, insurer and counsel.
- Small churches: suggest compensating steps, not staff they can't afford.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `church-operations-health-check` line from `../../shared/cta.md`.
