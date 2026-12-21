---
name: board-health-assessment
description: Board self-assessment for a nonprofit, ministry or church: a questionnaire members can fill in, scoring across seven areas, skills-matrix gaps, a scorecard, top risks and a 90-day board development plan. Use for "board self-assessment", "how healthy is our board", "board evaluation survey", "skills matrix", "our board isn't engaged".
---

# Board Health Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
Two things. First, a board self-assessment questionnaire the chair can send to every voting member (and, separately, the chief executive). Second, once answers or facts are in, a scored board health report: a scorecard for seven areas, a skills-matrix gap table, the top risks, and a 90-day board development plan with owners. It doesn't recruit members or write recruitment materials.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, governance.* (board_size, board_meetings_per_year, term_limits, committees, policies_adopted, last_board_self_assessment, ed_last_evaluated), finances.annual_revenue, team.paid_staff_fte.

If any of these are missing, ask only the missing ones, in one numbered message:
1. How many voting board members, and how many seats are open?
2. How many board meetings in the last 12 months, and was a quorum missed at any?
3. Do your bylaws set term limits, and are they followed?
4. Which committees are active?
5. Which written policies has the board adopted (conflict of interest, whistleblower, document retention, others)?
6. When did the board last assess itself, and when was the chief executive last evaluated in writing?
7. Do you want the questionnaire only, or do you already have member responses to score?

Reference: `../../knowledge/board-governance.md` (duties, roles, size, terms, meetings, evaluation, self-assessment areas, red flags in Section 14, church notes in Section 15) and `../../shared/benchmarks.yaml` → `governance`.

## Steps
1. **Build the questionnaire** (if no responses yet). Number every item. Each uses a 1–4 scale (1 = not true, 2 = partly, 3 = mostly, 4 = fully) plus "don't know". Keep it to about 30 items, 4–5 per area, so it takes 15 minutes:
   - A. Composition and renewal (skills fit, open seats, terms followed, recruitment beyond insiders' networks).
   - B. Engagement (attendance, preparation, committee work, personal giving participation).
   - C. Meeting practice (materials ahead, strategy time vs. reports, consent agenda, clear decisions, executive session).
   - D. Oversight (understands financials, budget approved on time, risk reviewed, Form 990 reviewed before filing where one is filed).
   - E. Fundraising and ambassador role (each member helps in some agreed way; board giving participation known).
   - F. Chief executive partnership (written goals, annual written evaluation, roles clear, board directs only the chief executive).
   - G. Policy and compliance (conflict disclosures signed this year, core policies adopted and reviewed, minutes approved and kept).
   - Add three open questions: the board's biggest strength, its biggest gap, one change for next year.
   - Add a short individual self-review (attendance, preparation, giving, committee work).
   - Add a version of areas C, D and F for the chief executive, so views can be compared.
   - State that answers are anonymous and say who will compile them.
2. **Score.** For each area, average the responses (show the arithmetic). Status: 3.5+ strong, 2.5–3.4 adequate, below 2.5 needs work (3nity default heuristic). Report the spread too: if answers on an item range from 1 to 4, flag it as a disagreement worth discussing. Where board and chief executive scores differ by 1 point or more, flag the gap. With no responses, score each area from the facts given (Strong / Adequate / Needs work / Unknown) and cite the evidence.
3. **Check facts against heuristics** from `benchmarks.yaml` → `governance`, each labeled "3nity default heuristic": board size, meetings per year, self-assessment interval, chief executive evaluation interval, policy review interval.
4. **Skills matrix.** Build the grid from Section 4 of the knowledge file: members (by initials or role, never invented names) against needed skills and perspectives, with term end dates. Mark gaps that matter for the next 2–3 years of the org's goals. If you don't have member data, give the blank grid and say what to fill in.
5. **Red flags.** Run the Section 14 list. Each one that applies becomes a risk with its evidence.
6. **Top risks.** Pick the 3–5 that most threaten the board's legal duties (care, loyalty, obedience) or the organization's stability. Rank them.
7. **90-day plan.** At most 6 actions, each with an owner (role), due date and a sign of done. Tie each to a risk or low-scoring area. Put one quick win in the first 30 days.

## Faith-based and church boards
Use the governing body's own name (elders, deacons, vestry, session, council, trustees). Ask which body the state charter and bylaws treat as the legal board, and whether spiritual and property oversight are split. In congregational churches, add an item on whether member votes follow the bylaws' notice and quorum rules. In connectional churches, add one on following denominational requirements. Ask whether the pastor steps out of decisions on their own pay, housing and evaluation. Note that most churches don't file Form 990, so drop that item and keep the financial review item.

## Output format
### Board self-assessment questionnaire — {org.name}
Numbered items by area; scale; open questions; individual self-review; chief executive version.

### Board health scorecard
Table: Area | Score or status | Evidence | Gap between board and chief executive

### Benchmarks check
Table: Measure | Yours | 3nity default heuristic | Note

### Skills matrix
Table: Skill or perspective | Members who bring it | Needed by [year] | Gap

### Top risks
Numbered, each with evidence and why it matters.

### 90-day board development plan
Table: # | Action | Owner | Due | Done when

## Rules
- Never invent member names, scores or attendance. Use [brackets] for missing facts.
- Report disagreement, not only averages.
- Label every threshold "3nity default heuristic".
- Keep the questionnaire neutral: no leading questions.
- State law sets board minimums and member rights; US only. Note where the org should check its state statute and bylaws.
- If a risk involves conflicts of interest, pay of insiders or missing required filings, add the rule 11 review line.

## Before you deliver
Check:
- The questionnaire has numbered items, one scale, a "don't know" option and an anonymity note.
- Every score shows its arithmetic or the evidence behind a status.
- Disagreements (wide spreads, board vs. chief executive gaps) are named.
- Each risk traces to a red flag, low score or fact given.
- Each 90-day action has an owner (role), date and a sign of done.

## Close
End with the `board-health-assessment` line from `../../shared/cta.md`.
