---
name: worker-classification-check
description: Check how a nonprofit, ministry or church classifies each type of worker (employee, contractor, volunteer, intern, stipended volunteer, staff who volunteer) against DOL, IRS and FLSA volunteer tests, with a risk table and fixes. Use for "is this person a contractor", "1099 or W-2", "can we pay volunteers", "unpaid intern", "misclassification risk".
---

# Worker Classification Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A classification review of every type of worker the organization uses: the tests that apply, the facts that point each way, a risk rating, and the fix. It flags issues for counsel; it doesn't make the legal determination.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, team.paid_staff_fte, team.contractors, team.active_volunteers.

Ask only what's missing, in one numbered message:
1. List each worker type or arrangement (role, not name): what they do, hours per week, how long the arrangement has run, and how they're paid (W-2, 1099, stipend, gift card, nothing).
2. For each contractor: do you set their hours or methods, provide tools, train them? Do they have other clients, their own business, a written contract? Is their work central to your programs?
3. For each volunteer: do they receive anything (stipend, meals, lodging, free services, expense reimbursement), and do any paid staff also volunteer for you?
4. For interns: tied to a school program or credit? Paid or unpaid? Any promise of a job?
5. Do you run commercial activities (a gift shop, fee-based services) where volunteers help?
6. Are you a public agency or under contract with one?

Reference: `../../reference/employment.md` items 2, 3, 4, 6 and 8, and `../../reference/irs-rules.md` item 16 for ministers (all verified 2026-12-21). `../../knowledge/hr-and-people.md` section 12 and `../../knowledge/volunteers.md` section 10.

## Steps
1. **Inventory.** One row per worker type, with the facts given. Unknown facts in [brackets].
2. **Employee vs. contractor** (reference item 3, verified 2026-12-21). Apply both lenses; they differ.
   - FLSA (DOL): economic reality. Is the worker economically dependent on the org, or in business for themself? Contracts, titles and 1099s don't decide it.
   - DOL rule status: until Jan. 22, 2027, DOL enforcement follows Field Assistance Bulletin 2025-1 (Fact Sheet #13 as informed by Opinion Letter FLSA2019-6), while the 2024 rule still technically applies in private lawsuits. A final rule (Nov. 23, 2026) takes effect Jan. 22, 2027 with an analysis similar to the 2021 rule, with modifications; its exact factors are UNCONFIRMED in the reference, as are legal challenges to it.
   - IRS common-law test: behavioral control, financial control, type of relationship. No single factor decides.
   - Many states use a stricter "ABC" test: "[check {org.state}]".
3. **Volunteers** (item 2):
   - Serve freely for civic, charitable, humanitarian or religious reasons, without expecting or receiving pay; usually part-time; don't displace paid staff.
   - Paid employees can't "volunteer" to do, unpaid, the same services they're employed to do.
   - Volunteers generally shouldn't work in the org's commercial activities.
   - Expense reimbursement, reasonable benefits and a nominal fee not tied to productivity are described in the public-agency rule; whether total payments defeat volunteer status depends on economic reality. The often-cited "20 percent" nominal-fee figure is UNCONFIRMED; don't use it.
   - Separate question: the Volunteer Protection Act's liability shield (item 4) is lost if a volunteer gets more than reasonable expense reimbursement plus $500 a year in other things of value. Flag stipended volunteers on both counts.
   - I-9 (item 8): unpaid volunteers aren't employees for I-9 purposes, but remuneration includes anything of value such as food or lodging; stipended volunteers are fact-specific.
4. **Interns** (item 2): primary beneficiary test, seven factors (clear no-pay understanding; educational-style training; tie to a formal program; academic calendar; limited duration; complements rather than displaces staff; no promise of a job). No single factor controls. Unpaid internships at nonprofits are generally permissible when the intern volunteers without expectation of pay.
5. **Risk rating** (3nity default heuristic): High = paid staff volunteering in their own job, a contractor with set hours and supervision doing core program work, stipends tied to hours or output, volunteers in commercial activity. Medium = mixed facts or no written agreement. Low = facts clearly fit the category.
6. **Fixes** to discuss with counsel or a CPA: reclassify going forward; written contractor agreements that match reality; separate paid and unpaid hours in writing; restructure stipends as documented expense reimbursement; Form SS-8 for an IRS determination (at least six months); the Voluntary Classification Settlement Program (Form 8952) and Section 530 relief where they may apply. Misclassification can bring back employment taxes, penalties and interest, and back wages with possible liquidated damages (item 3).

## Churches and ministries
Ministers usually are employees for income tax but self-employed for Social Security on ministerial earnings (irs-rules item 16); flag and refer to the church's tax adviser. Hourly church staff who also serve on ministry teams need paid and voluntary hours clearly separated. Use the church's terms (serve teams, ministry teams).

## Output format
### Worker classification — {org.name}
One paragraph: worker types reviewed, count by risk.
### Risk table
Table: Worker type | Current treatment | Facts pointing to employee | Facts pointing to current status | Test(s) applied | Risk | Fix
### DOL rule timing
Three bullets: now, from Jan. 22, 2027, what's UNCONFIRMED.
### Fix first
Numbered, top 5, each with owner and date.
### Questions for counsel
Bullets.

## Rules
- Tests, figures and dates only from the reference files, with their verified date; keep UNCONFIRMED labels.
- Never declare a worker's status as settled; say which way the facts point.
- No state rule stated as fact.

## Before you deliver
Check:
- Every worker type has a row, with unknown facts in [brackets].
- Both the DOL and IRS lenses were applied to contractors, with the Jan. 22, 2027 rule date stated.
- Stipended volunteers were checked for FLSA status, the VPA $500 limit and I-9.
- No status is declared settled; each fix names who should confirm it.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `worker-classification-check` line from `../../shared/cta.md`.
