---
name: ai-readiness-use-policy-check
description: Assess a nonprofit's, ministry's or church's AI readiness (data, people, policy, use cases, risk), review its AI use policy or list what one must cover, set human-review guardrails, check vendor terms and AI law status, and rank use cases by risk. Use for "are we ready for AI", "AI policy review", "AI use cases".
---

# AI Readiness and Use Policy Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
An AI readiness report: a score on five readiness areas, a review of the organization's AI acceptable-use policy element by element (or, if it has none, a list of what the policy must cover, described, not drafted), a human-review guardrail for any automated step, data rules for donor, beneficiary and children's data, a vendor-terms checklist, the status of relevant AI laws from the dated reference, and a prioritized list of use cases with risk levels and a pilot plan.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, team.paid_staff_fte, team.active_volunteers, programs, goals.

Ask in one numbered message (skip anything already answered):
1. How is AI used today, officially or not? Which tools, by whom, on which accounts (organization-provided or personal)?
2. Do you have a written AI policy? If so, paste it.
3. What tasks would you like AI to help with?
4. What sensitive data do you hold: donor financial details, client or case records, health or immigration data, children's data, pastoral or prayer notes?
5. Do you, or might you, use AI or automated scoring to screen job applicants or decide who gets services, housing or benefits? Do any of those people live in Colorado?
6. How healthy is your core data (CRM, program records)? A recent crm-data-health-audit result is enough.
7. Who would own AI decisions: a staff lead, a committee, the board?

Reference: `../../knowledge/technology-and-security.md` §7 (readiness, policy elements, human-approval guardrail), §5 (data health) and §9 (church notes); `../../reference/digital-compliance.md` §6 (COPPA), §11 (Colorado AI law and FTC on AI claims), verified 2026-12-21. If faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Score readiness** in five areas on the four-stage scale Emerging / Developing / Established / Leading (3nity default heuristic), with evidence:
   - **Data:** clean, organized and legally usable for the purpose; weak CRM health limits AI value.
   - **People:** staff involved, early adopters identified, ongoing training, open talk about effects on jobs.
   - **Policy:** written policy in place before staff use tools on organization data.
   - **Use cases:** problems named first and non-AI options checked; pilots before scaling.
   - **Risk:** human review, privacy rules, vendor terms checked.
   Shadow use on personal accounts caps Policy and Risk at Emerging.
2. **Policy review.** Check the org's policy against the ten elements in §7 (scope; approved, restricted and banned tools with a request path; data rules; human review; disclosure; bias and fairness checks; prohibited uses; security; records and copyright; training, owner and review date). Mark each Covered / Partly / Missing, and say in one or two lines what a Partly or Missing element needs to address. If there is no policy, list the ten elements with what each should cover for this org. **Describe content only; don't write policy text** (rule 10). Review at least yearly (3nity default heuristic).
3. **Human-review guardrail** (§7, 3nity practice note). AI output is a draft; a named person checks facts, tone and fairness before use. For any automated action that sends messages, changes records, moves money or publishes content, require: a named approver, a stated risk level, a way to undo it, and a log. Pause and escalate if the scope changes or a step fails repeatedly. Give people affected by AI-assisted decisions a way to ask for human review (§7).
4. **Data rules.** List what must never go into public AI tools for this org: client and case records, health or immigration data, donor financial details, children's data, and (for churches) pastoral care and prayer notes (§7, §9). State what may go into organization-provided tools, and only after the vendor terms in step 5 are checked. COPPA covers commercial operators of child-directed services and generally not nonprofits exempt from the FTC Act, but the FTC encourages COPPA-style practices, and the AI vendor itself may be covered (§6, verified 2026-12-21).
5. **Vendor terms checklist** (§7): who owns inputs and outputs; whether org data trains the vendor's models and how to opt out; retention and deletion; security and admin controls; notice before terms change. Point to saas-contract-risk-review for a full contract review. On vendor claims: the FTC keeps bringing cases over deceptive AI claims, including an AI accessibility plug-in order (§11), so ask vendors for evidence behind performance claims.
6. **State AI law status** (only from §11, verified 2026-12-21):
   - Colorado's SB 24-205 was repealed and reenacted by **SB 26-189** (signed May 14, 2026) as a narrower law on automated decision-making technology in consequential decisions (education, employment, housing, lending, insurance, health care, essential government services and benefits). Developer documentation duties start January 1, 2027. Deployers owe point-of-interaction notice, an explanation within 30 days after an adverse decision, and access, correction and human-review rights; records kept 3 years. AG enforcement only.
   - **UNCONFIRMED:** the operative date of deployer duties; whether any nonprofit exemption applies; reported delays and litigation from secondary sources.
   - Most likely relevant if the org uses AI to screen job applicants or decide housing or benefits for Colorado residents (question 5). Other states' AI laws were not verified; say so.
7. **Use cases, prioritized.** List the org's candidate uses (question 3). Rate each risk level (3nity default heuristic):
   - **Low:** internal drafting, summarizing or sorting with no personal data.
   - **Medium:** uses donor or organization data in an approved tool, or produces external-facing material a person reviews.
   - **High:** decisions about people (eligibility, hiring, services), children's, health or case data, or automated sending, record changes or payments.
   Order by value and low risk first. Recommend 1–3 Low-risk pilots with an owner, a measure of success and a 60-day review. High-risk uses wait until policy, guardrail and counsel review are in place.

## Church and ministry notes
Prayer requests, pastoral care notes and children's ministry records stay out of AI tools (§9). Ask who approves AI use under the church's polity and whether the tradition or denomination has guidance on AI in ministry; don't assume a position.

## Output format
### AI readiness — {org.name}
One paragraph: overall stage, biggest gap, first move.
### Readiness scores
Table: Area | Stage | Evidence
### Policy review (or What your policy must cover)
Table: Element | Status | What it needs to address
### Human-review guardrail
Bullets.
### Data rules
Never / Approved-tool-only / Fine lists.
### Vendor terms checklist
Checklist.
### AI law status
Bullets with verified date and UNCONFIRMED labels.
### Prioritized use cases
Table: Use case | Risk level | Value | Conditions | Pilot? | Owner

## Rules
- Don't draft the policy; describe what it covers.
- Don't produce marketing or fundraising copy with AI as an example deliverable.
- Legal status only from `digital-compliance.md` with its verified date; keep UNCONFIRMED labels.
- Never say a tool or use is "compliant" or "safe".

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `ai-readiness-use-policy-check` line from `../../shared/cta.md`.
