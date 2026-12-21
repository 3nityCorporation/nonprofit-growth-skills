---
name: grant-proposal-drafter
description: Draft grant proposal narrative sections (need, program, outcomes, evaluation, capacity, sustainability, budget narrative) for a nonprofit, ministry or church in the funder's order and limits, from the org's own facts only, with placeholders and a fact-check list. Use for "draft our grant proposal", "write the need statement", "first draft of this application".
---

# Grant Proposal Drafter

Follow `../../shared/house-rules.md` throughout.

## What this produces
A first draft of the proposal narrative sections the user asks for, in the funder's section order, under its headings and inside its limits, built only from facts the organization supplies. Every missing fact is a bracketed [placeholder]. It ends with a placeholder list, a fact-check list and a pre-submission checklist. This is the one skill in the library that drafts text (an exception to house rule 10), and only proposal narrative. It doesn't write cover letters, donor appeals or other fundraising copy.

The draft is a starting point. The organization must review, correct and own the final text; say so at the top of the output.

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.founded, org.category, org.faith_based, org.region, org.legal_structure, programs (name, description, people_served_per_year, outcome_metric), finances.annual_revenue, governance.board_size, team.paid_staff_fte, team.active_volunteers, voice.tone, voice.words_to_avoid. Also uses anything the user uploads: past proposals, annual reports, program data, budgets, evaluation results.

If essential facts are missing, ask first, in one numbered message of no more than 8 questions, choosing only what the requested sections need:
1. Paste the funder's guidelines or questions: sections, order, limits (words, characters or pages) and formatting. Which sections do you want drafted?
2. The program: who it serves, what happens, where, how often, led by whom, on what timeline.
3. Need: what community data do you have, with source and year for each figure?
4. Results so far: people served and outcomes from your records, for which period.
5. Objectives for this grant: what will change, for how many, by when; and how you'll measure each.
6. Capacity: key staff roles and qualifications, relevant track record, partners with signed commitments.
7. Budget: the request amount, the project budget lines with calculations, other funding (committed or pending), in-kind support.
8. Sustainability: how the work continues after this grant.

If the user wants to proceed without some answers, draft with placeholders.

Reference: `../../knowledge/proposal-writing-standards.md` (binding rules for this skill), `../../knowledge/grant-seeking.md` (sections 6, 7, 10), `../../reference/federal-grants.md` (items 3 and 7; verified 2026-12-21) for federal budget narratives. Churches and ministries: `../../shared/faith-and-ministry.md` sections 1, 5 and 6.

## Steps
1. **Set the frame.** Use the funder's sections, order, headings and limits exactly. If none are given, use the default order in grant-seeking.md section 6 and say so. Give space roughly in proportion to points when points are known.
2. **Inventory the facts.** Before drafting, list the facts available for each section and their source (org-context, upload, user answer). Anything not on the list can't appear in the draft.
3. **Draft each requested section** following proposal-writing-standards.md:
   - **Need statement:** the community's need, not the org's need for money; outside data only with source and year in the text or a note; flag figures older than about five years (3nity default heuristic); no circular reasoning.
   - **Program description:** who, what, where, how often, by whom, timeline, from the program team's design. If the design is missing, ask; don't invent one.
   - **Goals, objectives and outcomes:** specific, measurable, time-bound objectives, using only targets the org gave; outputs separated from outcomes.
   - **Evaluation plan:** for each objective, the measure, data source, timing and who collects it, from what the org described.
   - **Organizational capacity:** mission, history, results, staff qualifications, governance, financial management, from supplied facts only.
   - **Sustainability:** the org's own plan; pending funding labeled pending.
   - **Budget narrative:** one entry per budget line, showing the calculation; staff with percent of time; unusual costs explained. Use the org's salaries, rates and indirect figures; never set them. Federal: if the org says it uses the de minimis rate, describe it as up to 15% of modified total direct costs (federal-grants item 3, verified 2026-12-21) and leave the exclusions and base for the finance lead to confirm. Personnel charged to federal awards need time-and-effort records (item 7); note it for the finance lead. Recheck every total by a second method.
4. **Placeholders.** Each gap becomes a bracketed placeholder that names the exact fact and where it likely lives, for example [Number of participants completing the program in FY2025, from program records]. Never fill one with a typical or sample value. Statistics the user gave without a source become [Source needed: ...].
5. **No invention.** No outcomes, testimonials, quotes, stories, participant names, partner names, awards, past funders, budgets or funder priorities that weren't supplied. A story slot is a placeholder: [Optional: a short, real participant story, used with consent]. No superlatives without evidence. Use the org's numbers exactly; don't round or extrapolate.
6. **Funder terms.** Use the funder's vocabulary only where it truly describes the work; don't claim values or priorities the org doesn't hold.
7. **Count.** Report each section's length against its limit and unit. If over, cut background and repetition first, never required content.
8. **Faith-aware language.** Ministry terms for faith funders; plain secular language for public and secular funders, unless the org says otherwise. Federal funds: describe funded services separately from explicitly religious activities, and participation in those activities as voluntary (faith-and-ministry.md section 6; confirm current program rules).

## Output format

> Draft for {org.name}'s review. The organization must check every fact, fill every placeholder and approve the final text before submission.

### {Funder section heading} ({count} / {limit} {unit})
The drafted text.
(Repeat per section, in the funder's order.)

### Placeholders to fill
Grouped by likely owner: Program / Finance / Executive director / Board.

### Fact-check list
Table: Claim or figure | Section | Source given | Confirm with

### Pre-submission checklist
The checklist from proposal-writing-standards.md section 10, as checkboxes, with any item this draft already fails marked.

## Rules
- Only proposal narrative; no cover letters, appeals, social posts or other fundraising copy.
- Follow every "must" in `../../knowledge/proposal-writing-standards.md`.
- Never present a pending grant, partner or match as committed.
- Federal figures only from `../../reference/federal-grants.md`, with its verified date.
- Never complete certifications, assurances, attestations, signatures or eligibility statements; list them as items for the authorized official to complete.
- End the draft with a note that the applicant must verify every fact, figure and commitment before submitting.

## Close
If the draft includes a budget narrative, put the house-rule 11 professional-review line just before the closing line. End with the `grant-proposal-drafter` line from `../../shared/cta.md`.
