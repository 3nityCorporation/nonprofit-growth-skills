---
name: gift-acknowledgment-compliance-check
description: Audit a nonprofit's, ministry's or church's gift receipts against IRS rules ($250 acknowledgment, quid pro quo over $75, token gifts, noncash gifts, event tickets, giving statements) and list required receipt elements. Use for "are our receipts compliant", "donation receipt requirements", "giving statement check".
---

# Gift Acknowledgment Compliance Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A compliance checklist for the organization's receipts and acknowledgment process, with Pass / Fix / Not shown for each element and the specific fix, plus a list of the elements a compliant receipt must contain for each gift type the org receives. It lists required elements; it doesn't write donor letters or thank-you copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.legal_structure, fundraising.active_donors_12mo, digital.donation_platform.

Ask in one numbered message (skip anything already answered):
1. Paste a sample receipt or acknowledgment (remove donor names and addresses), or describe what it says.
2. How and when are receipts sent: automatically by the giving platform, by staff, by mail or email? How many days after the gift?
3. Which gift types do you receive: cash and card, checks, stock, goods or property, vehicles, payroll deduction, gifts from donor-advised funds, event tickets or auctions, gifts with premiums (mugs, dinners, memberships)?
4. Do you send a year-end or periodic giving statement? Paste a sample if you have one.
5. Do you ever sign donors' Form 8283, or sell donated property within a few years of receiving it?

Reference: `../../reference/irs-rules.md` items 9, 10 and 14 (verified 2026-12-21) are the only source for rules and figures here. If the org is a church or faith-based, read `../../shared/faith-and-ministry.md` sections 1 and 6 and say "giving statement" and "giver" where the org does.

## Steps
1. **Check the $250 written acknowledgment** (item 9) against the sample. For each element mark Pass / Fix / Not shown:
   1. Charity's name.
   2. Amount of cash given.
   3. Description, not value, of any property given.
   4. One of: a statement that no goods or services were provided; a description and good-faith estimate of the value of goods or services provided; or a statement that only intangible religious benefits were provided.
   5. Timing: the donor has it by the earlier of the date they file their return or its due date (with extensions). Compare with the org's actual send time.
   - Separate gifts under $250 are not combined (weekly offerings, each payroll deduction). A statement must show each single gift of $250 or more so the donor can match it.
   - Note what is *not* required: the donor's SSN (and it shouldn't be on the receipt). Email acknowledgment is acceptable.
   - The charity owes no penalty for a missing acknowledgment; the donor loses the deduction. Say this, because it's a donor-relations risk rather than a fine.
2. **Quid pro quo** (item 9): for any payment over $75 where the donor got something back (dinner, ticket, auction item, premium), check that the written disclosure:
   - says only the amount above the value of what the donor received is deductible; and
   - gives a good-faith estimate of that value.
   - Penalty for missing disclosures: $10 per contribution, up to $5,000 per event or mailing (IRC 6714), unless there's reasonable cause.
   - Ask who sets the value estimate for each event, and where the basis is documented.
3. **Token benefits** (item 9 table): check whether premiums qualify as insubstantial using the 2026 figures (benefit up to the lesser of 2% of the payment or $139; or a payment of at least $69.50 with only low-cost articles costing up to $13.90). For taxable years beginning in 2025, use the 2025 row. For 2027 gifts, the dated reference has no figures: write "[2027 figures not yet in reference; confirm]". Point out that the Pub. 1771 examples are 2023 figures and out of date. Membership benefits are insubstantial if the annual payment is $75 or less.
4. **Noncash gifts** (item 10):
   - The receipt describes the property; it never states a value.
   - Form 8283 Section B (over $5,000 per item or group): the charity signs Part V to confirm receipt only, not to agree to the value. Check that whoever signs knows this.
   - Form 8282: required if the charity sells or disposes of Section B property within 3 years; due by the 125th day after disposal, with a copy to the donor. Note the exceptions in item 10. Ask whether anyone tracks the 3-year window.
   - Vehicles over $500 follow separate rules (Form 1098-C, Pubs. 4302 and 4303). Flag for review; don't detail.
5. **Donor-advised fund gifts and event tickets:** the dated reference doesn't cover how to acknowledge a DAF grant. Flag for professional review: who the acknowledgment is addressed to, and whether any ticket, dinner or other benefit was tied to a DAF-paid gift. For event tickets paid by individuals, apply step 2.
6. **Church giving statements:** check each gift of $250+ is shown individually, the intangible-religious-benefits wording is used where that's all the giver received, and the statement reaches givers in time for step 1.5. Contribution statements are commonly quarterly or annual (`faith-and-ministry.md`); confirm the format with a CPA.
7. **2026 deduction changes worth telling donors about** (item 14), as facts to pass on, not tax advice:
   - New deduction for people who don't itemize: cash gifts up to $1,000 single / $2,000 joint for tax year 2026. DAFs, supporting organizations, noncash gifts and carryovers don't qualify.
   - Itemizers deduct only gifts above 0.5% of AGI, starting 2026. This figure comes from DRAFT instructions and could change; how it interacts with carryovers is UNCONFIRMED.
   - High earners: overall itemized deductions are reduced (the reference describes a 5.4% reduction above thresholds, from DRAFT instructions). Commentators' "35% cap" wording is UNCONFIRMED; don't repeat it.
   - Tell the org to direct donors to their own tax adviser. Describe the message the org may want to share; don't write it.
8. **Process controls:** check and record, for each:
   - who sends receipts, and how many days after the gift;
   - whether platform-generated receipts carry the right goods-or-services wording for each campaign (a generic "no goods or services" line on an event ticket receipt is a common miss);
   - who sets and documents the value of event benefits;
   - where copies are kept, and how corrections and reissued receipts are handled.

## Output format

### Gift acknowledgment check — {org.name}
Table: Element | Rule (reference item, verified 2026-12-21) | Status (Pass / Fix / Not shown) | Fix

### Required elements by gift type
Table: Gift type | Elements the receipt must contain | Extra steps (8283, 8282, disclosure)
Only the gift types the org receives.

### 2026 deduction changes to share with donors
Bullets, with caveats as above.

### Fix first
Numbered, top 5, each with owner and date.

## Rules
- Use only figures from `irs-rules.md` with their verified date; keep every DRAFT and UNCONFIRMED label.
- Never state or suggest a value for donated property on a receipt.
- Don't promise donors a deduction. The org states facts; the donor's adviser decides.
- No donor copy: list elements and describe what's needed.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `gift-acknowledgment-compliance-check` line from `../../shared/cta.md`.
