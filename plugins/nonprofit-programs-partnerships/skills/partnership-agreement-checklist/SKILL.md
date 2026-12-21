---
name: partnership-agreement-checklist
description: Check what a nonprofit's or church's MOU or partnership agreement must cover (roles, money, IP and data, branding, insurance, confidentiality, term, disputes, exit) and set its review rhythm. Doesn't draft the agreement. Use for "MOU checklist", "partnership agreement", "review our MOU".
---

# Partnership Agreement Checklist

Follow `../../shared/house-rules.md` throughout.

## What this produces
A contents checklist for one partnership agreement or MOU, marked Covered / Weak / Missing if a draft is supplied, with the decision each gap needs; a note on MOU vs. contract and signing authority; a governance and review rhythm; and a list of issues for counsel. It doesn't draft agreement language (rule 10 and rule 11: agreements need an attorney).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, governance.policies_adopted, team.paid_staff_fte, team.active_volunteers.

Ask only what's missing, in one numbered message:
1. Who are the partners, and what will you do together? (If you ran `partner-vetting-scorecard`, paste its conditions.)
2. Is there a draft MOU or agreement? Paste it with any personal details removed, or say "none yet".
3. Will money move between partners (grant pass-through, cost sharing, fees, one side as fiscal agent)?
4. Will you share staff, volunteers, space, participants or client data?
5. Will anyone create materials, curricula, content or a joint brand?
6. Are minors or vulnerable adults involved?
7. Who in your organization can sign agreements, under your bylaws or signing-authority policy?

Reference: `../../knowledge/partnerships.md` Sections 1 (tiers and who decides), 3 (MOU vs. contract, signing authority, contents), 4 (governance and exit), 5 (collective impact, if a coalition) and 6 (if one partner is a fiscal sponsor). For shared staff and volunteers, `../../reference/employment.md` items 2 (volunteers), 3 (worker classification) and 4 (Volunteer Protection Act); for minors, item 10 (all verified 2026-12-21).

## Steps
1. **MOU or contract?** (Section 3): an MOU is simpler and less formal; a contract is binding and enforceable; some MOUs are binding in part. Anything involving money, staff, data or liability should be reviewed by counsel. Note who decides at this tier (Section 1) and that the signer must have authority under the org's bylaws.
2. **Run the contents checklist** (Section 3). For each item: status (Covered / Weak / Missing / Not needed), and the decision the partners must make:
   - Parties and signers; purpose (and optional values); term with start, end and review dates.
   - Roles and responsibilities, with named contacts.
   - Governance: who leads, who votes, meeting frequency, attendance.
   - Money: budget, who holds funds, cost sharing, invoicing, reporting, fiscal agent role, what happens to unspent funds.
   - Shared outcomes and data: indicators, who collects, who owns, how it's protected, who may see client-level data, consent from participants for sharing, breach notice.
   - Confidentiality: internal discussions and client information.
   - Intellectual property: ownership and licence of materials, logos and content made before and during the partnership.
   - Branding and credit: how each partner is named in public materials and grant reports; approval before use of the other's name or logo.
   - Risk: insurance each partner carries (types to confirm with a broker), indemnification.
   - People: whose employees or volunteers do what, who supervises, and that shared staff aren't misclassified (`employment.md` item 3); paid staff of one partner volunteering for the same work raises the item 2 issue. The Volunteer Protection Act shields volunteers, not the organizations (item 4).
   - Safeguarding, if minors or vulnerable adults: whose screening, training and reporting procedures apply (item 10); mandated reporting is state law.
   - Adding or removing partners; dispute resolution (staged: talk, then mediation).
   - Exit and wind-down: notice period, hand-off of participants, division of funds, assets, data and records.
3. **Faith-based notes**: whether religious content is part of the program, who may take part, and how any public funds stay separate (Section 1).
4. **Governance and review rhythm** (Section 4): decision-makers at the table, minutes kept, a regular partner meeting, an annual check-in on goals, workload balance and results, and a decision to renew, revise or wind down on purpose.
5. **Issues for counsel**: list every Missing or Weak item involving money, data, liability, IP, employment or minors, plus any state-specific question for `org.state` (framed as "check").

## Output format
### Partnership agreement checklist — {org.name} and {partner}
One paragraph: tier, MOU or contract, overall status.
### Contents checklist
Table: Item | Status | Decision needed | Owner
### Governance and review rhythm
Table: Activity | Frequency | Who
### Issues for counsel
Numbered.

## Rules
- Don't draft clauses or agreement text; name the decision and the content.
- Don't state any state law as fact; frame it as a check.
- Employment and volunteer points come only from `employment.md`, with its verified date; keep any UNCONFIRMED labels.

## Close
Put the rule 11 professional-review line just before the closing line. End with the `partnership-agreement-checklist` line from `../../shared/cta.md`.
