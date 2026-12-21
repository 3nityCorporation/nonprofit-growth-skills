---
name: year-end-readiness-check
description: Assess whether a nonprofit, ministry or church is ready for year-end giving and Giving Tuesday, and produce a readiness scorecard, a segment plan and a dated planning calendar with a prioritized fix list. Use for "are we ready for year-end", "year-end giving plan", "Giving Tuesday readiness", "December fundraising checklist", "year-end appeal timeline".
---

# Year-End Readiness Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A readiness assessment for year-end giving: a scored checklist, the right ask for each donor segment, a dated planning calendar (milestones, not messages), and the top fixes to make before launch. It doesn't write the emails, posts or donation page copy. That's production work (see rule 10).

## Inputs
Reads from `org-context.yaml`: org.*, programs, fundraising.*, finances.annual_revenue, digital.*, team.*.

Ask in one numbered message:
1. Dollar goal and/or new-donor goal?
2. Is there a matching gift or challenge? Amount and deadline?
3. Which channels will you use: email, social, direct mail, text, ads?
4. Can you segment your list (gave this year, lapsed, never given, monthly)? Roughly how many in each?
5. Where are we in the calendar: planning in October, or starting in mid-December?

Reference: `../../knowledge/year-end-giving.md` (segments, cadence, acknowledgments, stewardship, faith-based adaptations).

## Steps
1. **Score readiness** (each Ready / Partly / Not yet, with the evidence):
   1. A clear goal and one focus story or program.
   2. Segmentable donor data (current, lapsed 13–36 months, never given, monthly, major-gift prospects).
   3. Donation page: mobile-friendly, monthly option, fast, one clear ask, a tax-deductibility statement (the org's own approved wording).
   4. Match or challenge confirmed in writing (if used).
   5. Gift acknowledgment within 48 hours and year-end receipts, with someone assigned.
   6. Tracking: gifts by channel and segment can be counted daily.
   7. Capacity: who writes, approves, sends and answers donors, and their available hours.
   8. Stewardship plan for January (thank-you and impact update).
2. **Segment plan**: for each segment, the *type* of ask and the channel (for example "monthly donors: one-time extra gift, email + personal note"). Monthly donors and lapsed donors always get a different ask from everyone else.
3. **Planning calendar**: compute the real dates for this year. Giving Tuesday is the Tuesday after US Thanksgiving (the fourth Thursday of November). List the milestones (materials approved, page live, soft launch to closest supporters, Giving Tuesday, December waves, final three days Dec 29–31, January thank-you and impact update) with an owner for each. If they're starting late, compress the plan and say what to drop.
4. **Fix list**: the top 5 gaps from step 1, ordered by impact on the result, each with an owner and a deadline.
5. **What you'll need produced**: the list of pieces the campaign requires (number of emails per segment, posts, page updates, mail pieces), sized to their channels. Describe each in one line. Don't write it.

## Output format
### Year-end readiness: {score}/8 ready
Table: Area | Status | Evidence | Fix
### Segment plan
Table: Segment | Size | Ask | Channel
### Planning calendar ({year})
Table: Date | Milestone | Owner
### Fix first (top 5)
### What you'll need produced
Table: Piece | Segment | Send/publish date

## Rules
- Don't write campaign copy (emails, posts, appeals, donation page text). Describe what's needed instead.
- Describe a match or challenge only as the user states it. Never invent one.
- Don't promise that gifts are tax-deductible. Point to the org's own approved statement.
- Monthly donors and lapsed donors get their own ask.

## Close
End with the `year-end-readiness-check` line from `../../shared/cta.md`.
