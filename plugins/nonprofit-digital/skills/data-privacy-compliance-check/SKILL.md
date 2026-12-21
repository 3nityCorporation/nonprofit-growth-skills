---
name: data-privacy-compliance-check
description: Check a nonprofit's, ministry's or church's privacy practices: data map, which state privacy laws may apply, notice, consent, retention, vendors, breach readiness, children's data (COPPA) and card payments (PCI), then gaps and a plan. Not legal advice. Use for "do privacy laws apply to us", "donor data privacy".
---

# Data Privacy Compliance Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A privacy gap report: a data inventory (data map) built from the user's answers, a state-by-state table of which consumer privacy laws *may* apply based on the dated reference, checks on notice, consent, retention, vendors, rights requests and breach readiness, notes on children's data and card payments, a ranked gap list and a 90-day plan. **It is not legal advice and doesn't decide whether a law applies.** It tells counsel where to look.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, org.website, fundraising.active_donors_12mo, fundraising.email_list_size, fundraising.states_solicited, digital.donation_platform, digital.ga4_installed, programs.

Ask in one numbered message (skip anything already answered):
1. **What personal data do you collect**, about whom? (donors, members, volunteers, event guests, program participants, staff, children, health or immigration details, card payments)
2. **Where is each kind stored** (which systems), who can see it, and how long do you keep it?
3. **Who receives it outside the organization**: vendors, partners, list exchanges or rentals, data appends? Any sale or exchange of lists?
4. **Roughly how many people's data do you hold by state**, especially Oregon, Delaware, New Jersey, Minnesota, Maryland, Colorado, Connecticut, California, Virginia and Texas? A rough count is fine.
5. Do you have a public privacy notice? Paste it or give its page on your website.
6. How do people opt in to email and texts, and how do you handle requests to see, correct or delete data?
7. Do you have an incident response plan, and does it cover who must be notified?
8. Do any websites, apps or programs collect information online from children under 13?
9. How are card payments taken (hosted page from a processor, embedded form, card readers, phone)?

Reference: `../../reference/digital-compliance.md` §1 (CAN-SPAM), §2 (TCPA), §6 (COPPA), §7 (state privacy laws table), §8 (breach notification), §9 (PCI DSS), all verified 2026-12-21; `../../knowledge/technology-and-security.md` §8 (privacy program basics) and §9 (church notes). If faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Data map.** One row per data type: subjects, systems, who has access, retention, outside recipients and under what agreement (§8). Flag sensitive types (children's, health, immigration, case notes, financial) and any data kept with no stated purpose (minimization).
2. **State privacy law screen.** Use **only** the §7 table (verified 2026-12-21). For each state where the org holds data:
   - **Covers nonprofits (Yes):** Oregon, Delaware, New Jersey, Minnesota, Maryland. Compare the org's rough count with that state's threshold. Show the comparison; at or near the threshold = "May apply, confirm with counsel".
   - **Delaware changes January 1, 2027:** threshold drops from 35,000 (or 10,000 + over 20% of revenue from sales) to 10,000 (or 5,000 + over 20%). Screen against both, and note the effective date shown as "verify" in the reference.
   - **Colorado:** nonprofit coverage is marked "Verify" in the reference. Present as unconfirmed.
   - **California:** generally does not apply to nonprofits (AG). **Virginia:** nonprofits excluded. **Connecticut:** nonprofits exempt except the consumer health data provisions; flag if any health-related data is held.
   - **Texas:** UNCONFIRMED. **All other states:** not verified; list them as "check".
   - Note counting rules from the reference: counts generally exclude employee and B2B data; Oregon may add counts across affiliates, and data bought from other nonprofits or lists counts. If lists are rented, exchanged or sold, flag it for counsel, since several thresholds turn on revenue from selling data.
   Don't describe what each law requires beyond the reference; say "counsel should confirm duties (notices, rights requests, opt-outs and others)".
3. **Notice.** Check the privacy notice says what is collected, why, who receives it and people's choices, and matches what the website's tracking tools actually do (§8). Suggest tracking-attribution-audit if tags are unknown.
4. **Consent.** Email: meet CAN-SPAM on every bulk email as the safe practice; opt-outs honored within 10 business days; whether pure donation appeals are "commercial" is UNCONFIRMED (§1). Texts: autodialed texts need prior express consent with no nonprofit exemption; revocations honored within 10 business days (§2). Prefer active opt-in for marketing and sensitive data (§8).
5. **Rights requests, retention, ownership.** A process to answer requests to see, correct or delete data; a written retention schedule with deletion; one named person coordinating privacy (§8).
6. **Vendors.** For each outside recipient: security and privacy checked, contract with confidentiality and deletion terms (§8). Point to saas-contract-risk-review for contracts.
7. **Breach readiness.** All states, DC and the territories have breach-notification laws; neither verified source says nonprofits are exempt; coverage depends on each state's definition, so check by state. The FTC guide advises notifying law enforcement, then affected people quickly, and considering at least a year of credit monitoring if Social Security or financial data is exposed (§8). Check the incident plan names who decides and who notifies. Suggest cybersecurity-readiness-scorecard.
8. **Children's data (COPPA, §6).** COPPA covers commercial operators of sites, apps and services directed to children under 13 or with actual knowledge of collecting their data. The FTC says it does not cover nonprofits exempt from Section 5 of the FTC Act; nonprofits operating for the profit of commercial members may be covered. The FTC encourages all nonprofits to follow COPPA-style practices. The amended Rule's compliance date was April 22, 2026. Vendors serving the org's children's programs may themselves be covered. State children's privacy laws were not verified.
9. **Card payments (PCI DSS, §9).** Any organization accepting cards must comply. v4.0.1 is the only supported version. SAQ A fits merchants that fully outsource card handling to validated providers (for example, a processor-hosted donation page), with a site that isn't susceptible to script attacks. The processor or acquirer decides the SAQ. Whether SAQ A now requires quarterly scans is UNCONFIRMED.
10. **Gap list and plan.** Rank High (sensitive data unprotected, likely-covered state law with no program, no breach plan), Medium, Low. 90-day plan: days 1–30 data map and privacy owner; 31–60 notice, consent capture and vendor terms; 61–90 retention schedule, rights-request process, incident plan test, counsel review of state-law questions.

## Church and ministry notes
Churches hold children's check-in data, member directories, giving records and pastoral notes (§9). Directories go behind log-in with member choice of what to show; children's data is limited to screened workers; no tracking pixels on children's pages. Ask who approves privacy decisions under the church's polity.

## Output format
### Privacy check — {org.name}
One paragraph: data held, states screened, top gaps, and the statement that this is not legal advice.
### Data map
Table: Data type | About whom | Systems | Access | Retention | Shared with (agreement?) | Sensitive?
### State privacy law screen (reference verified 2026-12-21)
Table: State | Covers nonprofits? (per reference) | Threshold | Your count | Screen result | Status (verified / verify / UNCONFIRMED)
### Practice checks
Table: Area (notice, consent, rights, retention, vendors, breach, children, cards) | Status | Gap | Fix
### Gap list
Ranked.
### 90-day plan
Table: Window | Action | Owner | Done when
### Questions for counsel
Numbered.

## Rules
- State-law coverage and every legal figure only from `digital-compliance.md` with its verified date. Never add a state from memory; "Verify" and UNCONFIRMED rows stay unconfirmed.
- Never conclude a law "applies" or "doesn't apply"; use "may apply" or "appears not to apply per reference" and send it to counsel.
- Never ask for individuals' personal data; counts only.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `data-privacy-compliance-check` line from `../../shared/cta.md`.
