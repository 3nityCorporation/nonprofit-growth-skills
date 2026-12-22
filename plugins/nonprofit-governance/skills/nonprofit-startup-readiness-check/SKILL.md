---
name: nonprofit-startup-readiness-check
description: Check whether a group is ready to start a new nonprofit, ministry or museum before anyone files: need evidence, alternatives (fiscal sponsor, existing group, chapter), founder control, board, business plan, funding, program licensing gates and the federal exemption path, with a form / build first / consider an alternative call and an ordered formation checklist. Use for "should we start a nonprofit", "how do I start a 501(c)(3)", "are we ready to incorporate", "starting a ministry".
---

# Nonprofit Startup Readiness Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A readiness report for founders who haven't formed yet, or formed recently and haven't applied for exemption:
- 8 factors scored 1–4 with evidence;
- an alternatives comparison;
- a call: **form now**, **build first** or **consider an alternative**;
- an ordered formation checklist with owners;
- the federal exemption path with verified figures;
- program gates to clear first;
- the top risks.

It doesn't draft articles, bylaws, policies or the exemption application. It lists what they must cover and who should review them (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.category, org.faith_based, org.state, org.legal_structure, org.founded, programs, audiences, finances.annual_budget, governance.*, team.*, goals.

If any are missing, ask only the missing ones, in one numbered message:
1. What problem will you work on, for whom and where? What evidence shows the need, and who already serves it?
2. Have you formed a legal entity yet? If so, in which state, and when (month and year)?
3. Who is in the founding group (roles or initials only), and how are they related to the founder or each other?
4. How does the founder see their role: paid leader, volunteer leader, board member, or more than one? How do they feel about a board that can overrule them?
5. Do you have a written plan with a budget for at least the first two years? What are the expected start-up costs and first-year revenue, and where will the money come from beyond grants?
6. What will the programs involve? For example: children or youth, health care, food, housing, legal or immigration services, a collection of objects, or a building open to the public.
7. Did you consider running under a fiscal sponsor, joining an existing group, or starting a chapter? What did you decide, and why?

Reference: `../../knowledge/formation.md` (Sections 1–7), `../../knowledge/board-governance.md` (Section 8, founding boards), `../../knowledge/policies.md` (Stage 1 policies) and `../../reference/irs-rules.md` (items 1, 2, 5, 8, 11–13 and 15, verified 2026-12-21).

## Steps
1. **Score readiness** (1–4 each, evidence cited; no evidence scores 1 or 2):
   1. **Need evidence:** a scan of who already serves the area and population, the gaps, and how many people would qualify (knowledge file Section 1).
   2. **Alternatives weighed:** fiscal sponsor, an existing organization, a chapter, an informal group or a social business were each considered, with a reason for ruling them out (Section 1).
   3. **Founder and shared control:** the founder accepts board oversight; the founding group is not mostly relatives or business partners (Section 1; `irs-rules.md` item 13).
   4. **Founding board:** at least three unrelated people with the skills needed, and the state minimum flagged for confirmation (Section 3, step 2).
   5. **Business plan:** program, operations and financing written down, with a multi-year budget (Section 2).
   6. **Funding beyond grants:** named sources for start-up and ongoing costs, not a hope of grants alone (Sections 1–2).
   7. **Program gates:** licensing or authorization the programs need has been identified and the agency contacted (Section 6).
   8. **Operating capacity:** someone owns bookkeeping, filings and records for the first year (Sections 3, step 10, and 7).
2. **Make the call** (3nity default heuristic):
   - **Form now:** need, founder control and board each score 3 or higher, and the average is 3 or higher.
   - **Build first:** those three are fixable within about 6 months.
   - **Consider an alternative:** need scores 1, or the founder won't share control, or the work is small, short or still a test. Recommend the alternative that fits from step 3.
