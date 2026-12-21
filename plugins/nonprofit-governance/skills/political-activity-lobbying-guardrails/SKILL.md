---
name: political-activity-lobbying-guardrails
description: Classify a 501(c)(3)'s or church's planned advocacy, election and lobbying activities: risk table, verified 501(h) comparison, church status on the campaign ban, guardrails and decision log. Use for "can we endorse", "is this lobbying", "501(h) election", "candidate forum", "voter guide", "Johnson Amendment".
---

# Political Activity and Lobbying Guardrails

Follow `../../shared/house-rules.md` throughout.

## What this produces
For each planned activity, a classification (prohibited campaign intervention, direct lobbying, grassroots lobbying, nonpartisan education or voter activity, an excluded activity, or not political), a risk level and the guardrail that applies. Plus a 501(h) election comparison using verified limits, a guardrail checklist for staff and board, and a decision log format. For churches, the exact current status of the campaign ban.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.legal_structure, org.state, governance.policies_adopted, finances.annual_revenue, finances.monthly_operating_expenses.

If any are missing, ask only the missing ones, in one numbered message:
1. List the planned activities: what, who, when (dates relative to any election), which channel, and any candidate, bill or ballot measure involved.
2. Is the organization a 501(c)(3) public charity, a church, a private foundation, or another type (such as a 501(c)(4))?
3. Has it filed Form 5768 to make the 501(h) election?
4. Roughly how much staff time and money goes to lobbying in a year? (Estimates are fine; they will be labeled.)
5. What were total exempt-purpose expenditures last year (needed only for the 501(h) calculation)?

Reference: `../../reference/irs-rules.md` items 11 (lobbying, 501(h) and the substantial part test) and 12 (political campaign intervention, including churches), verified 2026-12-21. Also `../../knowledge/policies.md` (political activity and lobbying policy coverage; church notes).

