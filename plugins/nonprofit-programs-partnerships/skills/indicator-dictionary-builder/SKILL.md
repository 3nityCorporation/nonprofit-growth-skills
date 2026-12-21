---
name: indicator-dictionary-builder
description: Build an indicator dictionary for a nonprofit, ministry, church or museum program: definition, formula, data source, collection method, frequency, owner, baseline, org-set target, disaggregation with privacy cautions, and data-quality checks for each indicator. Use for "indicator dictionary", "define our metrics", "KPI definitions for programs", "how do we count outcomes".
---

# Indicator Dictionary Builder

Follow `../../shared/house-rules.md` throughout.

## What this produces
A dictionary with one entry per indicator, written so two staff members would count the same thing the same way, plus a quality review of the set (too many, too vague, outputs posing as outcomes) and a short list of decisions the org still has to make. Targets and baselines come from the org; this skill never sets them.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, programs (name, description, people_served_per_year, outcome_metric), team.paid_staff_fte, digital (any CRM or database noted).

Ask only what's missing, in one numbered message:
1. Which program, and what outcomes or indicators do you have now? (Paste a logic model or list if you have one.)
2. For each, what data do you already collect, with what tool, and where is it stored?
3. Who enters the data and who reviews it?
4. Do you have a baseline (a starting value) for any indicator? What targets, if any, has leadership set, and by when?
5. Which groups do you need to report on separately (site, age band, program track, funder-required categories)? How many participants are in the smallest group?
6. Does any data involve minors, health, immigration, justice involvement or other sensitive status?

Reference: `../../knowledge/program-evaluation.md` Sections 3 (outputs vs. outcomes), 4 (the field list, SMART, validity and reliability, reuse, number of indicators), 7 (response rates), 8 (data quality, sampling, secure storage) and 9 (anonymous vs. confidential, minors).

## Steps
1. **Confirm the outcome each indicator serves.** Each entry links to one outcome. If an item is an output (a count of activity), keep it but label it "output" (Section 3).
2. **Write each entry** using the Section 4 field list:
   - **Name** and **definition**: exactly what is counted, who is included and excluded, and the time window.
   - **Formula**: numerator ÷ denominator × 100 for rates, with both parts defined. Example structure: "participants who [observable change] at exit ÷ participants who completed [program] in the period". Mark anything the org hasn't said as [to define].
   - **Data source** and **collection method/tool**; who collects it.
   - **Frequency and timing** (intake, exit, 90-day follow-up, annually).
   - **Owner** and **storage location**.
   - **Baseline**: the org's value, or "set in first cycle" with the date (Section 4).
   - **Target**: the org's figure and date, or "[target, set by leadership after baseline]". Never propose a number.
   - **Disaggregation** with a privacy caution (step 3).
   - **Data-quality checks** (step 4).
   - **Known limits** of the measure.
3. **Privacy cautions on disaggregation.** For each breakdown, note:
   - small groups can identify people; set a minimum group size before reporting and suppress or combine below it. Suggest 10 as a starting point (3nity default heuristic; the org decides);
   - sensitive categories (health, immigration, gender identity, justice involvement, faith practice) are collected only if needed, voluntarily, with a "prefer not to say" option;
   - longitudinal tracking with an ID makes data confidential, not anonymous; say so honestly (Section 9).
4. **Data-quality checks** for each indicator (Section 8): written definition used by all collectors; completeness (missing fields, late entries) reviewed on a schedule; duplicate check; range check (impossible values); a periodic spot-check of a sample against source records; response rate reported for survey-based indicators (Section 7).
5. **Review the set** (Section 4): SMART test; validity (does it capture what it claims?) and reliability (same result across time and collectors); more than one indicator where an outcome needs both implementation and effect; three to five outcome indicators per program at early stages (3nity default heuristic). Flag overlaps and items to cut.
6. **List open decisions**: targets to set, definitions to agree, tools to build (point to `outcome-survey-designer` for survey items), owners to name.

## Output format
### Indicator dictionary — {program name}, {org.name}
One short paragraph: number of indicators (outcome vs. output) and the main gaps.
### Entries
One block per indicator, as a two-column table: Field | Entry (fields in the order of step 2).
### Summary table
Table: Indicator | Outcome | Type (outcome/output) | Frequency | Owner | Baseline | Target
### Set review
Bullets: cut, merge, sharpen.
### Open decisions
Numbered, each with a suggested owner.

## Rules
- Never invent baselines, targets or counts; use [placeholders].
- Disaggregation is always paired with a privacy caution.
- Definitions must be specific enough that two collectors would count the same way.

## Close
End with the `indicator-dictionary-builder` line from `../../shared/cta.md`.
