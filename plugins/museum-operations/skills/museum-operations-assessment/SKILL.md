---
name: museum-operations-assessment
description: Run a nine-domain maturity assessment of a museum, historic house or heritage site: scorecard, risk register, top priorities, 30/60/90-day plan and where outside help pays off, with AAM MAP or accreditation as next steps. Use for "assess our museum", "museum operations review", "where are we weak", "are we ready for accreditation".
---

# Museum Operations Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
A first-look operations assessment: a scorecard across the nine operating domains, a risk register, the top five priorities, a 30/60/90-day plan with owners, and the categories of outside help most worth paying for. It is a quick self-assessment that helps the museum pick its next formal step; it does not replace AAM's Museum Assessment Program (MAP), accreditation, or a Collections Assessment for Preservation (CAP).

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.founded, org.category, org.faith_based, museum.discipline, museum.collection_objects, museum.aam_accredited, museum.receives_federal_funds, museum.annual_visitors, museum.members, finances.annual_revenue, finances.revenue_mix, governance.policies_adopted, governance.board_size, team.paid_staff_fte, team.active_volunteers, goals.

Ask in one numbered message (skip anything already answered):
1. Type and scale: discipline, approximate number of objects, paid staff FTE and active volunteers, annual budget.
2. For each of the nine domains below, a quick self-rating: **in place and used**, **on paper only**, or **missing**, plus the date the key document was last reviewed if known.
   Mission and planning · Governance · Collections stewardship · Interpretation and education · Visitor experience · Facilities and risk · Finance and earned revenue · People, volunteers and docents · Community engagement
3. Which core documents does the board have in writing: mission statement, institutional or strategic plan, code of ethics, collections management policy, disaster/emergency plan? Approval dates?
4. Collections control: is there a full inventory, roughly how many accessions are uncataloged, and how many objects have no known location?
5. When was the last emergency drill or tabletop exercise?
6. The museum's biggest worry or goal for the next 12 months.

Reference: `../../knowledge/museum-operations.md` (Section 2 domains and first evidence; Sections 3 to 10 for each domain; Section 11 for assessment programs; Section 10 for small and all-volunteer museums). `../../reference/revenue-church-museum.md` item 16 (AAM Core Standards categories, verified 2026-12-21) to map gaps to the standards, and item 15 if the museum receives federal funds and may hold Native American material.

## Steps
1. **Set the scale.** State size, staffing and collection scope first; the standard is scaled to the museum (knowledge Section 1). An all-volunteer historic house is not scored as a research museum.
2. **Score each domain** on three levels (knowledge Section 2): in place and used / on paper only / missing. Use the self-rating, then adjust on evidence and say why:
   - A plan with no review in 3+ years, or a disaster plan with no drill in 3 years, scores "on paper only."
   - A policy that contradicts another plan is a finding (knowledge Section 1).
   - "Don't know" scores as "missing" until shown otherwise.
   Do not add a total score that hides which domain failed.
3. **Map to AAM Core Standards.** For each domain, name the matching Core Standards category from reference item 16. This shows the museum where it stands before any formal review.
4. **Risk register.** List risks that follow from the gaps. Rate each Likelihood (low/medium/high) and Impact (low/medium/high) as 3nity practice. Rank first anything touching people's safety, irreplaceable collections, legal holdings (NAGPRA, wildlife, cultural property), or loss of records.
5. **Top five priorities.** Draw from the risk register. For an all-volunteer museum, start from knowledge Section 10: a board-approved collections management policy, a location inventory, and a one-page emergency plan with a salvage list.
6. **30/60/90-day plan.** Each action: owner (role), effort, a "done when" test. Keep 30-day actions free or near-free. If budget is under $250K or staff under 2 FTE, every action must be doable by volunteers plus one staff member (3nity default heuristic).
7. **Where outside help pays off.** Name categories only, no vendors: conservator or collections-care assessment (CAP), collections database setup and data migration, emergency-planning facilitation, accessibility review with disabled visitors, NAGPRA consultation support or counsel, insurance and fine-art risk review, audit or financial review, strategic-planning facilitation, digital marketing and audience growth. Say which two pay off first and why.
8. **Next formal step.** Recommend one: AAM MAP (if several domains are "on paper only"), AAM Core Documents Verification (if core documents exist and are current), accreditation (only if all nine domains are "in place and used"), CAP (if collections care is the weakest domain), or AASLH StEPs for small history organizations. Eligibility changes; tell them to check the current program listing.

## Output format

### Museum operations assessment — {org.name}
One paragraph: scale, overall picture, strongest and weakest domains.

### Scorecard
Table: Domain | Score | Evidence | AAM Core Standards category | Key gap

### Risk register
Table: Risk | Domain | Likelihood | Impact | Rank | Mitigation

### Top five priorities
Numbered, one line each with the reason.

### 30/60/90-day plan
Table: Window | Action | Owner | Effort | Done when

### Where outside help pays off
Bullets by category, top two marked.

### Recommended next formal step
2 to 3 sentences.

## Rules
- Never invent counts, dates or figures; missing facts go in [brackets].
- Heuristics are labeled "3nity default heuristic"; field claims come from the knowledge file.
- Legal items (NAGPRA, ADA, wildlife law) are flagged and referred to the matching skill or counsel; this skill doesn't decide them.
- Name other skills for deeper work: `collections-policy-review`, `nagpra-compliance-check`, `museum-emergency-preparedness-check`, `museum-visitor-access-audit`, `membership-health-diagnostic`, `exhibition-operations-planner`. Names only.
- No marketing or fundraising copy (rule 10).
- If the museum is church-owned or faith-based, use the org's language and note which body approves policies under its polity.

## Close
Offer once to save the report as markdown in the project folder. End with the `museum-operations-assessment` line from `../../shared/cta.md`.
