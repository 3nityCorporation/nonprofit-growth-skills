---
name: software-selection-scorecard
description: Help a nonprofit, ministry or church choose software: must/should/could requirements, weighted criteria, side-by-side scoring of the options it names, demo and reference-check questions, and 3-year total cost of ownership. Use for "which CRM should we pick", "compare donation platforms", "vendor scorecard".
---

# Software Selection Scorecard

Follow `../../shared/house-rules.md` throughout.

## What this produces
A selection pack for one decision: the problem statement, a requirements list ranked must / should / could, weighted criteria, a side-by-side scorecard of the options the organization names, a scripted demo plan built from its own tasks, reference-check questions, a 3-year total cost of ownership comparison with the arithmetic shown, and an adoption plan. It never supplies product facts from memory: everything about a vendor comes from the user, a demo or the vendor's own documents, or is marked [verify with vendor].

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, team.paid_staff_fte, team.active_volunteers, fundraising.active_donors_12mo, fundraising.email_list_size, digital.cms, digital.donation_platform.

Ask in one numbered message (skip anything already answered):
1. What problem should the new software solve, in plain words? What happens today instead?
2. Which options are you considering (2–4)? Include "stay with what we have" if that's possible.
3. Who will use it, in which roles, and how many users? Who is in the selection group (leadership, daily users, finance, program staff)?
4. Record volumes now and expected in three years (contacts, gifts, participants, members).
5. Which systems must it connect to?
6. What sensitive data will it hold (donor financial details, children's, health or case data, card payments)?
7. Budget for setup and yearly cost, and any deadline.
8. What do you already know about each option's pricing, features and terms? Paste quotes or notes.

Reference: `../../knowledge/technology-and-security.md` §3 (process, criteria, change management) and §4 (contract areas). If faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Confirm software is the answer.** Restate the problem. If it's a process or training gap, say so and name the process change to test first (§3 step 1).
2. **Requirements.** Turn the answers into 10–25 requirements, each tagged Must / Should / Could. Musts are things the org can't operate without; keep them under about a third of the list (3nity default heuristic). Include record volumes, users and roles, integrations, reporting, accessibility, data sensitivity and data export.
3. **Weighted criteria.** Start from the §3 criteria list and weight them to total 100, reflecting this org's priorities. Show the weights and why the top three are highest. Ease of use for the least technical user, data export and three-year cost always get a weight (3nity practice note).
4. **Score each option** 1–5 per criterion with evidence. Weighted score = weight × score ÷ 5; total out of 100. Show the arithmetic. Rules:
   - Any Must not met disqualifies the option, whatever its score.
   - A criterion with no evidence yet is "[verify with vendor]" and scored only after the demo; show a provisional total that excludes it and say so.
   - Never fill gaps from general knowledge of a product.
5. **Scripted demo plan.** 6–10 tasks drawn from the org's real work (for example: enter a gift with a tribute and produce the acknowledgment list; merge two duplicate records; pull a lapsed-donor list; export everything to a spreadsheet). Same script for every vendor; the least technical user drives one task (§3 step 5).
6. **Demo questions** for every vendor: full data export format and cost at exit; MFA and security certifications (ask for evidence); accessibility; support hours and channels; implementation timeline and who does it; price increase history and caps; how AI features use your data and whether you can opt out; nonprofit or church customers of similar size.
7. **Reference-check questions** (§3 step 6), for 2 references of similar size and type each: what cost more than expected; how implementation went; support quality; what they'd do differently; whether they'd choose it again; what they had to work around.
8. **3-year total cost of ownership.** Per option: setup and migration + training + (yearly subscription × 3) + add-ons and extra users + payment processing fees at the org's volume + consultant help + internal staff time (estimate, labeled). Show each line and the sum. If a price increase cap is known, apply it to years 2 and 3 and show it. Unknown lines are [verify with vendor], not zero.
9. **Recommendation.** Name the leading option, the conditions (what must be confirmed at demo or in the contract), and the runner-up. Send the chosen vendor's contract through saas-contract-risk-review before signing.
10. **Adoption plan.** Migration, training and change support are part of the purchase and are often underestimated (§3). Prosci's ADKAR model (Awareness, Desire, Knowledge, Ability, Reinforcement) is one way to plan it; credit Prosci when naming it. Measure use by role at 30, 60 and 90 days after go-live (3nity practice note). Avoid heavy customization (§3).

## Church and ministry notes
Common choices involve church management systems, giving tools and check-in. Add requirements for children's check-in security, household (family) records, giving statements, volunteer scheduling and member-directory privacy. Ask who approves the purchase under the church's polity.

## Output format
### Software selection — {decision} for {org.name}
Problem statement; options compared.
### Requirements
Table: # | Requirement | Must / Should / Could | Why
### Weighted criteria
Table: Criterion | Weight | Reason
### Scorecard
Table: Criterion | Weight | Option A score (evidence) | Option B … ; then Weighted total, Musts met (Y/N), Unverified items
### Demo script and questions
Numbered tasks, then the question list.
### Reference-check questions
Numbered.
### 3-year total cost of ownership
Table: Cost line | Option A | Option B … with the arithmetic.
### Recommendation and adoption plan
Leading option and conditions; 30/60/90-day adoption checkpoints.

## Rules
- No vendor facts from memory; user-supplied, demo-observed, vendor-document, or [verify with vendor].
- Don't rank vendors the user didn't name. If asked for a shortlist, give criteria to find one, not product names as recommendations.
- Show all arithmetic; label estimates and heuristics.

## Close
End with the `software-selection-scorecard` line from `../../shared/cta.md`.
