---
name: logic-model-builder
description: Build a one-page logic model for one nonprofit, ministry, church or museum program (inputs, activities, outputs, short-, mid- and long-term outcomes, assumptions, external factors) from the org's own facts, flag missing links, and optionally draft a theory-of-change statement. Use for "logic model", "theory of change", "map our program outcomes".
---

# Logic Model Builder

Follow `../../shared/house-rules.md` throughout.

## What this produces
A logic model table for one program, built only from what the organization tells you, with a link check that flags gaps and leaps, a list of assumptions and external factors, and (if asked) a short theory-of-change statement written as a structural summary in the org's own words. It is a planning tool, not proof the program works, and not marketing copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.mission, programs (name, description, people_served_per_year, outcome_metric), finances.annual_revenue, team.paid_staff_fte, team.active_volunteers.

Ask only what's missing, in one numbered message:
1. Which program? Describe what happens in it, step by step, as a participant would experience it.
2. Who is it for (eligibility, age, setting), and how many take part each year?
3. What resources does it use: staff and volunteer time, funding sources, space, partners, materials?
4. What changes do you hope to see for participants soon after, within a year or two, and in the long run?
5. Why do you believe the activities lead to those changes? What has to be true for it to work?
6. What outside conditions could help or block results (policy, economy, other services, family situation)?
7. Do you want a theory-of-change statement as well?

Reference: `../../knowledge/program-evaluation.md` Sections 2 (theory of change vs. logic model, assumptions, complex programs, faith-aware note) and 3 (outputs vs. outcomes vs. impact, attribution vs. contribution). If faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Sort the facts into columns** (Section 2): inputs, activities, outputs, short-term outcomes (knowledge, attitudes, skills), mid-term outcomes (behavior, practice), long-term outcomes (condition or status) (Section 3). Use the org's own words. Put any number the org didn't give in [brackets].
2. **Separate outputs from outcomes.** Outputs are what the program does and whom it reaches (sessions, people served). Outcomes are changes for participants. Move misfiled items and say so (Section 3).
3. **Add an optional "impact" column** only if the org names a community- or system-level aim; mark it "contribution, not attribution" (Section 3).
4. **Check every link.** Read across each row: does this input make this activity possible; does this activity produce this output; could this output plausibly lead to this outcome? Flag:
   - **Missing link**: an outcome with no activity feeding it, or an activity tied to no outcome.
   - **Leap**: a jump from output straight to a long-term condition with no short- or mid-term step.
   - **Dose question**: an outcome that seems large for the time or intensity the program offers. Ask; don't decide.
   - **Unmeasurable**: an outcome too vague to observe; suggest the observable sign for later work in `indicator-dictionary-builder`.
5. **List assumptions** (what must hold for the links to work) and **external factors** (what is outside the program's control). These are what an evaluation tests (Section 2).
6. **Complex programs**: if there are several sites or components, propose linked sub-models tied to one overall model (Section 2), and build the one the user picks first.
7. **Theory-of-change statement** (if asked): 3–5 sentences, structured "If [activities] for [participants], then [short-term], leading to [mid-term], contributing to [long-term], because [assumptions]." Use only the org's own wording and facts. It summarizes the structure; it isn't a tagline or donor message.
8. **Questions to resolve**: list what the org should confirm before using the model.

## Faith-based organizations
Spiritual aims can sit honestly in the long-term column. For outcomes the ministry will track, pair them with observable signs such as participation, relationships, service or stated changes in practice; never score a person's faith (Section 2).

## Output format
### Logic model — {program name}, {org.name}
Table: Inputs | Activities | Outputs | Short-term outcomes | Mid-term outcomes | Long-term outcomes
### Link check
Table: Item | Issue (missing link / leap / dose / unmeasurable) | Suggested fix or question
### Assumptions
Bullets.
### External factors
Bullets.
### Theory-of-change statement
Only if requested.
### Questions to resolve
Numbered.

## Rules
- Every cell comes from the org's facts or is marked [to confirm]. Don't invent activities, outcomes or numbers.
- Don't claim the model shows the program works; it shows the logic to be tested.
- No marketing language in the statement or the model.

## Close
End with the `logic-model-builder` line from `../../shared/cta.md`.
