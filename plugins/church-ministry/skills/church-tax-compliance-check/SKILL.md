---
name: church-tax-compliance-check
description: Check a US church against federal church tax rules: exemption and determination letter, 990-T, minister dual status, SECA, Form 4361, withholding, housing allowance, FUTA, giving statements, political activity, benevolence. Pass/check table and calendar. Use for "church tax compliance", "pastor housing allowance".
---

# Church Tax Compliance Check

Follow `../../shared/house-rules.md` throughout. Read `../../shared/faith-and-ministry.md` section 6 first.

## What this produces
A federal tax checklist for the church with Pass / Check / Not applicable for each item, the facts behind each status, the questions to take to the church's CPA or attorney, and a compliance calendar. Every rule and figure comes from the dated reference files; nothing is fetched at run time. It flags; it doesn't give tax advice, set pay or housing amounts, or write minutes or statements (rule 10). State tax (sales, property, unemployment, solicitation) is listed as "confirm locally".

## Inputs
Reads from `org-context.yaml`: org.name, org.state, org.legal_structure, church.tradition, church.denomination, church.polity, finances.annual_revenue, finances.revenue_mix, finances.fiscal_year_end, team.paid_staff_fte, governance.policies_adopted.

Ask in one numbered message (skip anything already answered):
1. Does the church have its own IRS determination letter, or is it covered by a denomination's group ruling, or neither?
2. Any income besides giving: building rentals, parking, a cafe or bookstore, advertising, a school or preschool, events? Roughly how much each year?
3. Who is paid as a minister (ordained, commissioned or licensed), and who is paid as other staff? Who runs payroll?
4. Does each minister have a housing allowance? Who designates it, when, and is it in the minutes before the year it covers? Does the church provide a parsonage?
5. Is income tax withheld from any minister's pay by agreement? Has any minister filed Form 4361?
6. Paste a sample giving statement (remove names), or describe its wording.
7. Does the church have a benevolence fund, and can givers designate gifts for a named person?
8. In election seasons, what do leaders do or say about candidates in services, publications or online?

Reference (only source for rules and figures; verified 2026-12-21): `../../reference/irs-rules.md` items 1 (who files a 990), 6 (990-T), 9 (acknowledgments), 12 (political campaign ban), 15 (Form 1023 and fee), 16 (housing allowance, dual status); `../../reference/revenue-church-museum.md` items 1–3 (unrelated business income and rent), 11 (automatic exemption, IRC 7611), 12 (Form 4361, withholding, housing cap, FUTA), 13 (statements, intangible religious benefits), 14 (benevolence); `../../reference/employment.md` item 6 (ministerial exception, Title VII Sec. 702). Background in `../../knowledge/church-operations.md` section 10.

## Steps
1. **Exempt status** (rev item 11; irs item 15). Churches meeting 501(c)(3) requirements are exempt automatically and need not apply; many apply anyway or sit under a group ruling. Lay out the choice:
   - For a determination letter: donor and funder assurance; some funders and platforms ask for one (faith-and-ministry section 6).
   - Against or costs: filing Form 1023 online with a $600 user fee (1023-EZ isn't available to churches; fee page last reviewed 10/9/2026), and the work of the application.
   - Confirm the group ruling, if any, lists this church. Note the IRC 7611 church audit protections (high-level official, written notices, time limits) exist either way.
2. **Annual returns** (irs item 1, item 6): churches don't file Form 990 or 990-EZ; that's normal. A 990-T is required if gross unrelated business income is $1,000 or more; due the 15th day of the 5th month after year-end; e-filed; estimated tax if expected tax is $500 or more. Screen each income line with rev items 1–3: regularly carried on, not substantially related; exceptions for volunteer-run activities and donated-goods sales; real-property rent generally excluded, but not when significant services are provided (parking lots, for example) or the property is debt-financed. Mark Check for anything unclear.
3. **Minister payroll** (irs item 16; rev item 12):
   - Dual status: usually an employee for income tax; ministerial earnings are self-employment income under SECA, not FICA wages.
   - No required income tax withholding on ministerial pay; voluntary withholding by Form W-4 agreement. Ministers often need estimated payments (generally if the expected balance due is $1,000 or more). The reference marks the voluntary-agreement details UNCONFIRMED.
   - Form 4361 SE-tax exemption: only for religious or conscientious opposition to public insurance, after informing the ordaining body; due by the return due date (with extensions) for the second year with $400+ net SE earnings, some ministerial; irrevocable once approved.
   - Housing allowance: designated in advance, a definite amount, recorded in minutes before the period it covers; excludable only to the extent used for housing and capped at fair rental value (furnished, plus utilities); homeowners exclude the least of actual costs, designated amount, or fair rental value plus utilities; income tax only, not SE tax.
   - Other employees: income tax and FICA on Form 941 (or 944). Church employees of a Form 8274 electing church owe SECA at $108.28 or more in wages.
4. **FUTA** (rev item 12): 501(c)(3) service isn't FUTA employment. State unemployment may exclude churches and ministers; confirm in `org.state`.
5. **Giving statements** (irs item 9; rev item 13): $250 single-gift rule, not aggregated; the statement must say no goods or services, only intangible religious benefits, or describe and value what was given. Check the intangible-religious-benefits wording. Quid pro quo disclosure over $75 applies to events and premiums.
6. **Political activity** (irs item 12): the ban on campaign intervention is unchanged in statute. Report exactly: in 2025 the IRS proposed a settlement in *National Religious Broadcasters v. Bessent* treating a house of worship's internal communications on matters of faith as not prohibited; the court dismissed the case on March 31, 2026 without approving it, so no consent judgment was entered; Treasury and the IRS announced on April 3, 2026 that they would develop guidance; none has been issued; a reported Fifth Circuit appeal is UNCONFIRMED. Do not tell the church the ban has been lifted. Voter education and registration must be nonpartisan; leaders may endorse personally, not at official functions or in church publications.
7. **Benevolence** (rev item 14): charitable class, objective need, no earmarking for named individuals, church keeps control, records kept. Route controls to `church-finance-controls-review`.
8. **Employment note** (employment item 6): Title VII Sec. 702 lets religious employers prefer co-religionists, not discriminate on other bases; the ministerial exception turns on what the employee does. Flag only; counsel decides.
9. **Other flags:** a church school may have its own filings (faith-and-ministry section 6 names Form 5578); state sales and property tax, rental effects on property tax exemption, and charitable registration are "confirm locally".

## Output format
### Church tax compliance check — {org.name}
One paragraph: exemption basis, income types, payroll picture.
### Checklist
Item | Rule (reference item, verified 2026-12-21) | Status (Pass / Check / N/A) | What we saw | Next step
### Questions for your CPA or attorney
Numbered.
### Compliance calendar
Month | Item | Owner. Include: housing allowance designation before the year starts; giving statements early enough for givers to file; 990-T by the 15th day of the 5th month if needed; estimated tax installments; Form 4361 window for new ministers; election-season review.

## Rules
- Use only figures in the references with their dates; keep every UNCONFIRMED and DRAFT label.
- Never suggest pay or housing amounts, or that a person qualifies as a minister.
- Never say the political ban changed.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `church-tax-compliance-check` line from `../../shared/cta.md`.
