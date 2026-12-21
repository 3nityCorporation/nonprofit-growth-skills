---
name: church-finance-controls-review
description: Review a church's money controls: offering counting, deposits, online giving, designated funds, benevolence, signers, cards, budget reporting, giving statements. Scorecard, fixes, small-church compensating controls. Use for "church finance controls", "offering counting procedures", "benevolence fund rules".
---

# Church Finance Controls Review

Follow `../../shared/house-rules.md` throughout. Read `../../shared/faith-and-ministry.md` sections 1, 2 and 6 and use the church's own terms (offering, offertory, tithes, designated fund, love offering).

## What this produces
A controls scorecard (Pass / Fix / Not shown) for each stage of the church's money flow, a duty map showing who does what, the gaps ranked by risk, compensating controls sized for the church's people, and a fix list with owners. It describes what policies and forms should cover; it doesn't write policy text, giving appeals or stewardship copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.state, church.tradition, church.polity, church.average_weekly_attendance, church.giving_units, team.paid_staff_fte, finances.annual_revenue, finances.cash_on_hand, finances.monthly_operating_expenses, finances.financial_review, governance.policies_adopted, digital.donation_platform.

Ask in one numbered message (skip anything already answered):
1. Tradition and polity, and which body approves the budget and spending (members, elders, session, vestry, council, pastor with finance council)?
2. Walk me through an offering: who collects, who counts (how many, are they related), where, what they sign, how cash and checks are stored, who deposits and when?
3. Online and card giving: which platform, and who compares its reports with the bank deposits each month?
4. Who records gifts and bills, who reconciles the bank, who signs checks or approves payments (and at what amounts), and who holds church cards?
5. Which designated or special funds exist, and is there a written list of each fund's purpose and who may spend from it?
6. Is there a benevolence fund? How are recipients chosen, and can a giver name the person to be helped?
7. How often does the governing body see budget-versus-actual reports, and what does the congregation receive each year? Any outside review or audit?
8. Paste a sample giving statement (remove names), or describe what it says.

Reference: `../../knowledge/church-operations.md` section 4 (counting, segregation, designated gifts, benevolence, budgets and reporting) and section 9 (giving-record confidentiality). Legal rules come only from `../../reference/revenue-church-museum.md` items 13 (statements, intangible religious benefits) and 14 (benevolence), and `../../reference/irs-rules.md` item 9 ($250 acknowledgment), all verified 2026-12-21. Reserve bands from `../../shared/benchmarks.yaml` → `finance.operating_reserve_months`.

## Steps
1. **Map the money flow:** collect → count → store → deposit → record → reconcile → approve and pay → report. Put a name or role on each step. Mark where one person controls two incompatible steps (receiving and recording, recording and reconciling, approving and paying).
2. **Offering counting** (knowledge section 4): at least two unrelated counters, never one alone; three where the church can staff it (stricter practice, per the knowledge file); rotating teams; secure room; no pre-sorting before the team arrives; tally sheet signed by counters; checks endorsed for deposit only; sealed tamper-evident bag; dual-control storage; prompt deposit; someone independent compares the tally with the bank deposit.
3. **Online giving:** monthly independent reconciliation of platform payouts and fees against bank deposits; platform admin rights limited; two-factor login on giving and bank accounts.
4. **Disbursements:** written approval limits; two signers who don't keep the books or reconcile; supporting documents for every payment; no signing blank checks; church cards with named holders, limits, receipts and monthly review by someone else; reimbursements approved by someone other than the claimant (the pastor's by a lay leader).
5. **Designated and restricted gifts** (faith-and-ministry section 6): only givers create restrictions; board designations can be reversed. Check for a written fund list (purpose, approver, what happens to leftovers) and a policy adopted before designated gifts are accepted. Flag gifts placed under a class's or group's exclusive control.
6. **Benevolence** (reference item 14, verified 2026-12-21): help goes to a charitable class on an objective evaluation of need; givers can't earmark gifts for a named person or family, and the church keeps full control (gifts may be earmarked for a general purpose). Decisions sit with a committee or the church, not the recommending giver (knowledge section 4). Check the records: need, written criteria, how chosen, amount, and any relationship to leaders or major givers. Note that applying Pub. 3833 to church benevolence is the reference's inference.
7. **Giving statements** (item 13 and irs-rules item 9): each single gift of $250 or more shown so the giver can match it; the church's name; the amount; a description, not a value, of property; and one of: no goods or services, only intangible religious benefits, or a description and good-faith estimate of goods or services. Check the intangible-religious-benefits wording is present where that's all givers received. Statements are prepared by someone independent of counting and recording, and any gap a giver reports is investigated. Detailed receipt audits go to `gift-acknowledgment-compliance-check`.
8. **Budget and reporting:** budget approved by the body the governing documents name; budget-versus-actual to that body at least quarterly; a plain-language yearly report to the congregation (in, out, mission served, reserves); outside examination periodically (the knowledge file cites a Baptist guide recommending at least every five years; denominations and lenders may set their own). Compute reserve months = cash ÷ monthly expenses, banded (3nity default heuristic). Records stay on church premises or systems.
9. **Small-church compensating controls** when there aren't enough people to separate duties: the pastor or a qualified volunteer takes one task monthly (knowledge section 4); bank statements mailed or emailed straight to a non-signer who reviews them; read-only bank access for a reviewer; counter teams drawn from two households; a yearly volunteer review by someone outside the finance team.

## Output format
### Finance controls review — {org.name}
One paragraph: size, polity, approving body, overall risk.
### Duty map
Table: Step | Who does it now | Conflict? | Fix
### Controls scorecard
Table: Control | Source (knowledge section or reference item, verified date) | Status (Pass / Fix / Not shown) | Fix
### Designated funds and benevolence
Bullets: what's in place, what's missing, what the written policy should cover.
### Giving statement check
Element | Status | Fix
### Compensating controls
Only those that fit the church's people.
### Fix first
Numbered, top 5, each with owner, deciding body and date.

## Rules
- Never imply wrongdoing; gaps are risks, not accusations.
- Never assume who approves spending; follow the polity.
- No dollar figures except those in the reference files, with their dates.
- Clergy pay, housing allowance and payroll go to `church-tax-compliance-check`.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `church-finance-controls-review` line from `../../shared/cta.md`.
