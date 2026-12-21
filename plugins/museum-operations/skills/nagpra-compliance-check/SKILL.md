---
name: nagpra-compliance-check
description: Check a museum's readiness under the 2024 NAGPRA final rule: whether it is covered, duties (inventories, summaries, consultation, duty of care, consent before exhibition or research), deadlines including Jan 10, 2029, a gap list and a 12-month plan. Use for "NAGPRA compliance", "are we covered by NAGPRA", "repatriation readiness".
---

# NAGPRA Compliance Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A NAGPRA readiness report: whether the museum appears to be covered and why, the duties that follow under the final rule, a readiness checklist, a gap list ranked by deadline and risk, and a 12-month action plan. It treats consultation with Indian Tribes and Native Hawaiian organizations (NHOs) as a relationship to build, not paperwork. It doesn't decide legal questions, determine cultural affiliation, or write notices or letters to Tribes.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.region, museum.discipline, museum.collection_objects, museum.receives_federal_funds, governance.policies_adopted, team.paid_staff_fte.

Ask in one numbered message (skip anything already answered):
1. Does the museum receive federal funds of any kind, directly or passed through a state agency or council? Since when? (If first received after Jan 12, 2024, give the date.)
2. Does the museum hold or control, or might it, Native American human remains, funerary objects, sacred objects or objects of cultural patrimony? Include uncataloged, found-in-collection and loaned material.
3. Has the museum ever submitted a NAGPRA summary or inventory, or published a notice? Dates?
4. Any past or current contact with Tribes or NHOs about the collection? Any pending requests?
5. Is any such material on exhibit, in research use, or open to researcher access today?
6. Who is the named NAGPRA contact, if any? Any acquisitions since Jan 12, 2024?

Reference: `../../reference/revenue-church-museum.md` item 15 (NAGPRA final rule, 43 CFR Part 10, verified 2026-12-21) is the only source for duties and deadlines. Item 17 for feathered regalia and eagle material that may overlap. `../../knowledge/museum-operations.md` Section 3 (NAGPRA in concept, consultation as relationship) and Section 4 (records).

## Steps
1. **Applicability.** Per reference item 15, the rule covers museums and other institutions that receive federal funds and hold or control Native American human remains or cultural items, plus federal agencies.
   - `receives_federal_funds` true and material present or possible: covered; continue.
   - True but no material known: say records must still be searched before concluding nothing is held (found-in-collection, archaeology, natural history and regalia are common places to look).
   - False or unknown: explain the coverage test from item 15, ask them to confirm the funding history with their finance lead. Whether a pass-through grant counts is a question for counsel; the reference doesn't settle it. Still recommend ethical practice: consult, defer to traditional knowledge, seek consent before display or research. Skip deadline steps but keep the checklist as good practice.
2. **Duties under the final rule** (item 15, verified 2026-12-21). Set out each as a line the museum can check:
   - Defer to the traditional knowledge of lineal descendants, Tribes and NHOs.
   - Duty of care: consult on storage, treatment and handling, and make a reasonable good-faith effort to incorporate traditional knowledge.
   - Obtain free, prior and informed consent before any exhibition of, access to, or research on human remains or cultural items. "Research" is read broadly; the rule requires none.
   - Summaries and inventories, notices of inventory completion, responses to repatriation requests.
3. **Deadlines** (item 15). Apply only those that fit the museum's facts; show the date math:
   - Human remains and associated funerary objects not yet in a published notice of inventory completion before Jan 12, 2024: updated inventory by **Jan 10, 2029** (not Jan 12).
   - New acquisitions: summary within 6 months, inventory within 2 years of acquisition.
   - First federal funding after Jan 12, 2024: summary within 3 years, inventory within 5 years of first funding.
   - Notice of inventory completion within 6 months of completing or updating an inventory.
   - Repatriation requests: respond within 90 days.
   - Extensions: request before the deadline, with consent of a majority of consulting parties and a written plan.
   Show months remaining from today's date to each applicable deadline.
4. **Readiness checklist.** Mark each Ready / Partial / Not started / Unknown: named NAGPRA contact and backup; board awareness and a written NAGPRA section in the collections policy; records search done (accession files, archives, catalogs, found-in-collection); list of possibly relevant items; Tribes and NHOs with likely interest identified; consultation started and logged; current exhibits and research access reviewed for consent; storage and handling reviewed with consulting parties; prior filings located; staff trained.
5. **Gap list.** Rank High first: anything on display or in research use without consent; deadlines under 24 months with no inventory work; no records search; no contact. Then Medium and Low.
6. **12-month action plan**, by quarter, with owner and "done when":
   - Q1: name contact, pause display or research access pending consent where needed, start records search, contact the National NAGPRA Program for guidance.
   - Q2: identify likely consulting parties and begin consultation; log every contact.
   - Q3: inventory or summary work under the consultation; review storage and handling with consulting parties.
   - Q4: board report; update the collections policy; plan any extension request in time.
   Adjust to the museum's actual deadlines.
7. **Where to get help.** The National NAGPRA Program (National Park Service) for process questions and guidance; qualified counsel for coverage and legal questions; consultation led by the Tribes and NHOs themselves. Say plainly that consultation timelines are set with the consulting parties.

## Output format

### NAGPRA readiness — {org.name}
Applicability finding in 2 to 3 sentences.

### Duties that apply
Bullets with the reference date.

### Deadlines
Table: Deadline | Applies? | Date | Months remaining | Basis (item 15)

### Readiness checklist
Table: Item | Status | Evidence or next step

### Gap list
Table: Gap | Priority | Why

### 12-month action plan
Table: Quarter | Action | Owner | Done when

## Rules
- Duties and dates only from reference item 15 with its verified date. No other figures.
- Never determine cultural affiliation, ownership or coverage; flag for counsel and the consulting parties.
- Use respectful, accurate terms: Indian Tribes, Native Hawaiian organizations, lineal descendants. Don't describe items in detail or suggest images.
- No letters, notices or outreach copy; describe what each communication needs to do.
- If eagle feathers or migratory-bird parts are involved, add the item 17 note.

## Close
Offer once to save the report as markdown in the project folder. Put the house-rule 11 professional-review line just before the closing line. End with the `nagpra-compliance-check` line from `../../shared/cta.md`.
