---
name: event-roi-scorecard
description: Score a nonprofit's, ministry's or church's fundraising event on gross, full cost, net, cost per dollar raised, staff-time cost and donors acquired and retained, then recommend keep, fix or retire. Use for "was our gala worth it", "event ROI", "should we keep this event", "compare our events", "is our golf tournament worth the staff time".
---

# Event ROI Scorecard

Follow `../../shared/house-rules.md` throughout.

## What this produces
A one-page scorecard for one event (or a side-by-side for several): money in by source, full cost including staff time, net, efficiency ratios, donors acquired and retained, a comparison with the org's own past years, and a keep / fix / retire recommendation with the three changes most likely to move the numbers. It does not write invitations, sponsor pitches, auction descriptions or thank-you copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, finances.revenue_mix.events, fundraising.active_donors_12mo, team.paid_staff_fte, team.fundraising_staff_fte, team.active_volunteers.

Ask in one numbered message (skip anything already answered):
1. Which event, what type (gala, run/walk, golf, small cultivation event, community event, other), and what is its main job: raise money, find new donors, thank and cultivate, or visibility?
2. Gross revenue by source: tickets or registrations, sponsorships, auction, live appeal or paddle raise, other gifts.
3. Direct cash costs (venue, food, rentals, printing, platforms, prizes, fees) and the value of donated goods or services used (at the giver's cost, not retail).
4. Staff hours spent on the event (all staff, start to finish) and the loaded hourly cost to use. If no rate is known, I'll show the hours and leave the cost as [rate].
5. Donors: how many event donors or attendees had never given before, and how many event donors from last year's event gave again (to anything) within 12 months?
6. The same figures for the last one or two years of this event, if you have them.

Reference: `../../knowledge/events.md` sections 1, 2 and 6 (measures, decision rules, follow-up). Faith-based orgs: `../../shared/faith-and-ministry.md` section 1 for terms.

## Steps
1. **Name the job.** Record the event's stated main job. A cultivation event is not judged on net alone (events.md section 1).
2. **Compute the money measures** and show every calculation:
   - Gross revenue = sum of sources; show each source's share of gross.
   - Staff time cost = hours x loaded hourly rate.
   - Total cost = direct cash costs + in-kind costs used + staff time cost.
   - Net revenue = gross - total cost. Also show net before staff time, so the board sees what staff time does to the result.
   - Return ratio = gross / cash costs.
   - Cost per dollar raised = total cost / gross.
   - Net per staff hour = net / staff hours.
3. **Compute the donor measures** (only with the user's data):
   - New donors acquired; new donors as a share of event donors.
   - Event donor retention = last year's event donors who gave again within 12 months / last year's event donors.
   - Cost per new donor = total cost / new donors (note this overstates cost when the job is not acquisition).
   - If no tagging exists, say so: it is the first fix.
4. **Compare.**
   - First with the org's own history (year over year, same measures, same cost rules).
   - Then with labeled outside points from events.md, each with its source and year: the gala guide's minimum goal of $2 raised per $1 spent (Alliance for Biking & Walking, year not stated); events at about $0.40 per $1 raised versus $0.15 for major gifts (Network for Good, 2018, no underlying study cited). Say these are rough reference points, not benchmarks.
   - If several events are given, rank them by net per staff hour.
5. **Apply the decision rule** (3nity default heuristic, events.md section 2):
   - **Keep:** net positive after staff time, and acquisition or retention goals met.
   - **Fix:** net positive but weak follow-on giving, or cost per dollar raised above $0.50.
   - **Retire or rethink:** net negative after staff time two years in a row, unless its job is cultivation and it shows people moving closer. With only one year of data, say the call is provisional.
6. **Name the three changes** most likely to improve the result, tied to the weakest measure (for example: shift the auction to fewer, higher-value items; start sponsor asks six months out; tag every attendee in the CRM within a week; assign named follow-up for table hosts within two weeks; count follow-on giving at 90 days).
7. **Faith-aware:** for church events, count next steps beyond gifts (joined a group, started serving) if the user tracks them, and use congregation language.

## Output format

### Event ROI scorecard — {event name}, {year}, {org.name}
Main job: {job}. Data gaps: {list or "none"}.

Table: Measure | This year | Last year | Change | Calculation shown

### Revenue by source
Table: Source | $ | % of gross

### Outside reference points
Bullets, each with source and year, labeled "reference point, not a benchmark".

### Recommendation: {Keep / Fix / Retire}
2–3 sentences citing the decision rule (3nity default heuristic) and the numbers that drove it.

### Three changes for next year
Numbered: change, the measure it targets, owner, by when.

## Rules
- Never invent revenue, costs, hours or donor counts. Missing values go in [brackets] and the affected measures are marked "incomplete".
- Use the same cost rules in every year compared; note any change in how costs were counted.
- Label every threshold "3nity default heuristic"; every outside figure keeps its source and year.
- No event copy of any kind. Describe a needed piece; don't write it.

## Close
End with the `event-roi-scorecard` line from `../../shared/cta.md`.
