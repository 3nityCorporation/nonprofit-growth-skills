---
name: recurring-giving-audit
description: Audit a nonprofit's, ministry's or church's monthly giving program: recurring share of donors and revenue, churn, failed-payment recovery, upgrades, giving-page defaults and onboarding of new monthly donors; ranked fixes. Use for "monthly giving audit", "recurring donors", "sustainer program", "why do monthly donors cancel", "failed payments".
---

# Recurring Giving Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A recurring-giving scorecard: monthly donors as a share of donors and of revenue, churn split into failed payments and real cancellations, failed-payment recovery practice, upgrade practice, how the giving page and forms present monthly giving, how new monthly donors are welcomed, the ranked fixes and a 90-day plan. It doesn't write donation-page copy, emails or onboarding messages (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, fundraising.active_donors_12mo, fundraising.recurring_donors, fundraising.average_gift, digital.donation_platform, digital.cms, church.giving_units, team.fundraising_staff_fte.

Ask in one numbered message (skip anything already answered). Aggregate numbers only; don't send donor names, card or bank details.
1. Active monthly (or other recurring) donors now, and 12 months ago? New ones added in the last 12 months?
2. Recurring revenue in the last 12 months, and total individual giving revenue?
3. Recurring donors who stopped in the last 12 months, and how many of those were failed or expired payments versus donor cancellations? If you can't split them, say so.
4. What happens when a payment fails: who sees it, how fast, what the donor is told, and does your processor have a card-updater feature turned on?
5. When does a recurring gift count as cancelled versus paused?
6. Do you ask monthly donors to increase their gift? How often, and with what result?
7. On your giving page and forms: is monthly offered, is it the default or a choice, what amounts are suggested? Share the URL if you'd like me to look at the page.
8. What does a new monthly donor receive in the first 90 days? Is there a named program?
9. Average monthly amount, and extra one-time gifts from monthly donors last year, if known.

Reference: `../../knowledge/donor-development.md` Sections 3 (metric table: monthly churn), 5 (what makes a program work, recruitment, failed-payment recovery, core metrics) and 9 (data); `../../knowledge/funding-streams.md` Section 2; `../../shared/benchmarks.yaml` → `donor_health.recurring_donor_share_target`. For churches, `../../shared/faith-and-ministry.md` Section 2 (recurring and online giving).

## Steps
1. **Program size.** Recurring share of active donors = recurring donors / active donors (12 months). Recurring share of revenue = recurring revenue / individual giving revenue. Show the arithmetic. Compare donor share with `recurring_donor_share_target` (20%+ of active donors; 3nity default heuristic). Net growth = now − 12 months ago.
2. **Churn.** Monthly donor churn = donors who stopped / donors at the start (Section 3). Split into failed-payment loss and cancellation; if not split, say that is the first fix because the two need different remedies (Section 3, "Reading the results"). Any published churn comparison needs a source and year; the dated Sargeant range in Section 3 may be cited for direction only, labeled "dated, mostly UK data".
3. **Failed-payment recovery.** Score each Section 5 element In place / Partly / Missing: weekly (or faster) failed-payment report; fast, friendly notice with a simple update path, then a second channel; card updater; a cancelled-versus-paused rule; a monthly count of failed, recovered and lost. Recovery rate = recovered / failed, if counts are given.
4. **Upgrades.** Is there a yearly, small, specific upgrade invitation (Section 5)? Upgrade rate = donors who increased / donors asked. Are monthly donors also invited to occasional extra gifts without being over-asked?
5. **Giving page and forms.** If the user shares the URL, you may read that page on the org's own site (rule 8). Check: monthly offered on every giving page and form; default or easy option; suggested monthly amounts present and sensible against the org's average monthly amount; monthly option repeated on thank-you pages and receipts; mobile-friendly. Describe what to change; don't write the page text. For a full page review, mention the `donation-page-friction-audit` skill.
6. **Recruitment.** Is there a clear invitation to repeat donors (for example, those who gave two or more years in a row) to become monthly (Section 5)? Note the dated age finding as something to test on their own data, not a rule.
7. **Onboarding.** Score the first 90 days: a distinct welcome, a named program if they have one, its own impact updates, and thanks that don't stop after the first month (Section 5).
8. **Data.** Recurring status, start date, amount, last successful charge, failure reason, and installments counted separately from the recurring commitment so totals aren't double-counted (Section 9).
9. **Fixes and 90-day plan.** Rank fixes by monthly donors or dollars at stake. Failed-payment recovery usually comes first if failures are a large share of churn.
10. **What you'd need produced.** List the pieces the fixes require (failed-payment notice sequence, welcome series, upgrade invitation, page update) with purpose and audience. Don't write them.

## Church variant
Use "recurring giving" or "automated giving" and "givers". Recurring gifts keep giving steady through summer travel and when people can't attend (`faith-and-ministry.md` Section 2). Count by giving unit if the church does. Coordinate upgrade invitations with the pledge or commitment season rather than adding a separate ask.

## Output format

### Recurring giving scorecard — {org.name}
Table: Metric | Arithmetic | Value | Comparison (labeled)

### Practice check
Table: Area | Element | Status | Fix

### Fix first
Numbered, top 5: fix, monthly donors or $ at stake, owner, date.

### 90-day plan
Table: Week | Action | Owner | Measure

### What you'd need produced
Table: Piece | Purpose | Audience | Channel

## Rules
- Aggregates only; never ask for or record card, bank or donor contact details.
- The recurring-share target is a 3nity default heuristic; churn comparisons need a source and year.
- No page, email or message copy. Describe the change.

## Close
If the audit touched payment data handling, donor data privacy or receipts for recurring gifts, put the house-rule 11 professional-review line just before the closing line. End with the `recurring-giving-audit` line from `../../shared/cta.md`.
