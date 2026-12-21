---
name: ubit-exposure-check
description: Flag each nonprofit, ministry or church revenue activity for UBIT risk (related, unrelated, exceptions, rent and royalty modifications, sponsorship vs advertising, debt-financed) with 990-T implications, for a CPA to decide. Use for "do we owe UBIT", "is our rental income taxable", "do we need a 990-T".
---

# UBIT Exposure Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
An exposure register: every non-gift revenue activity classified into a likely category with the reasoning, a risk flag (low / review / high), the filing implications if any of it is unrelated business income, and a question list for the CPA. It never decides whether tax is owed. That is for the org's CPA or tax attorney.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.legal_structure, org.mission, programs, finances.annual_revenue, finances.revenue_mix, finances.fiscal_year_end, church.*, museum.*.

Ask in one numbered message (skip anything already answered):
1. List every income source other than gifts and grants: fees, sales, shop or online store, rentals (space, parking, equipment), advertising, sponsorships, licensing or royalties, investment income, events, games of chance, services sold to the public, income from partnerships or subsidiaries.
2. For each: annual gross income, cost of goods sold if any, and how often it runs (year-round, seasonal, one weekend a year).
3. For each: who does the work (unpaid volunteers, paid staff, a contractor) and who the customers are (the people you serve, members or staff, the general public).
4. For rentals: is anything provided with the space (cleaning, catering, AV, staff), is personal property (furniture, equipment) part of the rent and about what share, and is the rent based on the tenant's profits?
5. Is any property bought or improved with a loan or mortgage? Which activities use it?
6. Sponsors: what does each sponsor receive (paste the benefit list)?
7. Do you own or control any other entity (LLC, corporation, partnership)? Have you filed a 990-T before?

Reference (the only source for tests and figures; cite each as "verified 2026-12-21"): `../../reference/revenue-church-museum.md` items 1 (definition), 2 (513(a) exceptions), 3 (512(b) modifications and caveats), 4 (qualified sponsorship vs advertising), 5 (bingo and gaming), 6 (separate computation), 7 (single-member LLC), 11 (church inquiries); `../../reference/irs-rules.md` items 4 (e-filing) and 6 (990-T). Concepts: `../../knowledge/earned-revenue-and-campaigns.md` A6.

## Steps
1. **Build the activity list** from the user's answers. Gifts and grants are out of scope; note any item that looks like a gift with benefits (handled by quid pro quo rules, not UBIT).
2. **Classify each activity** into the most likely category, showing which facts point there:
   - **Related:** contributes importantly to the exempt purpose other than by raising money (item 1). Spending the profit on programs does not make it related. Watch the portion of an activity larger than the mission needs.
   - **Unrelated:** a trade or business, regularly carried on, not substantially related (item 1). Losing money does not change this; bundling with related activity doesn't either.
   - **Exception** (item 2): substantially all work by unpaid volunteers; primarily for the convenience of members, students, patients, officers or employees; selling merchandise substantially all of which was donated (thrift shop; mostly purchased goods loses it). The statute gives no percentage for "substantially all."
   - **Modification** (item 3): dividends, interest, annuities; royalties; rents from real property; gains on non-inventory property. Apply the caveats: personal property over 10% of total rent is not incidental, over 50% and none of the rent is excluded; rent based on the tenant's net income or profits is not excluded (a fixed percentage of gross receipts is OK); space with services mainly for the occupant's convenience (hotel rooms, parking lots, storage) is not real-property rent; payments from an entity you control over 50% can be taxable (512(b)(13)).
   - **Sponsorship vs advertising** (item 4): qualified sponsorship if the only return is acknowledgment; advertising if any qualitative or comparative claims, prices, endorsements or inducements to buy; mixed messages are all advertising; benefits count only above 2% of the payment; attendance-contingent payments and regularly scheduled periodical ads are not qualified.
   - **Gaming** (item 5): qualifying bingo is excluded; pull-tabs aren't; other games are generally UBI unless an exception such as volunteer labor applies.
   - **Debt-financed flag** (item 3 caveat): income from debt-financed property can be pulled back into UBTI even if it is rent or another modification. Flag any activity using borrowed-against property as "high: review".
3. **Rate each:** low (clearly related, or a modification with no caveat triggered), review (facts mixed or missing), high (looks unrelated, debt-financed, or advertising).
4. **Filing implications** (irs-rules items 4 and 6; revenue-church-museum item 6):
   - Form 990-T required at $1,000 or more of gross income (gross receipts minus cost of goods sold) from a regularly carried on unrelated business. Add up only the "review" and "high" items, show the arithmetic, and say whether the total is above or below $1,000 if they all turned out unrelated.
   - Each unrelated trade or business is computed separately; a loss in one generally can't offset another; one $1,000 specific deduction in total.
   - Estimated tax required if expected tax is $500 or more. Due the 15th day of the 5th month after year-end. Must be e-filed.
   - A disregarded single-member LLC's activity is the charity's own for tax reporting (item 7).
5. **Church note** (item 11; `../../shared/faith-and-ministry.md` section 6): churches don't file the 990 but must file 990-T at $1,000 or more of gross UBI. A church tax inquiry under IRC 7611 may begin when a high-level official reasonably believes, in writing, that the church may have UBI; UBI assessments can generally reach back 6 years. Dioceses, religious-order provinces and church conventions may take a specific deduction for each local unit. Common church items to list: facility rentals for weddings or outside groups, parking, bookstore and café, school or daycare.
6. **Museum note:** an unrelated activity keeps its identity even when bundled with related ones (item 1, 513(c)), so a shop selling both mission items and general souvenirs needs a look at each category. Ask for the shop's item categories and their sales.

## Output format

### UBIT exposure register — {org.name}, FY {year}
Table: Activity | Annual gross | Frequency | Who works | Likely category | Facts that point there | Flag (low / review / high)

### Filing picture
Arithmetic for review + high items; 990-T, estimated tax, separate computation notes.

### Questions for your CPA
Numbered, one per activity flagged review or high.

### Records to keep
Bullets: volunteer hours by activity, rental agreements and what's included, sponsor benefit lists and values, loan documents by property, item categories sold.

## Rules
- Never say tax is or isn't owed. Use "likely", "flag for review", and send the decision to a CPA.
- Use only the tests and figures in the reference files with their dates; keep UNCONFIRMED labels (for example, Announcement 99-102).
- Never invent income figures; blanks go in [brackets] and the filing arithmetic is marked "incomplete".

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `ubit-exposure-check` line from `../../shared/cta.md`.