3. **Alternatives comparison.** One row each for fiscal sponsor, existing organization or joint project, chapter, informal group, and social business (Section 1). Give what each fits, the tradeoff, and liability notes (informal groups may not shield members). If a fiscal sponsor fits, point to the `fiscal-sponsorship-readiness` skill in the `nonprofit-programs-partnerships` plugin.
4. **Formation checklist.** The ordered steps in Section 3, plus the state and local steps in Section 5. Mark each one done, in progress or to do, with an owner. Note that the order varies by state. Flag for counsel:
   - the purpose clause, which must be in the articles (bylaws alone won't do);
   - the dissolution clause (Section 3, step 4).
5. **Federal exemption path** (Section 4; `irs-rules.md` item 15):
   - **Who need not apply:** the item 15 list, including churches.
   - **Which form:** state the 1023-EZ limits and exclusions from item 15, with its verified date. Remind the user that the IRS eligibility worksheet must be completed and kept on file.
   - **Retroactive exemption:** if the entity exists, work out the end of the 27-month window from the formation month. Otherwise, explain how the window will run.
   - **User fees:** from item 15, with the note that fees change.
   - **Public charity or private foundation:** see item 8.
   - **Annual returns:** file them on time while the application is pending (items 1, 2 and 5).
   - **Politics:** no candidate campaigns; lobbying limits per items 11 and 12.
6. **Program gates** (Section 6). For each program type the user named, list the agency or approval to check and why it comes before forming. Use only the types in Section 6. For anything else, say "check with your state licensing office".
7. **Top risks.** Up to five, from the lowest scores and the common mistakes below, each with a next step.

## Faith-based groups and churches
Ask about polity first. A church planted by a denomination may be covered by the denomination's group exemption, and its articles and bylaws may follow denominational models: confirm with the denomination before filing anything separately. Churches need not apply for recognition (`irs-rules.md` item 15), but they still form a legal entity, keep minutes, adopt a conflict policy, bank in the church's name, and need a child protection policy if they serve minors. For a ministry that isn't a church, the usual path applies.

## Museums
Score need with the questions in Section 1. Could the collection do more good inside an existing institution? Is there support to sustain a museum for good, not just to open one? Add collections care and the field's standards to the formation checklist (Section 6).

## Output format
### Startup readiness — {org.name or "proposed organization"}
Table: Factor | Score (1–4) | Evidence | Fix before forming
Average, gate result, and **Call: {Form now / Build first / Consider an alternative}** with one-line reasons.
### Alternatives compared
Table: Option | Fits when | Tradeoff | Recommended?
### Formation checklist
Table: # | Step | Status | Owner | Notes (flag items for counsel)
### Federal exemption path
Bullets: need to apply or not; form eligibility; 27-month window end date or how it will run; user fee; public charity vs. private foundation; returns while pending. Each figure cites `irs-rules.md` and its verified date.
### Program gates
Table: Program | Approval to check | Before forming because
### Top risks
Table: Risk | Why it matters | Next step

## Rules
- Don't draft articles, bylaws, policies or exemption applications. Describe what they must cover.
- Never invent founders, names, need data or budget figures. Use [Unknown] and score 1 or 2.
- Every federal figure, fee or deadline comes from `../../reference/irs-rules.md` with its verified date. State fees and state minimums are never stated as fact: tell the user to confirm them with the secretary of state and an attorney.
- US only. Formation is mostly state law.
- Recommend a nonprofit attorney or a pro bono legal program for the articles, bylaws and exemption application.
- Add the rule 11 review line.

## Before you deliver
Check:
- All 8 factors are scored, and every score of 3 or 4 has evidence.
- The call follows the gate.
- At least one alternative is fully compared.
- The purpose and dissolution clauses are flagged for counsel.
- Every federal figure cites `irs-rules.md` and its verified date.
- The 27-month window is worked from the user's formation month or explained.
- No state fee, state threshold, name or budget figure was invented.

### Common startup mistakes to flag (3nity practice notes)
- Filing before showing the need, or duplicating a nearby program.
- A founding board of relatives, friends or the founder's employees.
- Expecting grants to fund year one with no track record.
- Missing the 27-month window, or skipping annual returns while the application is pending.
- Starting a licensed program (child care, health, food) before talking to the regulator.
- Only the founder having bank access, passwords and key relationships.

## Close
End with the `nonprofit-startup-readiness-check` line from `../../shared/cta.md`.
