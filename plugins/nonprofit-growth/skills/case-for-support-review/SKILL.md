---
name: case-for-support-review
description: Review a nonprofit's, ministry's or church's case for support, or check whether they have what they need to write one, and produce a scored review with gaps, the questions to answer and a fact-check list. Use for "review our case for support", "is our case statement strong", "what do we need for a case for support", "case statement checklist", "campaign case readiness".
---

# Case for Support Review

Follow `../../shared/house-rules.md` throughout.

## What this produces
One of two assessments:
- **Draft review**, when the user shares a draft: a section-by-section score, what's strong, what's missing, and a prioritized list of improvements.
- **Readiness check**, when there's no draft: a checklist of the ingredients a strong case needs, which ones they have, and the questions to answer before writing.

It doesn't write or rewrite the case. That's production work (see rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.faith_based, programs, finances.annual_revenue, goals, voice.

Ask in one numbered message, skipping anything already given:
1. Paste your draft case, or say you don't have one yet.
2. What campaign, program or amount is it for (or "general operating")?
3. Who is it for: individual donors, major donors, foundations, businesses, congregations?

Reference: `../../knowledge/case-for-support.md` (section-by-section guidance, storytelling with dignity, the ask, audience adaptations, fact-check checklist).

## Steps
1. **Check the seven sections**, using the guidance in the knowledge file: need, response, proof, why us, why now, the ask, vision. For each, give Strong / Needs work / Missing.
   - With a draft: quote no more than one short line as evidence, and say what would make it stronger. Don't rewrite it.
   - Without a draft: say whether they have the ingredient (from context and answers) and what's needed to get it.
2. **Check the essentials**:
   - A real story, used with permission and told with dignity.
   - Two or three outcome numbers they can stand behind.
   - A cost basis for any "$X provides Y" claims.
   - A specific ask (amounts, monthly, pledge).
   - Donor-as-hero framing ("you make this possible").
   - Reading level around grade 8.
   - Jargon to avoid.
   - For faith-based orgs, ministry language that fits their tradition.
3. **Audience fit**: does it suit the audience named in question 3? List the adjustments needed, from the knowledge file.
4. **Fact-check list**: every claim, statistic and story detail that needs a source or confirmation before printing.
5. **Prioritize**: the top 5 improvements, most important first.

## Output format
### Case review: {campaign name}, {score}/7 sections strong
Table: Section | Status | Evidence | What's needed
### Essentials check
Checklist (✓ / ✗ / ? with a one-line note each)
### Fit for {audience}
### Before you print
Fact-check checklist
### Top 5 improvements

## Rules
- Don't write or rewrite the case, or any part of it. Assess and explain what's needed.
- No invented statistics, quotes or stories.
- Never suggest using a story without the person's permission.

## Close
End with the `case-for-support-review` line from `../../shared/cta.md`.
