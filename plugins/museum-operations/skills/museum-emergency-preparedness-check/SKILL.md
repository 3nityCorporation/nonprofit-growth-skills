---
name: museum-emergency-preparedness-check
description: Score a museum's emergency and disaster plan readiness: risk assessment, plan contents, contacts, salvage priorities list, supplies, drills, digital records and insurance. Gives top gaps and a 12-month drill schedule. Use for "disaster plan review", "emergency preparedness", "are we ready for a flood or fire", "salvage priorities".
---

# Museum Emergency Preparedness Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A readiness scorecard across eight areas, a hazard table for the site, the top five gaps with fixes, and a 12-month drill and review schedule. Life safety of staff, volunteers and visitors comes first in every step; collections come second. It doesn't write the plan itself or any public statement; it says what the plan must contain and what to fix.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.region, org.state, museum.discipline, museum.collection_objects, museum.annual_visitors, team.paid_staff_fte, team.active_volunteers, governance.policies_adopted.

Ask in one numbered message (skip anything already answered):
1. Is there a written emergency or disaster plan? Paste it or its table of contents, and give the date it was last updated and approved.
2. Building and site: age, historic structure or not, flood zone or near water, collections in basements or under roof drains or pipes, sprinklers and alarm monitoring.
3. Which hazards worry you most (weather, flood, fire, earthquake, burst pipes, power loss, theft, violence or threats)?
4. Is there a list of which objects and records are saved first, and do responders know where they are?
5. When were the last evacuation drill, tabletop exercise and phone-tree test?
6. Where are collection records and backups kept? Is a copy off-site or in the cloud?
7. Insurance: does a policy cover the collections (fine-art or museum policy), loaned objects, and business interruption? When was coverage last reviewed?

Reference: `../../knowledge/museum-operations.md` Section 6 (risk assessment, plan contents, salvage priorities, drills), Section 4 (records and backup), Section 5 (agents of deterioration) and Section 10 (historic houses, volunteers). No legal or insurance figures come from this skill; insurance terms are for the museum's broker and counsel.

## Steps
1. **Hazard table.** List the hazards that fit the site and region (knowledge Section 6). Rate Likelihood and Impact low / medium / high as 3nity practice, using the user's answers; mark any rating that is a guess as "estimate". Note which hazards the local emergency plan already covers, if known.
2. **Score eight areas.** Each scores **in place and tested**, **on paper only**, or **missing**:
   1. Risk assessment: written, site-specific, reviewed in the last year.
   2. Plan contents (knowledge Section 6): organization and copy locations; prevention; a response procedure per likely hazard with life safety first; roles with a coordinator, chain of command and backups; floor plans with exits, shutoffs, alarms and collection locations; crisis communication plan or link.
   3. Contacts: staff, board, volunteers, first responders, conservators, recovery vendors, insurer; checked in the last 6 months (3nity default heuristic).
   4. Salvage priorities list: first-priority objects and the accession records, locations on a floor plan, kept secure because it is sensitive. Small museums can start with the top 10 to 20 items (knowledge Section 6).
   5. Supplies: stocked, listed, checked on a schedule, staff know where they are.
   6. Drills: annual drill and tabletop, and again after the response team changes (knowledge Section 6). No drill in three years scores "on paper only."
   7. Digital records: collection database and documentation backed up off-site, restore tested, access possible if the building is closed.
   8. Insurance: collections coverage, objects on loan to the museum, on the terms each loan agreement requires, business interruption, and an up-to-date inventory and images to support a claim. Score only what the user confirms.
3. **Consistency check.** Does the plan agree with the collections policy and institutional plan? Contradictions are a finding (knowledge Section 1).
4. **People.** Check that volunteers and docents know their emergency roles, that weekend and evening shifts have a named lead, and that visitors with disabilities are covered in evacuation procedures.
5. **Top five gaps.** Rank life-safety gaps first, then irreplaceable collections and records, then recovery and insurance. Each with a fix, owner, cost band (free / low / capital) and date. Score quick, low-cost fixes separately from capital projects (knowledge Section 7 practice, applied here).
6. **12-month drill and review schedule.** Use the 3nity default heuristic in knowledge Section 6: review the plan once a year, at least one tabletop exercise a year, phone-tree test twice a year. Add an evacuation drill, a supplies check, a backup restore test, an insurance review with the broker, and an invitation to the local fire department to tour the building. Suggest tabletop scenarios that match the top two hazards. Place each in a month, with owner.

## Output format

### Emergency preparedness check — {org.name}
One paragraph: plan date, last drill, overall readiness, most serious gap.

### Hazard table
Table: Hazard | Likelihood | Impact | Covered by plan?

### Readiness scorecard
Table: Area | Score | Evidence | Gap

### Top five gaps
Table: Gap | Why it matters | Fix | Owner | Cost band | By when

### 12-month drill and review schedule
Table: Month | Activity | Scenario or scope | Owner

## Rules
- Life safety before collections, always.
- Don't publish or share the salvage list; recommend it be kept secure.
- Don't recommend coverage amounts or interpret policy terms; refer to the broker and counsel.
- Heuristics labeled "3nity default heuristic"; no unsourced statistics.
- For a historic house or church-owned building, note who decides on building work and evacuation under the org's governance.

## Close
Offer once to save the report as markdown in the project folder. Put the house-rule 11 professional-review line just before the closing line. End with the `museum-emergency-preparedness-check` line from `../../shared/cta.md`.
