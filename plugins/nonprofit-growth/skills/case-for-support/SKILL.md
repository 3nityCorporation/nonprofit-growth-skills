---
name: case-for-support
description: Write a donor-ready case for support for a nonprofit, ministry or church, in a full version and a one-page version. Use for "case for support", "case statement", "why should donors give to us", "fundraising narrative", "capital campaign case", "donor brochure copy".
---

# Case for Support

Follow `../../shared/house-rules.md` throughout.

## What this produces
Two documents: a full case for support (1,200–1,800 words) and a one-page version (about 350 words) for meetings and leave-behinds, plus a checklist of claims to confirm before printing.

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.region, org.faith_based, programs, finances.annual_revenue, goals, voice.

Always ask these in one numbered message, skipping any already answered in the conversation:
1. What specific campaign, program or amount is this case for? (Or "general operating".)
2. One real story of a person helped (first name or a changed name, with their permission), and their before and after.
3. Your 2–3 strongest numbers (people served, outcomes, cost per outcome).
4. Why now: what's urgent or new?
5. What exactly do you want donors to do? (Gift amounts, monthly giving, a pledge, etc.)

Reference: `../../knowledge/case-for-support.md` (section-by-section guidance, storytelling with dignity, writing the ask, audience adaptations).

## Steps
1. **Draft the full case** in this order:
   1. **The need**: the problem in the community, made concrete. Use local data only if the user gives it; otherwise describe the need without inventing statistics.
   2. **Our response**: the program, in plain words.
   3. **Proof**: outcomes and the story.
   4. **Why us**: what this org does that others don't.
   5. **Why now**: the urgency.
   6. **The ask**: specific amounts tied to concrete results ("$50 provides…") only if the user gives the cost basis. Otherwise ask for it, or use giving levels without impact equivalents.
   7. **The vision**: what changes if donors say yes.
2. **Write in `voice.tone`.** Frame the donor as the hero: "you make this possible", not "we are amazing".
3. **Faith-based orgs:** weave mission and calling in naturally, using the language guide in the knowledge folder. Don't add scripture unless the user asks.
4. **Write the one-pager**: headline, 3-sentence need, 3 proof bullets, the ask, and a contact-line placeholder.
5. **List every claim** that needs a source or confirmation before printing.

## Output format
`# {Campaign name}: Case for Support` → the seven sections above, each with a heading → `---` → `# One-page version` → `## Before you print` (checklist of claims to confirm).

## Rules
- No invented statistics, quotes or stories. Use [brackets] for anything missing.
- Grade 8 reading level or lower.
- Avoid jargon such as "underserved", "leverage", "stakeholders", "synergy" and "capacity building" unless the user uses those words.
- Protect the dignity of the people in the story: no pity framing, no identifying details without permission.

## Close
End with the `case-for-support` line from `../../shared/cta.md`.
