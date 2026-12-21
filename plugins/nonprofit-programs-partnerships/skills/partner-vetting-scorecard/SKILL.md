---
name: partner-vetting-scorecard
description: Score a prospective partner for a nonprofit, ministry, church or museum (mission and values fit, capacity, track record, reputation and legal standing from public info you supply, finances, data practices, child safety, conflicts), list red flags, and recommend go, go with conditions, or no. Use for "vet this partner", "should we partner with", "partner due diligence".
---

# Partner Vetting Scorecard

Follow `../../shared/house-rules.md` throughout.

## What this produces
A scorecard for one prospective partner: the partnership tier being considered, a 1–4 score with evidence in each area, stop-and-discuss items, red flags, documents still needed, and a recommendation (Go / Go with conditions / No, or not yet) with the conditions spelled out. It uses only what the user supplies; it doesn't research the partner online or write any announcement (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.mission, org.state, programs, finances.annual_revenue, governance.policies_adopted.

Ask only what's missing, in one numbered message:
1. Who is the prospective partner (type: nonprofit, church, business, government agency, school), and what is their mission?
2. What would you do together, and what would each side contribute (money, staff, space, data, participants, brand)?
3. What public information do you have: Form 990 or financial statements, exempt status and state registration, annual report, news coverage, references from past partners? Paste or summarize it.
4. Will the partnership involve client data, minors or vulnerable adults, or money flowing between you?
5. Does anyone on your board or staff have a personal or financial tie to the partner?
6. Who on their side has authority to commit, and who on yours?

Reference: `../../knowledge/partnerships.md` Sections 1 (partnership tiers, lightest tier that works, faith-aware note), 2 (vetting criteria, red flags, scoring rule) and 4 (governance and exit). For child safety, `../../reference/employment.md` item 10 (verified 2026-12-21). If faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Name the tier** (Section 1): cooperation, coordination, collaboration, shared services/alliance, or merger/affiliation. Recommend the lightest tier that achieves the goal. Merger or affiliation goes to `merger-affiliation-due-diligence` instead.
2. **Score each area 1–4** (1 serious concern, 2 gaps, 3 sound, 4 strong; Section 2 scoring), with the evidence used and what's still unknown:
   - Mission and values fit; serving the same people in compatible ways.
   - Track record: past results and past partnerships, and how they ended.
   - Financial health: recent statements or audit, Form 990, reserves, large debts (from documents supplied).
   - Legal and regulatory standing: exempt status and state registration current; no pending action affecting the work (as the user reports it).
   - Reputation and community trust, including how the people you serve see the partner.
   - Capacity: staff, systems and time to deliver their share.
   - Culture and decision style.
   - Leadership commitment: a named decision-maker at the table.
   - Data and privacy practices, if client information will be shared.
   - Child and vulnerable-adult safety, if relevant: screening, interaction guidelines, monitoring, safe environments, response to concerns, training (the six CDC components in `employment.md` item 10); mandated reporting is state law.
   - Conflicts of interest: any tie from question 5, to be handled under the org's conflict policy.
   - Equity of the relationship: fair credit, funding and voice for a smaller partner.
   Unscored areas are "Unknown", not 1.
3. **Stop-and-discuss**: any 1 in finances, legal standing or mission fit, whatever the total (3nity default heuristic, Section 2). Add any 1 in child safety when minors are involved.
4. **Red flags** (Section 2): late or missing filings, reluctance to share basic documents, one side taking all credit or funding, no named decision-maker, partnerships ending in dispute. Mark each Seen / Not seen / Unknown.
5. **Documents to request** before deciding: list what's missing for the tier.
6. **Recommendation**: Go, Go with conditions (each condition specific and checkable, with an owner), or No / not yet (and what would change the answer). Show the total and average, but let stop items override the total.
7. **Next step**: for Go or Go with conditions, point to `partnership-agreement-checklist`.

## Faith-based organizations
When a congregation partners with a nonprofit or agency, settle up front whether religious content is part of the program, who may take part, and how any public funds stay separate; government-funded program rules differ, so get advice (Section 1).

## Output format
### Partner vetting — {partner} with {org.name}
Tier considered, purpose, and recommendation in one paragraph.
### Scorecard
Table: Area | Score (1–4 or Unknown) | Evidence | Open question
Total and average (show arithmetic).
### Stop-and-discuss items
Bullets, or "None".
### Red flags
Table: Flag | Seen / Not seen / Unknown | Note
### Documents to request
Checklist.
### Recommendation and conditions
Table: Condition | Owner | Due

## Rules
- Use only information the user supplies; don't search for or assert facts about the partner.
- Don't make claims about the partner's legal status or finances beyond what the documents show.
- Add the rule 11 review line when money, data, minors or legal standing are in play.

## Close
If the rule 11 line applies, put it just before the closing line. End with the `partner-vetting-scorecard` line from `../../shared/cta.md`.
