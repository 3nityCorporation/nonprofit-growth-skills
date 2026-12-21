---
name: stewardship-health-assessment
description: Assess a church's stewardship health: giving units vs attendance, recurring and online share, giving trend, pledge practice, teaching rhythm and transparency. Tradition-aware scorecard and fixes; no appeal copy. Use for "stewardship health", "is our giving healthy", "church giving trends".
---

# Stewardship Health Assessment

Follow `../../shared/house-rules.md` throughout. Read `../../shared/faith-and-ministry.md` sections 1, 2, 5 and 6 first.

## What this produces
A stewardship scorecard for the church: the core giving ratios with arithmetic, the giving trend, an assessment of pledge practice, teaching rhythm and transparency, the three or four fixes that matter most, and a 12-month stewardship calendar outline. It assesses how generosity is taught and reported; it doesn't write sermons, appeal letters, commitment cards, testimonies or stewardship-season copy (rule 10). Where something needs to be produced, it names the piece, its purpose and audience.

## Inputs
Reads from `org-context.yaml`: org.name, church.tradition, church.denomination, church.polity, church.average_weekly_attendance, church.giving_units, fundraising.active_donors_12mo, fundraising.recurring_donors, fundraising.average_gift, finances.annual_revenue, finances.revenue_mix, finances.cash_on_hand, finances.monthly_operating_expenses, digital.donation_platform, voice.words_to_avoid.

Ask in one numbered message (skip anything already answered):
1. Tradition: does your tradition teach the tithe, proportional giving, first fruits, or another framing? Which words does your church use, and which does it avoid?
2. Giving units (households that gave in the last 12 months) and average weekly attendance, all ages.
3. Congregational giving for each of the last three years, and this year's budget.
4. How many households give on a recurring schedule, and roughly what share of dollars comes online?
5. Do you hold a pledge, estimate-of-giving or commitment season? When, and roughly how many households take part?
6. How and how often is generosity taught or spoken about in worship, classes or communications (not the content, just the rhythm)?
7. What does the congregation see about finances: budget, quarterly updates, annual report, narrative or ministry budget? Can anyone see the full budget on request?
8. Do a few households provide a large share of giving? (A percentage is enough; no names.)

Reference: `../../shared/faith-and-ministry.md` section 2 (how congregational giving works, pledges, transparency) and section 5 (tone), `../../knowledge/church-health-and-growth.md` section 1 (stewardship dimension and the point that giving problems often reflect weak belonging) and section 9 (tradition notes), `../../knowledge/church-operations.md` section 4 (reporting to the congregation), and `../../shared/benchmarks.yaml` → `donor_health.recurring_donor_share_target` and `finance.operating_reserve_months`.

## Steps
1. **Set language by tradition.** Use "tithe" only if the church's tradition teaches it; not every tradition does (faith-and-ministry section 1). Otherwise use the church's own words, such as offertory, pledge, estimate of giving, or tithes and offerings, and ask if unsure. Catholic parishes also run diocesan appeals and second collections alongside the offertory (section 2); don't count those as parish operating giving unless the parish does.
2. **Compute the ratios, showing the arithmetic:**
   - Giving units ÷ average weekly attendance. Attendance counts all ages and giving units are households, so the ratio is naturally below 1; report it as a baseline to track yearly, not against a benchmark (none is sourced).
   - Giving per unit = congregational giving ÷ giving units.
   - Recurring share = recurring households ÷ giving units, compared with `recurring_donor_share_target` (3nity default heuristic).
   - Online share of dollars, as reported.
   - Reserve months = cash ÷ monthly expenses, banded (3nity default heuristic).
3. **Trend.** Year-over-year change in total giving and in giving units for each year given: (this year − last year) ÷ last year. Separate "fewer givers" from "smaller gifts"; they need different fixes. If a deficit is covered by reserves or one family, flag it (knowledge section 1).
4. **Concentration.** If a few households give a large share, say so plainly; the exposure is one congregation's capacity and a few families' circumstances. Don't ask for or record names.
5. **Pledge or estimate practice** (faith-and-ministry section 2): Is there a yearly season timed to budget planning? Is every commitment thanked? Do those who commit get periodic balance updates? Are regular givers, non-pledging givers and newcomers spoken to differently? Not every tradition pledges; if the church doesn't, assess whether it has another way to plan the budget.
6. **Teaching rhythm (assess only).** Score how often generosity is addressed across the year and whether it's tied to mission, not institutional survival. Check tone against section 5: no guilt, no prosperity promises, no comparing givers, newcomers told any amount helps.
7. **Transparency.** Check that the congregation gets a plain-language picture of what came in, what went out, how it served the mission and reserve levels, at least yearly, with the full budget available on request (knowledge section 4; faith-and-ministry section 2). Designated gifts must be reported against their purpose.
8. **Belonging link.** If giving units are falling while attendance holds, or new attenders rarely become givers, note that weak belonging is a common root cause and suggest `guest-follow-up-process-audit` or `church-health-assessment`.
9. **Score six areas 1–4** (3nity default heuristic): breadth of giving, consistency (recurring and online), trend, planning practice, teaching rhythm, transparency. Then choose three or four fixes, each with owner, first step and month.

## Output format
### Stewardship health — {org.name}
One paragraph: tradition and its giving language, the headline ratios and trend.
### Giving numbers
Table: Measure | Value | Arithmetic | Comparison (labeled, or "track yearly")
### Scorecard
Area | Score | Evidence | Gap
### Fixes
Numbered: Fix | Why | Owner | First step | When
### 12-month stewardship rhythm
Month or season | What happens (teaching moment, report, thank-you, planning season) | Owner. Name the pieces needed and their purpose; write none of them.

## Rules
- Never shame, compare or rank givers; no prosperity framing.
- No added scripture. No appeal, sermon or commitment-card copy.
- Never invent giving figures; missing values stay in [brackets].
- Giving statement compliance goes to `church-finance-controls-review`.

## Close
End with the `stewardship-health-assessment` line from `../../shared/cta.md`.
