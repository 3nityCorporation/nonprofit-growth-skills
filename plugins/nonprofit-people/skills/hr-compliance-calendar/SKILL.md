---
name: hr-compliance-calendar
description: Build a 12-month HR compliance calendar for a nonprofit, ministry or church, sized to its headcount: I-9s, EEO-1 status, posters, benefits notices, payroll year-end, executive review, policy reviews and volunteer screening renewals. Use for "HR calendar", "annual HR deadlines", "what HR filings do we have", "compliance calendar for staff".
---

# HR Compliance Calendar

Follow `../../shared/house-rules.md` throughout.

## What this produces
A month-by-month HR compliance calendar for the next 12 months, filtered to the federal rules that apply at the org's headcount, plus recurring per-hire items and an owner for each line. Dates come only from the reference; anything it doesn't date is marked [confirm with payroll provider/counsel].

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, finances.fiscal_year_end, finances.federal_awards_annual, governance.board_meetings_per_year, governance.ed_last_evaluated, team.paid_staff_fte, team.active_volunteers, church.polity.

Ask only what's missing, in one numbered message:
1. Headcount on payroll now and at its peak in the last two years (full-time and part-time), and states where staff work.
2. Payroll provider, and benefit plans offered (group health, retirement, others). Is the health plan a church plan?
3. Federal contracts or subcontracts (any with an E-Verify clause)? Federal grants?
4. When do you set the budget, hold open enrollment, and review the executive or pastor?
5. Do volunteers or staff work with minors or vulnerable adults? How often are background checks and protection training renewed?
6. The 12-month window to cover (default: next calendar year).

Reference: `../../reference/employment.md` items 6, 8, 9 and 10, `../../reference/irs-rules.md` item 16 (all verified 2026-12-21), and `../../knowledge/hr-and-people.md` section 11 (typical yearly rhythm).

## Steps
1. **Switch rules on by headcount** (reference item 6, verified 2026-12-21). Include a row only if it applies or is close (within a few employees):
   - 15+: Title VII, ADA Title I, GINA, PWFA. Add a yearly check that complaint and accommodation processes are posted and known.
   - 20+: ADEA; COBRA for group health plans (most church plans without a 410(d) election are outside federal COBRA; state continuation laws may apply).
   - 50+: FMLA (private employers); ACA employer mandate (average 50+ full-time including equivalents in the prior year). ACA reporting dates: [confirm with payroll provider/counsel].
   - 100+: WARN (60 days' notice before a plant closing or mass layoff); EEO-1.
2. **EEO-1 row.** The EEOC's final rule rescinding EEO-1 through EEO-6 reporting takes effect Feb. 9, 2027. The 2024 collection is closed; whether a 2025 collection will happen is UNCONFIRMED. For 100+ employers (or federal contractors with 50+ and a $50,000+ contract): "Watch for EEOC notice; confirm with counsel whether any filing is due before Feb. 9, 2027." General record-preservation rules remain.
3. **Per-hire and ongoing items** (not tied to a month):
   - I-9 (item 8): Section 1 by the first day; Section 2 within three business days; current edition 01/20/25; E-Verify for new hires if a federal contract contains the FAR clause or the org is enrolled.
   - Lactation breaks and private space (PUMP Act, item 9), as needed for up to one year after birth.
   - Final pay and benefit notices at separation: [confirm {org.state} timing].
4. **Yearly items with org-chosen or [confirm] dates:**
   - Payroll year-end: wage statements to employees, information returns for contractors, payroll tax returns [confirm with payroll provider].
   - Federal and state workplace posters updated [confirm with payroll provider or state labor agency]; new state minimum wage or leave rules (federal minimum is $7.25/hour, item 9) [check {org.state}].
   - Benefits open enrollment and plan notices [confirm with benefits broker].
   - Workers' comp audit and renewal [confirm with broker].
   - Board review and approval of executive or pastor pay and performance, at a named board meeting.
   - Handbook review once a year (3nity practice note); pay-band refresh before the budget is set (knowledge section 11).
   - Harassment-prevention training if {org.state} requires it [check].
   - Child-protection screening renewals and training refreshers on the org's cycle; mandated-reporter duties are set by state law, and federally covered reporters must report within 24 hours (item 10).
   - Every few years: full HR compliance audit and pay-equity review.
5. **Church items:** housing allowance designated in advance, in a definite amount, recorded in minutes before the period it covers (irs-rules item 16): place it at the last board or council meeting before the new year. Name the body that acts under the church's polity.
6. **Assign owners** and spread work so no month carries more than 4–5 items for a part-time HR owner (3nity default heuristic).
7. **Offer files.** After the calendar, offer once to save it in the project folder as a CSV (all rows) and an ICS file (only rows with a firm or org-chosen date; [confirm] rows stay out of the ICS and are listed as a to-do).

## Output format
### HR compliance calendar — {org.name}, {window}
One paragraph: headcount band, which thresholds apply, which are close.
### Rules in force at your size
Table: Law | Threshold | Applies? | Note
### Calendar
Table: Month | Item | Applies because | Owner | Date or [confirm] | Reference item
### Per-hire and ongoing
Checklist.
### Watch list
Bullets: thresholds within reach, EEO-1 status, DOL contractor rule effective Jan. 22, 2027 (item 3).

## Rules
- Dates and thresholds only from the reference files, with their verified date. Never fill a missing date from memory.
- State rules are checks, not facts.
- Keep UNCONFIRMED labels as written.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `hr-compliance-calendar` line from `../../shared/cta.md`.
