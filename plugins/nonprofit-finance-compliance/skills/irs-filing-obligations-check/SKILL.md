---
name: irs-filing-obligations-check
description: Work out which annual federal filings a nonprofit, ministry or church owes (990-N, 990-EZ, 990, 990-PF or none; 990-T; Schedules A/B), due dates for its fiscal year, penalty and auto-revocation exposure, and a dated compliance calendar. Use for "which 990 do we file", "when is our 990 due", "did we lose our exemption", "IRS filing calendar".
---

# IRS Filing Obligations Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A federal filing profile for the organization: which annual return applies and why, which schedules and related forms are triggered, the exact due dates (original and extended) for its fiscal year, its penalty and auto-revocation exposure, and a dated annual federal compliance calendar with owners. It doesn't prepare or file any return.

## Inputs
Reads from `org-context.yaml`: org.name, org.ein, org.category, org.faith_based, org.legal_structure, org.irs_ruling_year, org.state, finances.fiscal_year_end, finances.annual_revenue, finances.total_assets, finances.revenue_mix, team.paid_staff_fte.

If any of these are missing, ask only the missing ones, in one numbered message:
1. Legal structure: public charity, private foundation, church (or integrated auxiliary of a church), or other (501(c)(4), (c)(6), fiscally sponsored)?
2. Fiscal year end (month)?
3. Gross receipts for each of the last 3 years, and total assets at the end of the last year? (If the org is under 3 years old, say how old it is.)
4. Year the IRS recognized the exemption (ruling year), if any?
5. Which return did you file last year, and have you missed any years? Which ones?
6. Any income from a regular business activity unrelated to the mission (for example rentals, ads, sales, fees from non-members)? Roughly how much gross?
7. Do you have paid employees, and do you pay any independent contractors?
8. Did any single donor give $5,000 or more in the last year?

Reference: `../../reference/irs-rules.md` (items 1–8, 15, 16; verified 2026-12-21) is the only source for figures and rules in this skill. If the org is a church or faith-based, also read `../../shared/faith-and-ministry.md` section 6.

## Steps
1. **Classify the return** using `irs-rules.md` item 1:
   - Churches, integrated auxiliaries and the other religious bodies listed there: no 990 or 990-EZ required. Say so plainly and treat it as normal, not a gap. Note that a 509(a)(3) supporting organization affiliated with a church does not get the church exception automatically.
   - Private foundations: 990-PF, whatever the size.
   - Everyone else: apply the 990-N "normally" test by the org's age (year 1, years 1–3, year 3+), then the 990-EZ test (both gross receipts and total assets under the limits), else the full 990. Show the figures you compared, with the reference's verified date.
   - Group-return subordinates: no separate 990-N. Ask if a central organization covers them.
   - If facts are missing, give the answer as conditional ("if gross receipts were under..., then...") and bracket the missing fact.
2. **Schedules and related forms:**
   - Schedule A (public charity status). Using org.irs_ruling_year, say whether the org is still in its first 5 years or must pass the public support test now (item 8). If it's in year 4 or 5, flag that year 6 is coming and recommend computing support privately now.
   - Schedule B (item 7): triggered by contributors at $5,000 or more; note the special rule for 33⅓% public charities and the public-disclosure difference for 990-PF filers.
   - Form 990-T (item 6): if gross unrelated business income is $1,000 or more. Note the separate-computation rule for multiple businesses, estimated tax at $500 expected tax, and that churches can owe it too.
   - Payroll and information returns, general level only: if the org has employees it owes payroll tax returns and W-2s; if it pays contractors it may owe 1099-series returns. The dated reference doesn't cover these deadlines or thresholds, so put "[confirm deadline with your payroll provider or CPA]" in the calendar instead of a date. Churches still have payroll duties. For ministers' pay, refer only to `irs-rules.md` item 16 (housing allowance designated in advance, dual status) and flag it for a tax adviser.
3. **Compute due dates** (item 2): 15th day of the 5th month after the fiscal year end; Form 8868 adds 6 months. Use today's date to pick the next return due. Check the day of the week: if it falls on a weekend or legal holiday, move it to the next business day and say this rule comes from the 990-T instructions. The 8868 extends time to file, not time to pay 990-T tax.
4. **E-file** (item 4): 990, 990-EZ, 990-PF and 990-T must be filed electronically; the 990-N is electronic only. E-filing covers only the current year and 2 prior years. Back returns filed for reinstatement go on paper (item 5 notes).
5. **Penalty exposure** (item 3):
   - Pick the row by the year the return is *required to be filed*, not the year it's actually filed.
   - Show the daily rate and cap that would apply to this org (small or large, by gross receipts), with the Rev. Proc. cited.
   - Mention the manager penalty for ignoring a written IRS demand, and the public-inspection penalty: the org must make its annual returns available on request.
   - A late 990-N carries no penalty but counts toward revocation.
   - Never cite the IRS penalty web page for current amounts; the reference flags it as out of date.
6. **Auto-revocation** (item 5): count consecutive missed years. 2 missed = urgent, file the next one on time. 3 missed = likely revoked as of the third return's original due date. Explain the effects and the four reinstatement routes, and which one the org's facts point to (the streamlined route needs 990-EZ or 990-N eligibility in all 3 years and no prior revocation). Every route needs a new application and user fee (item 15). Tell the user to check the IRS Tax Exempt Organization Search and Revocation List themselves; this skill doesn't look them up. Churches are not subject to auto-revocation.
7. **Church and ministry notes** (if applicable, from `faith-and-ministry.md` section 6): a church with no 990 may still owe the 990-T, Form 5578 if it runs a private school, and payroll filings. Rental or other business income is the usual 990-T trigger. Many churches hold a determination letter anyway because funders ask for one; that's a choice, not a filing duty.
8. **State filings:** note that most states also require annual reports for nonprofit corporations and, where the org solicits, charitable registration renewals; these vary by state. Point to the `charitable-solicitation-registration-check` skill and leave state dates in [brackets].
9. **Build the calendar** for the next 12 months: each filing with original due date, extended due date, and back-planned prep milestones (3nity practice: preparer engaged within 30 days of year end; data package 60 days before due; board or finance committee review 14 days before; extension decision 30 days before). Assign an owner role to each.

## Output format

### Federal filing profile — {org.name}, fiscal year ending {month}
Table: Item | Applies? | Why (facts used) | Reference item

### Annual federal compliance calendar ({dates covered})
Table: Date | Filing or milestone | Form | Owner | Notes

### Penalty and revocation exposure
Bullets: penalty rate and cap for this org (with the Rev. Proc. and verified date); missed-year count; revocation status and reinstatement route if relevant.

### Gaps and next actions
Numbered, top 5, each with owner and date.

## Rules
- Use only figures from `irs-rules.md`, each shown with "verified 2026-12-21". Show anything marked UNCONFIRMED there as unconfirmed.
- Never tell a church it must file a 990. Never tell a non-church faith-based nonprofit it is exempt from filing.
- Don't guess gross receipts or assets. A conditional answer with [brackets] is better than an invented number.
- Don't fetch IRS or state websites. Tell the user what to check and where.
- Don't give advice on ministers' compensation beyond `irs-rules.md` item 16.
- If the org may already be revoked, put "talk to a CPA or attorney before filing anything" at the top of the gaps list.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `irs-filing-obligations-check` line from `../../shared/cta.md`.
