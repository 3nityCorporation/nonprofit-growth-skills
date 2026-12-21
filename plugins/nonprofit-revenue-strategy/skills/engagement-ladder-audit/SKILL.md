---
name: engagement-ladder-audit
description: Map a nonprofit's, ministry's or church's supporter stages and counts, compute conversion between rungs, find missing rungs and weak moves, and redesign the ladder with entry and next-step offers and owners. Use for "ladder of engagement", "supporter journey audit", "how do people move from follower to donor", "why don't volunteers become donors".
---

# Engagement Ladder Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
An audit of how supporters move closer to the organization today: a rung-by-rung map with counts, the conversion rate between each pair of rungs, the missing rungs and weak moves, and a redesigned ladder with an entry offer, a next-step offer and an owner for every rung. Offers are described (what the step is and who it's for), not written. Messages, posts and pages that carry them are production work (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, programs, audiences, fundraising.active_donors_12mo, fundraising.recurring_donors, fundraising.email_list_size, team.active_volunteers, team.fundraising_staff_fte, team.marketing_staff_fte, church.average_weekly_attendance, church.giving_units, church.small_groups, goals.

Ask in one numbered message (skip anything already answered):
1. What stages or groups do you track today, in your own words (followers, subscribers, event guests, first-time donors, volunteers, monthly donors, board, members)? Rough count for each, and for what period?
2. Of last year's people at each stage, roughly how many took the next step this year? If you don't know, say so; we'll mark it [unknown] and set up the count.
3. What do you invite people to do at each stage now (sign up, attend, give, serve, join a committee)? Who owns that invitation?
4. Where do people come in: website, events, programs, social, referrals, partner churches or schools?
5. Can your CRM or spreadsheet record a stage for each person?

Reference: `../../knowledge/donor-development.md` Sections 1 (the generic five-rung ladder and its rules), 2 (lifecycle), 3 (retention metrics) and 9 (data fields). For faith-based orgs, `../../shared/faith-and-ministry.md` Sections 1, 2 and 5.

## Steps
1. **Map current rungs to the generic ladder** (Section 1: Aware, Connected, Participant, Committed, Leader/owner). Keep the org's own names; show which generic rung each maps to. A group can sit on two rungs (for example, volunteers who also give); note overlap if known, otherwise mark [overlap unknown].
2. **Counts and conversion.** For each adjacent pair, conversion = people who moved up in the period / people on the lower rung at the start. Show the arithmetic. If only snapshot counts are given (no movement data), report the ratio of each rung to the one below and label it "ratio, not conversion".
3. **Find missing rungs.** Any rung with no clear, easy next step is a gap (Section 1 rule). Common gaps to check: nothing between "subscriber" and "first gift"; nothing between "first gift" and "major donor" (no monthly or mid-level step); volunteers never invited to give, or donors never invited to serve; no leadership step short of the board.
4. **Rate each move** Strong / Weak / Missing, with the evidence: is there one invitation to one next step, is it timed to a signal (Section 1 "signal" column), does someone own it, is it tracked? Name the 2–3 weakest moves by number of people stuck below them.
5. **Redesign the ladder.** For each rung: who is here, entry offer, next-step offer, the signal that triggers the invitation, owner (role, not name, unless the user gives one), and the count to track. Describe each offer in one line. Not everyone should climb to the top; say so where it matters (Section 1).
6. **Tracking setup.** One CRM field for rung, the date someone entered it, and a quarterly count of moves up (Section 9). If the CRM can't hold it, a shared spreadsheet column is enough to start.
7. **What you'd need produced.** List the pieces the new moves require (for example, a welcome series for new subscribers, a volunteer-to-donor invitation, a monthly-giving invitation for repeat donors), each with purpose, audience and channel in one line. Don't write them.
8. **Faith-based and church variant.** Rungs often run guest, regular attender, member, serving member, lay leader, with giving alongside, not as a separate track (Section 1 faith note). Use the congregation's own terms and adapt to `church.tradition`; ask it if missing. Don't assume evangelical practice or a membership class.

## Output format

### Engagement ladder audit — {org.name}
Table: Generic rung | Your stage name | Count (period) | Next step offered today | Owner | Move rating

### Conversion between rungs
Table: From → To | Moved | Base | Rate (show arithmetic) | Note (conversion or ratio)

### Gaps and weak moves
Numbered, biggest bottleneck first, each with the people affected.

### Redesigned ladder
Table: Rung | Who | Entry offer | Next-step offer | Trigger signal | Owner | Metric

### Tracking setup
Bullets.

### What you'd need produced
Table: Piece | Purpose | Audience (rung) | Channel

### First 90 days
3–5 actions, each with owner and date.

## Rules
- Use only counts the user gives. Missing counts go in [brackets]; never estimate a rung size without labeling it "estimate".
- One invitation to one next step per move.
- Any target conversion rate you suggest is a "3nity default heuristic"; the knowledge file gives none, so prefer improving on the org's own last period.
- No message, post or page copy. Describe the offer, not the words.

## Close
End with the `engagement-ladder-audit` line from `../../shared/cta.md`.
