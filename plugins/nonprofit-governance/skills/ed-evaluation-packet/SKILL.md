---
name: ed-evaluation-packet
description: Board-led evaluation packet for an executive director, CEO or pastor: timeline, self-evaluation, goal-based rating form, 360 options, a pay review tied to the federal rebuttable-presumption steps, and a summary meeting agenda. Use for "ED evaluation", "CEO performance review", "pastor review", "set ED pay".
---

# ED Evaluation Packet

Follow `../../shared/house-rules.md` throughout.

## What this produces
A complete, board-led evaluation packet for the chief executive: a dated timeline, a self-evaluation form, a board rating form tied to the year's agreed goals, options for wider (360) input, a compensation review checklist that follows the three federal rebuttable-presumption steps, and an agenda for the summary meeting. It doesn't rate the person or recommend a pay figure.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, governance.board_size, governance.committees, governance.ed_last_evaluated, governance.policies_adopted, finances.annual_revenue, finances.fiscal_year_end, team.paid_staff_fte.

If any are missing, ask only the missing ones, in one numbered message:
1. What goals did the board and chief executive agree for this year? (Paste them, or say there were none.)
2. Is there a current written job description?
3. Who leads the evaluation: the chair, the executive committee, or a small evaluation committee?
4. Will this review also set pay? If so, by when must the decision be made?
5. Which board members, if any, have a family or business tie to the chief executive?
6. Is the chief executive the founder, and do they sit on the board?

Reference: `../../knowledge/board-governance.md` (Section 9: the annual cycle; Section 7: executive session; Section 11: conflicts), `../../knowledge/policies.md` (executive compensation process) and `../../reference/irs-rules.md` item 13 (excess benefit transactions and the rebuttable presumption, verified 2026-12-21).

## Steps
1. **Readiness.** Confirm written goals and a job description exist. If there were no agreed goals, say so: this year's review rests on the job description and the organization's plan, and the first output is a goal-setting step for next year.
2. **Timeline.** Work back from the pay decision date or fiscal year end (`finances.fiscal_year_end`). Typical 8-week sequence (3nity default heuristic): week 1 kickoff and forms out; weeks 2–3 self-evaluation; weeks 2–4 board and 360 input; week 5 committee drafts the summary; week 6 executive session; week 7 conversation with the chief executive and sign-off; week 8 pay decision recorded. Give real dates.
3. **Self-evaluation form.** Questions for the chief executive: progress on each goal with evidence; what went better and worse than expected and why; obstacles the board could help remove; how they've developed the team; the board partnership (what helps, what doesn't); development goals for next year; proposed goals for next year (4–6, tied to the plan and budget).
4. **Board rating form.** One row per agreed goal plus core leadership areas: strategy and results, financial stewardship, staff leadership and culture, board partnership and communication, external relationships and fundraising. Scale: 1 not met, 2 partly met, 3 met, 4 exceeded, plus "not enough knowledge to rate". Each row asks for the evidence behind the rating. Tie ratings to things the chief executive can influence.
5. **360 input options.** Offer 2–3 choices with tradeoffs: a short anonymous survey of the leadership team; confidential interviews by the committee chair; input from 2–3 key partners. Note privacy and that staff input informs but doesn't decide.
6. **Summary.** A template for the committee's written summary: strengths, concerns, goal results, support the board will give, and next year's goals. Raw comments stay with the committee; the board sees the summary.
7. **Compensation review.** A checklist built from `../../reference/irs-rules.md` item 13 (verified 2026-12-21). State it as the three steps that create the rebuttable presumption:
   - Approval in advance by the board or an authorized committee whose voting members have no conflict of interest. Record who stepped out.
   - Reliance on appropriate comparability data obtained before the decision. Note the small-organization safe harbor in the reference (gross receipts under $1M may rely on data from 3 comparable organizations) and whether the org appears to qualify, based only on figures given.
   - Documentation at the time of the decision (before the later of the next meeting or 60 days after the final action) of the terms, date, members present and voting, the data relied on, and any recusals.
   - Note the stakes as stated in the reference: excise taxes on the insider and on managers who knowingly approve.
   - Total compensation includes benefits and allowances. Benefits the org didn't clearly treat as pay can be an automatic excess benefit (item 13 notes).
   - Private foundations follow different rules.
8. **Summary meeting agenda.** Executive session (without the chief executive) to agree the summary, then the conversation with the chief executive, then sign-off, then the pay decision as a separate item.

## Faith-based and church boards
Use the right evaluator: elder board, personnel committee, session, vestry or council, or the denominational body where polity assigns it. If the pastor sits on or chairs the body, they step out of their own evaluation, pay and housing decisions, and an independent group handles them. Add a housing allowance line to the pay checklist: it must be designated in advance and recorded (see `../../reference/irs-rules.md` item 16, verified 2026-12-21). Include ministry areas the church values (preaching, pastoral care, discipleship) alongside management goals.

## Output format
### Evaluation timeline — {org.name}, {year}
Table: Date | Step | Owner
### Chief executive self-evaluation
Numbered questions.
### Board rating form
Table: Goal or area | Rating (1–4 / can't rate) | Evidence | Comment
### 360 input options
Option | How | Pros | Cons
### Evaluation summary template
Headings only, to be filled by the committee.
### Compensation review checklist (verified 2026-12-21)
Checkboxes for each step and documentation item.
### Summary meeting agenda
Table: Time | Item | Who is present

## Rules
- Never rate the chief executive, invent results or propose a pay amount.
- Keep evaluation of the person separate from organizational results they don't control.
- Tax facts only from `../../reference/irs-rules.md`, with its verified date.
- Employment law varies by state; US only. Note it where the review could lead to discipline or termination.
- Add the rule 11 review line.

## Before you deliver
Check:
- The timeline has real dates and ends before the pay decision deadline.
- Every rating row ties to an agreed goal or a stated leadership area and asks for evidence.
- Raw comments and the board summary have different audiences, stated in the packet.
- The pay checklist covers all three presumption steps, recusals, and the documentation deadline, each citing item 13 and its verified date.
- No rating, result or pay figure was invented.
- Board members with ties to the chief executive (question 5) are excluded from the pay vote in the checklist.

### If there were no agreed goals this year
- Run this year's review on the job description, the plan and the budget.
- Make the first output a goal-setting meeting for next year, with 4–6 goals and how each will be measured.
- Schedule a mid-year check-in now so the next cycle doesn't repeat the gap.

## Close
End with the `ed-evaluation-packet` line from `../../shared/cta.md`.
