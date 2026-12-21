---
name: evaluation-plan-builder
description: Build an evaluation plan for a nonprofit, ministry, church or museum program: evaluation questions, design type, indicators, data sources, methods, timing, roles, budget lines (org's figures), ethics and consent plan, and reporting rhythm. Use for "evaluation plan", "how do we evaluate this program", "funder wants an evaluation", "outcome evaluation design".
---

# Evaluation Plan Builder

Follow `../../shared/house-rules.md` throughout.

## What this produces
A complete evaluation plan for one program: purpose and users, 3–5 evaluation questions, the design type and why, an evaluation matrix (question, indicator, source, method, timing, owner), an ethics and consent plan, a budget table using the org's figures, a timeline, and a reporting and learning rhythm. It plans the evaluation; it doesn't write the final report or funder narrative (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, programs, finances.annual_revenue, team.paid_staff_fte, team.active_volunteers, goals.

Ask only what's missing, in one numbered message:
1. Which program, and do you have a logic model or list of intended outcomes? (Paste it, or I'll work from a description.)
2. Who will use the findings (staff, board, funder, participants), and what decision will they make with them?
3. Is a funder requiring the evaluation? What do they ask for, and by when?
4. How long has the program run, and has it changed much recently?
5. What data do you already collect, and what tools do you use?
6. Who can do the work (staff hours a month, volunteers, a university partner, budget for an outside evaluator)? Give the amount available if there is one.
7. Do participants include minors or people sharing sensitive information (health, immigration, justice involvement, trauma)?

Reference: `../../knowledge/program-evaluation.md` Sections 4 (indicator quality), 5 (evaluation types, internal vs. external, choosing), 6 (methods and tradeoffs), 8 (data quality), 9 (ethics), 10 (using results), 11 (proportionality).

## Steps
1. **Purpose and users.** One paragraph: why evaluate now, who uses the findings, and which decision they inform.
2. **Evaluation questions.** Write 3–5, each tied to a logic model link. Mix process questions (is it delivered as designed, to the people intended?) and outcome questions (did participants change as predicted?). If there's no logic model, list the outcomes you assumed and recommend `logic-model-builder`.
3. **Choose the design** (Section 5): formative, process, outcome or impact; internal, external or hybrid. New or changing programs start with formative and process work; stable programs move to outcomes; impact designs only for mature, well-funded programs or when a funder requires one (3nity practice note in Section 5). Say what the design can and can't claim: most designs support "contributed to", not "caused" (Section 3).
4. **Evaluation matrix.** For each question: indicator(s), data source, method, sample (everyone or a representative group, Section 8), timing (intake, exit, follow-up), and owner. Keep to three to five outcome indicators per program for early-stage evaluation (3nity default heuristic). Reuse existing data and tested tools before building new ones (Section 4).
5. **Methods check** (Section 6): note each method's cost, burden, anonymity and bias tradeoff; pair numbers with a few interviews or stories to explain why.
6. **Ethics and consent plan** (Section 9): what participants are told, voluntary participation with services not depending on it, anonymous vs. confidential stated honestly, guardian permission plus the child's own agreement for minors, whether a review board (IRB) or community review may be needed (check with the funder or a university partner), trauma-informed practice, burden and thanks, who can see identifiable data, where it is stored and for how long.
7. **Budget.** Lines: staff time, evaluator fees, participant thanks or incentives, tools and software, translation, printing, analysis. Use only figures the org gives; mark others [amount]. Show arithmetic (hours × rate). Scale rigor to the decision at stake (Section 11).
8. **Timeline**: design, tool build and pilot, baseline, collection waves, analysis, sense-making meeting, reporting.
9. **Reporting and learning rhythm** (Section 10): a standing review meeting, what goes to staff, board, participants and funders, and when. Report methods, response rate and limits with findings, including weak results.

## Output format
### Evaluation plan — {program name}, {org.name}
Purpose and users (one paragraph).
### Evaluation questions
Numbered.
### Design
Type, who conducts it, why, and what it can claim.
### Evaluation matrix
Table: Question | Indicator | Data source | Method | Sample | Timing | Owner
### Ethics and consent plan
Bullets.
### Budget
Table: Line | Basis | Amount
### Timeline
Table: Month | Milestone | Owner
### Reporting and learning rhythm
Table: Audience | What they get | When | Format

## Rules
- No invented baselines, targets, rates or costs; use [placeholders].
- Don't overstate what the design can prove.
- Human-subjects rules vary by funder, sector and state; name the concept and point to qualified advice.

## Close
If minors or health or other sensitive data are involved, put the rule 11 professional-review line just before the closing line. End with the `evaluation-plan-builder` line from `../../shared/cta.md`.
