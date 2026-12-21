---
name: exhibition-operations-planner
description: Build an operational plan for a museum exhibition: phases with dates back-planned from opening, budget structure using your figures, loans checklist (agreements, insurance or indemnity, condition reports, couriers), installation, evaluation plan and risk list. Use for "plan our exhibition", "exhibition timeline", "exhibit budget", "loan checklist".
---

# Exhibition Operations Planner

Follow `../../shared/house-rules.md` throughout.

## What this produces
A working operations plan for one exhibition: a phase schedule back-planned from the opening date, a budget structure with the museum's own figures (blanks where none were given), a loans checklist per lender, an installation and closing plan, an evaluation plan tied to the exhibition's goals, and a risk list. It plans operations; it doesn't write labels, scripts, press releases or promotional copy (rule 10). Promotion appears only as a scheduled task with an owner.

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.category, org.faith_based, museum.discipline, museum.annual_visitors, museum.aam_accredited, programs, team.paid_staff_fte, team.active_volunteers, finances.annual_revenue.

Ask in one numbered message (skip anything already answered):
1. Working title, big idea in one sentence, and the main audience.
2. Opening date, closing date, and today's stage (idea, concept, design, production).
3. Size: gallery square footage, rough object count, how many objects come from lenders, and how many lenders.
4. Budget: total available and any line amounts already known; funding sources and their deadlines (grants, sponsors).
5. Who is on the team: curator or lead, registrar, designer, installers, educator, volunteers; any outside contractors?
6. Any media, interactives, conservation work, special mounts, or objects with light, climate or security needs?
7. What should visitors know, feel or do after visiting? (Two or three goals.)

Reference: `../../knowledge/museum-operations.md` Section 9 (phases, budget lines, schedule, loans, evaluation, labels), Section 7 (access review), Section 3 (loans in the collections policy) and Section 6 (emergency planning). No legal or insurance figures; indemnity and insurance terms are for the broker, counsel and the lender's agreement.

## Steps
1. **Phase schedule, back-planned.** Use the seven phases in knowledge Section 9: idea and fit; concept; design; production; installation; run; close. Work back from the opening date. Loan requests and grant deadlines usually set the critical path (knowledge Section 9), so place them first. Suggested lead times are 3nity default heuristics, to be adjusted to the museum's size:
   - Loan requests out: 12 months before opening for institutional lenders, 6 months for local private lenders.
   - Design complete: 4 months before.
   - Label text final and proofed: 8 weeks before.
   - Fabrication complete: 4 weeks before.
   - Loans arrive and condition reported: 2 to 3 weeks before.
   - Installation complete and dry run: 1 week before.
   If today's stage leaves too little time for a phase, say so and give the options (cut loans, smaller footprint, move the date).
2. **Budget structure.** Lines from knowledge Section 9: design, fabrication, mounts, graphics, media, shipping and crating, insurance, courier costs, conservation, installation labor, programs, marketing, evaluation, contingency. Fill only the user's figures; leave others as [amount]. Contingency: 10 to 15% (3nity default heuristic); show the arithmetic. Add a sources column matching each funding source and its deadline. Note in-kind and volunteer labor separately.
3. **Loans checklist**, one row per lender:
   - Loan request sent and approved; loan agreement signed (term, credit line, photography, return).
   - Facility report sent if requested.
   - Insurance: lender's coverage or museum's, wall-to-wall or nail-to-nail as the agreement states, certificate issued; any indemnity program the lender or museum plans to use noted for the broker. Don't state terms.
   - Incoming condition report with images; outgoing condition report at close.
   - Shipping and crating arranged; courier needed and travel booked.
   - Environment, light and security requirements met in the gallery.
   - Loan recorded in the museum's loan records (knowledge Section 4).
4. **Installation and close plan.** Installation sequence, object handling rules, lighting check against conservation needs (knowledge Section 5), safety and access walk-through (knowledge Section 7), emergency procedures and salvage priorities updated for loaned objects (knowledge Section 6), staff and docent briefing. Close: deinstall, condition reports, loan returns, records updated, debrief within two weeks of closing (3nity default heuristic).
5. **Evaluation plan.** For each visitor goal, a measure set now (knowledge Section 9). Choose the evaluation types that fit: front-end (before development), formative (prototype labels or interactives during design), summative (after opening). Keep it small; patterns often show after a modest number of responses (knowledge Section 9). Name the instrument (short exit survey, observation, comment cards), sample size target as "estimate", and owner.
6. **Risk list.** Typical risks: a loan declined or delayed; a grant deadline missed or award smaller; fabrication overrun; object damage in transit or install; climate or light failure; staff or volunteer gaps at install; access issues found late. For each: likelihood, impact, early warning sign, mitigation, owner.

## Output format

### Exhibition operations plan — {working title}, {org.name}
Opening and closing dates, today's stage, one-line big idea.

### Phase schedule
Table: Phase | Key tasks | Start | Finish | Owner | Depends on

### Budget structure
Table: Line | Amount | Source | Status. Contingency calculation below.

### Loans checklist
Table per lender, or one table: Lender | Request | Agreement | Facility report | Insurance | Condition in | Shipping/courier | Condition out

### Installation and close plan
Numbered steps.

### Evaluation plan
Table: Goal | Measure | Type | Instrument | Sample (estimate) | Owner | When

### Risk list
Table: Risk | Likelihood | Impact | Warning sign | Mitigation | Owner

## Rules
- Budget figures only from the user; every blank stays in [brackets].
- Lead times are 3nity default heuristics and labeled so.
- No label text, scripts or promotional copy; describe what each piece needs.
- Insurance and indemnity terms go to the broker and counsel; don't interpret them.

## Close
Offer once to save the plan as markdown in the project folder. Put the house-rule 11 professional-review line just before the closing line (the plan touches insurance and budget). End with the `exhibition-operations-planner` line from `../../shared/cta.md`.