## Steps
1. **Confirm the entity.** These rules are for 501(c)(3)s. If the org is a 501(c)(4), 501(c)(6) or other type, say the rules differ, that this skill doesn't cover them, and that they should get advice.
2. **Classify each activity** with this decision flow:
   1. Does it support or oppose a candidate for public office, directly or indirectly (endorsement, contribution, statements, use of resources, biased forum or guide)? → **Prohibited campaign intervention.** Absolute ban, no safe harbor (item 12). Risk: High. Guardrail: don't do it.
   2. Is it issue advocacy that could carry a message for or against a candidate? Item 12 says timing near an election and references to voting matter. → **Campaign-intervention risk.** Screen it (step 3).
   3. Does it ask legislators or their staff to support or oppose specific legislation? → **Direct lobbying.**
   4. Does it urge the public to contact legislators about specific legislation? → **Grassroots lobbying.**
   5. Does it fit an exclusion in item 11 (nonpartisan analysis, study or research; technical advice on written request; communications about decisions affecting the org's existence, powers, exempt status or deductibility; certain member communications; routine executive-branch contacts)? → **Excluded from lobbying** (exclusions are defined for the 501(h) test; mark "confirm with counsel" for non-electing orgs). "Examinations of broad social problems" is UNCONFIRMED in the reference; present it that way.
   6. Is it truly nonpartisan voter education, registration or get-out-the-vote? → **Allowed if truly nonpartisan** (item 12). Risk: Medium until the neutrality checks pass.
   7. Otherwise → **Not political activity.**
3. **Campaign-risk screen** (3nity practice screen, built on item 12): Does it name or picture a candidate? Does it express approval or disapproval of a candidate's positions? Is it close to an election? Does it mention voting? Is the issue one that distinguishes candidates in a current race? Was it part of an ongoing series started before the election? Are all candidates treated equally? Any Yes on the first four with No on the last two → High.
4. **Leaders speaking personally.** Allowed in their own capacity, but not at official functions or in official publications (item 12). Add the guardrail: no use of the org's channels, title used for identification only, and a clear personal-capacity statement.
5. **501(h) comparison.** Show the verified table from item 11 (verified 2026-12-21):
   | Exempt-purpose expenditures (EPE) | Lobbying nontaxable amount |
   |---|---|
   | Up to $500K | 20% |
   | $500K to $1M | $100K + 15% of the excess over $500K |
   | $1M to $1.5M | $175K + 10% of the excess over $1M |
   | Over $1.5M | $225K + 5% of the excess over $1.5M |
   Cap $1,000,000. Grassroots limit: 25% of the nontaxable amount. Over the limit: 25% excise tax on the excess. Exemption is at risk only if lobbying normally exceeds 150% of a limit, measured over 4 years. If EPE was given, compute both limits and show the arithmetic. Otherwise leave [EPE] in brackets. Compare with the substantial part test: no numeric safe harbor, judged on all facts and circumstances including volunteer time; excess lobbying can bring loss of exemption plus a 5% tax on the org and on managers who knowingly agreed. Note who can't elect: churches, integrated auxiliaries, members of an affiliated group that includes a church, and private foundations. The election is made by filing Form 5768 any time during the first tax year it should cover, and stays in place until revoked.
6. **Guardrail checklist and decision log.** Build both from the classifications.

## Churches and houses of worship
State all of this plainly, from item 12 (verified 2026-12-21):
- The ban on campaign intervention applies to churches. **The statute has not changed.**
- In 2025, in *National Religious Broadcasters v. Bessent*, the IRS proposed a settlement saying a house of worship's internal, bona fide communications with its congregation on matters of faith, during services or through customary channels, are not prohibited intervention. **The district court did not approve that settlement.** It dismissed the case for lack of jurisdiction on March 31, 2026, and the consent judgment was never entered.
- On April 3, 2026, Treasury and the IRS said they would develop guidance; as of the sources checked none has been issued, and Pub. 1828 (Rev. 8-2015) has not been revised.
- A Fifth Circuit appeal was reported pending; that status is **UNCONFIRMED** from an official source.
- Bottom line: don't tell a church the ban has been lifted. Pastors may speak personally, but not from the pulpit, at official functions or in church publications on behalf of a candidate.
- Churches cannot make the 501(h) election; their lobbying falls under the substantial part test.

## Output format
### Activity risk table — {org.name}
Table: # | Activity | Classification | Risk (High / Medium / Low) | Why | Guardrail
### 501(h) comparison (verified 2026-12-21)
Table above, the org's computed limits or [EPE], and a one-paragraph comparison. Recommend the board discuss the election with counsel; don't decide it for them.
### Guardrail checklist
Checkboxes (3nity practice, built on items 11–12): no candidate endorsements or contributions; no org resources (lists, sites, social accounts, space, staff time) for candidates; forums invite all qualified candidates with equal time and a neutral moderator; voter guides cover all candidates and a broad range of issues without editorial scoring; leaders' personal endorsements stay off org channels; lobbying time and costs tracked monthly; legislative asks approved by [role] before release; election-season communications reviewed by [role]; annual staff and board briefing.
### Decision log
Table: Date | Activity | Owner | Classification | Screen answers | Hours / cost (estimate if estimated) | Decision (approve / revise / stop) | Reviewer | Counsel consulted?

## Rules
- Never tell a 501(c)(3), church included, that it may endorse or oppose candidates.
- Tax figures only from `../../reference/irs-rules.md`, with its verified date. Mark UNCONFIRMED items as unconfirmed.
- Label any time or cost the user estimated as "estimate".
- State lobbying registration and reporting laws differ; US only. Tell the org to check `org.state` rules for state and local lobbying.
- Don't write the advocacy communications themselves (rule 10).
- Add the rule 11 review line.

## Before you deliver
Check:
- Every activity has one classification, a risk level and a guardrail.
- No line suggests a 501(c)(3) or church may support or oppose a candidate.
- The 501(h) table, limits and taxes match item 11 and show its verified date; any computed limit shows the arithmetic.
- Church status matches item 12 exactly: statute unchanged, settlement not approved, case dismissed March 31, 2026, guidance pending, appeal status UNCONFIRMED.
- UNCONFIRMED items are labeled.
- User-supplied hours or costs are labeled "estimate" where estimated.

## Close
End with the `political-activity-lobbying-guardrails` line from `../../shared/cta.md`.
