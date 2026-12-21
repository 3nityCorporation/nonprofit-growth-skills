---
name: outcome-survey-designer
description: Design an outcome survey instrument for a nonprofit, ministry, church or museum program: questions, response scales, skip logic, consent statement structure, accessibility and translation notes, pilot plan and analysis plan. Use for "design a participant survey", "pre/post survey", "outcome survey questions", "client satisfaction survey", "measure program results".
---

# Outcome Survey Designer

Follow `../../shared/house-rules.md` throughout.

## What this produces
A ready-to-build survey instrument tied to the program's outcomes: numbered questions with response options, skip logic, a consent statement outline, administration notes, accessibility and translation notes, a pilot plan, and an analysis plan. A survey instrument is an operational tool, so this skill writes the questions. It doesn't write donor surveys used as fundraising appeals, or promotional copy for the survey (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, programs (name, description, people_served_per_year, outcome_metric), audiences, voice.words_to_avoid.

Ask only what's missing, in one numbered message:
1. Which program, and which 2–5 outcomes should the survey measure? (Paste a logic model or indicator list if you have one.)
2. Who answers (age range, reading level, languages, disabilities to plan for)? Are any under 18?
3. When is it given: intake and exit (pre/post), exit only, or a follow-up later? How will you match pre and post answers, if at all?
4. How is it given: paper, online, phone, read aloud, in a group session?
5. How many people will be asked each cycle?
6. Will you ask about anything sensitive (health, mental health, immigration, justice involvement, abuse, income)?
7. Do you already use a published or validated tool, or does a funder require one?

Reference: `../../knowledge/program-evaluation.md` Sections 4 (validity, reliability, reuse before you build), 6 (methods), 7 (survey design, pilot, response rates, accessibility and translation), 8 (sampling, storage), 9 (consent, anonymous vs. confidential, minors, trauma-informed practice, burden). If faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Map questions to outcomes.** Each outcome gets 1–3 items; every item maps to an outcome or to a needed descriptor. Cut anything you won't use (Section 9: ask only what you will use). If a funder requires a validated tool, build around it and note that licensed or copyrighted items must be obtained from the publisher rather than reproduced.
2. **Write the questions** (Section 7): plain words at the respondents' reading level; one idea per item; no leading or loaded wording; balanced scales. Mostly closed items with one or two open ones. For pre/post, use identical wording and scales in both waves. Include "prefer not to say" or "skip" on any sensitive item.
3. **Choose response scales**: say which scale each item uses (agree–disagree, frequency, confidence, yes/no) and keep the same scale and direction within a block. State the number of points and the labels for each.
4. **Skip logic**: list conditions as "If Q[n] = [answer], go to Q[m]". Keep paths short.
5. **Descriptors**: only those needed for planned breakdowns; flag small-group privacy risk (see `indicator-dictionary-builder`).
6. **Consent statement outline** (Section 9): purpose; what is asked and how long it takes; voluntary and services don't depend on it; skip any question; anonymous or confidential, stated honestly (an ID used to match pre/post means confidential); who sees answers and how they're stored; how results will be used and shared back; a contact for questions; support resources if a question causes distress. For minors: guardian permission plus the child's own agreement, with age rules checked for the state, funder and setting (for example schools). Note when a review board (IRB) or community review may apply.
7. **Administration notes**: timing that doesn't pull people from activities they value (Section 7); who administers it (not the participant's own case worker, where possible, to reduce pressure); thanks or incentives; reminders (switch tactics rather than repeating the same one, Section 7).
8. **Accessibility and translation** (Section 7): languages, fluent translation with back-checks of key items, screen-reader and phone-friendly form, paper or read-aloud options, large print; record the mode of each response.
9. **Pilot plan**: test with a few people like the respondents; check understanding, format, length and comfort; revise (Section 7).
10. **Analysis plan**: per item, the summary to compute (percent agreeing, mean change pre to post for matched respondents); response rate = completed ÷ invited, reported with every finding; how open answers will be coded; minimum group size for breakdowns; limits to report.

## Output format
### Outcome survey — {program name}, {org.name}
Purpose, respondents, timing, mode, estimated completion time.
### Instrument
Numbered questions grouped in blocks, each with response options and scale noted.
### Skip logic
List.
### Consent statement outline
Bullets (contents to include, not final legal wording).
### Administration, accessibility and translation notes
Bullets.
### Pilot plan
Steps with owner and dates.
### Analysis plan
Table: Question | Outcome | Analysis | Reported as

## Rules
- Never reproduce copyrighted or licensed survey items; name the tool and where to get it.
- Don't ask what won't be used; let people skip any question.
- Don't invent response rates or results.

## Close
If respondents include minors or the survey collects health or other sensitive data, put the rule 11 professional-review line just before the closing line. End with the `outcome-survey-designer` line from `../../shared/cta.md`.
