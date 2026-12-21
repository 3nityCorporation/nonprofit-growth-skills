---
name: event-compliance-check
description: Check a nonprofit's, ministry's or church's event for compliance and risk: ticket and auction disclosures, sponsor acknowledgment vs advertising, raffles, DAF-paid tickets, alcohol, insurance, accessibility, minors. Use for "is our gala compliant", "can we hold a raffle", "event compliance checklist", "sponsor benefits tax".
---

# Event Compliance Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A pass / fix table for one event, grouped into tax and receipting, sponsorship, gaming, DAF tickets, safety and insurance, accessibility and minors, with the specific fix and owner for each fix item, and a short list of questions to take to the org's CPA, attorney or insurer. It does not write invitations, sponsor packages, auction descriptions or disclosure wording for donors (rule 10); it lists what each must contain.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, fundraising.states_solicited.

Ask in one numbered message (skip anything already answered):
1. Event type, date, venue and state (and city or county) where it is held.
2. Ticket or table prices, and what attendees receive (meal, drinks, entertainment, gifts). Who estimated the value of those benefits, and how?
3. Sponsor levels and every benefit each level receives (logo, mentions, tickets, ads in a program, booths, links, exclusive rights).
4. Auction: live, silent or online? Are fair market value estimates shown to bidders? Who donated the items?
5. Any raffle, 50/50, bingo, pull-tabs, casino night or other game of chance? Ticket price, prizes and their value, and who runs it (volunteers or paid staff).
6. Will alcohol be served or sold, and by whom? Which insurance policies apply (your general liability, event or liquor rider, venue and vendor certificates)?
7. Will children or teens attend, volunteer or take part? Any physical activity (run, ride, sports)?
8. Has anyone asked to pay for tickets or tables from a donor-advised fund?

Reference (the only source for rules and figures here; cite each as "verified 2026-12-21"): `../../reference/irs-rules.md` item 9 (quid pro quo, token benefits); `../../reference/revenue-church-museum.md` items 4 (sponsorship), 5 (bingo and gaming), 8 (raffles, W-2G, withholding, wagering taxes), 9 (auctions), 10 (DAF tickets), 13 (church intangible religious benefits); `../../reference/state-solicitation.md` section 1 (registration where you solicit). Practice guidance: `../../knowledge/events.md` sections 3–5.

## Steps
1. **Tickets and quid pro quo** (irs-rules item 9): for any payment over $75 where the attendee receives something back, check that the written disclosure says only the amount above the value received is deductible and gives a good-faith estimate of that value. Penalty for missing it: $10 per contribution, up to $5,000 per event or mailing, unless reasonable cause. Check the value estimate is documented (venue invoice per person, comparable retail price). Token benefits: apply the 2026 row (lesser of 2% or $139; $69.50 minimum payment with low-cost articles up to $13.90).
2. **Auctions** (revenue-church-museum item 9): FMV estimates published in the catalog or bid sheets; buyer receipts state the value received; note that item donors' deductions are limited to basis because auction sale is an unrelated use (a fact to share, not advice); an item log (item, donor, estimated value, buyer).
3. **Sponsorships** (item 4): sort every benefit into acknowledgment (name, established logo or slogan without qualitative claims, location, web address, value-neutral product description, exclusive-sponsor designation) or substantial return benefit (qualitative or comparative claims, prices, endorsements, inducements to buy, exclusive-provider rights, tickets and hospitality). One message mixing both is all advertising. Benefits are disregarded only if their total FMV is 2% or less of the payment. Payments tied to attendance counts do not qualify. Program ads sold separately are advertising. Mark each sponsor level Pass or Fix and flag UBIT risk for the ubit-exposure-check skill.
4. **Raffles and gaming** (items 5 and 8):
   - State and local law decides whether a raffle or game is legal at all; the reference does not. Mark "Fix: confirm legality and any license with [state] regulator" until someone has.
   - W-2G when raffle winnings meet the 2026 threshold of $2,000 and are at least 300 times the ticket price. Regular withholding of 24% when proceeds (winnings minus wager) exceed $5,000, including the FMV of non-cash prizes. Backup withholding at 24% if no TIN. Withheld tax goes on Form 945. Winner copies by Jan 31; IRS paper by Feb 28, electronic by March 31.
   - Note that Pub. 3079 still shows the old $600 figure and is out of date for 2026 payments.
   - Bingo exclusion conditions; pull-tabs do not qualify; other games are generally UBI unless, for example, substantially all the work is by volunteers.
   - Wagering excise and occupational tax: note the exemption for drawings by exempt organizations where no net proceeds inure to a private person; confirm with the CPA.
5. **DAF-paid tickets** (item 10): the ticket rule is an anticipated proposal from Notice 2017-73, not a final rule, and no final rule was found as of 2026-12-21. Practical step from the reference: don't accept a DAF grant for any part of a ticket or table; have donors pay for tickets directly. Mark Fix if the org's process allows it.
6. **Alcohol, insurance and safety** (events.md section 5, practice guidance; no legal figures): liquor license or licensed server; host-liquor coverage; serving limits; certificates of insurance from venue and vendors; event rider; who is named as an insured (including volunteers); permits; security, first aid, weather and emergency plan; one named person in charge.
7. **Accessibility** (events.md section 5): wheelchair access to entrance, seating, stage and restrooms; interpretation or captioning on request; dietary needs; dates and practices respectful of faith observances; a way to request accommodations at registration. The reference holds no ADA rules: flag legal questions for counsel.
8. **Minors** (3nity practice note; no reference rules): no minors buying raffle tickets or served alcohol unless counsel confirms state law allows it; parent or guardian consent and waivers for youth participants; screened adults supervising youth volunteers under the org's child-safety policy; check the insurer covers youth activities.
9. **Solicitation registration** (state-solicitation.md section 1): if the event or its online ticketing targets donors in other states, check registration there.
10. **Churches** (item 13): a church event with a meal or entertainment is not an intangible religious benefit; the quid pro quo steps still apply. Events on church property used by outside groups: check certificates of insurance.

## Output format

### Event compliance check — {event}, {date}, {org.name}
Table: Area | Item | Rule or practice (source, verified 2026-12-21 where from reference) | Status (Pass / Fix / Not shown / N/A) | Fix and owner

### What each document must contain
Bullets: ticket disclosure, auction bid sheet, sponsor acknowledgment, raffle winner paperwork. Elements only, no wording.

### Questions for your CPA, attorney or insurer
Numbered, one line each.

## Rules
- Figures only from the reference files, with their dates; keep "proposed only" and UNCONFIRMED labels.
- Never say a raffle or game is legal in a state. Ask the state; mark it unconfirmed until answered.
- Never assign a value to an item or benefit; check that the org has a documented good-faith estimate.
- No copy for donors or sponsors.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `event-compliance-check` line from `../../shared/cta.md`.
