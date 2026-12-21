---
name: membership-health-diagnostic
description: Diagnose a museum's membership program from its own numbers: renewal, first-year renewal, lapse, acquisition needed to stay level, revenue per member (arithmetic shown), tier and benefit cost review, quid pro quo disclosure check and an action list. Use for "membership health", "our members aren't renewing", "review our membership tiers".
---

# Membership Health Diagnostic

Follow `../../shared/house-rules.md` throughout.

## What this produces
A membership diagnostic built only from the museum's data: core rates with the arithmetic shown, the new members needed each year to hold the base level, a tier structure review, a benefit cost-versus-value table, a disclosure check on benefits, and a ranked action list. It doesn't write renewal letters, appeals, emails or benefit copy (rule 10); it says what each needs to achieve.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, museum.members, museum.annual_visitors, finances.annual_revenue, finances.revenue_mix, fundraising.active_donors_12mo, team.paid_staff_fte, goals.

Ask in one numbered message (skip anything already answered). Give whatever you have; missing figures stay in [brackets]:
1. Active members by level now, with each level's price and main benefits.
2. For the last 12 months: members due to renew, how many renewed, how many were first-year members due, and how many of those renewed.
3. New members joined in the last 12 months, and where they came from (gallery desk, online, events, gift memberships, a particular exhibition).
4. Total membership revenue for the same 12 months.
5. Cost to serve: benefits (guest passes, store discounts, magazine or mailings, events), staff time, postage and platform fees. Rough figures are fine; label them "estimate".
6. How many members visited at least once in the year, if known? How many upgraded a level? How many also gave a gift beyond dues?
7. How many renewal notices are sent, and when, relative to expiry? Are lapsed members coded and contacted?

Reference: `../../knowledge/museum-operations.md` Section 8 (structure and tiers, renewal and lapse, value, member data). Its renewal figures are dated (2007 leaflet citing a 1998 book): use as a rough guide only and say so. This plugin has no IRS reference file; for disclosure rules say "the $75 quid pro quo rule; confirm with your accountant."

## Steps
1. **Core rates.** Show each formula and the numbers:
   - Overall renewal rate = renewed ÷ due to renew.
   - First-year renewal rate = first-year renewed ÷ first-year due. Report separately; first-year members renew at lower rates (knowledge Section 8).
   - Multi-year renewal rate = (renewed − first-year renewed) ÷ (due − first-year due).
   - Lapse rate = 1 − overall renewal rate; lapsed count = due − renewed.
   - Revenue per member = membership revenue ÷ average active members (or year-end members if only that is given; say which).
   - Upgrade rate, visit rate and gift rate, if data given.
   Compare renewal with the knowledge file's dated guide (about 70 to 75% overall, about 65% first-year), labeled as dated and from AASLH citing Kotler and Kotler.
2. **Acquisition needed to stay level.** New members needed = current base × lapse rate (knowledge Section 8: at 80% retention, recruit 20% of the base each year). Compare with actual new members joined; show the gap as a number and as months of recruiting at the current pace.
3. **Source quality.** If new members came mainly from one exhibition, flag the risk that they don't stay (knowledge Section 8, dated Smithsonian research) and recommend tracking that cohort's first-year renewal separately.
4. **Tier review.** Table each level: price, members, share of revenue, benefits. Check: a clear individual and family base; whether special categories and upper levels exist and are used; price gaps between levels; levels with very few members; life memberships (AASLH advises against them; knowledge Section 8). Recommend at most two structural changes and the notice members should get before any change.
5. **Benefit cost versus value.** For each benefit: cost to deliver per member (user figure or "estimate"), which department carries it, and whether members use it. Flag benefits that cost more than they return in renewals or visits. Note the full cost to serve against dues per level; many museums undercount it (knowledge Section 8).
6. **Disclosure tie-in.** Where a membership payment buys goods or services (passes, discounts, events, magazines), point out that disclosure and deductibility depend on the value of benefits: "the $75 quid pro quo rule; confirm with your accountant." Ask who values the benefits at each level and where that's documented. Don't state deductible amounts.
7. **Process check.** Number and timing of renewal notices (several, starting before expiry and continuing shortly after), upgrade ask at renewal, lapsed members coded and benefits stopped, a reason-for-leaving question, at least one win-back effort a year, membership records linked to the donor database (knowledge Section 8). Mark Yes / No / Unknown.
8. **Action list.** Five actions ranked by expected effect on renewal, each with owner, by when and the metric to watch. Describe any communication by purpose and audience only.

## Output format

### Membership health — {org.name}
One paragraph: base size, renewal, the single biggest issue.

### Core rates
Table: Metric | Formula | Calculation | Result | Comparison (labeled)

### Acquisition needed
Short calculation and the gap.

### Tier review
Table: Level | Price | Members | % of revenue | Benefits | Finding

### Benefit cost versus value
Table: Benefit | Cost per member | Owner dept | Used? | Keep / change / drop

### Process check
Table: Practice | Status | Note

### Action list
Numbered, with owner, date and metric.

## Rules
- Never invent member counts, rates or costs. Show every calculation.
- Label the knowledge file's renewal figures as dated, with their source.
- No renewal letters, emails, scripts or benefit copy.
- Tax treatment of benefits goes to the accountant; no deductibility figures.
- For a church-run museum or ministry, use the org's own terms for members and supporters.

## Close
Offer once to save the diagnostic as markdown in the project folder. Put the house-rule 11 professional-review line just before the closing line. End with the `membership-health-diagnostic` line from `../../shared/cta.md`.
