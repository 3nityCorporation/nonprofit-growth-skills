---
name: merger-affiliation-due-diligence
description: Plan a nonprofit, ministry or church merger or affiliation: options spectrum, due diligence checklist (legal, finance, HR, programs, data, restricted funds, liabilities, culture), state AG check, board process, timeline, church property notes. Use for "merger due diligence", "should we merge", "affiliation".
---

# Merger and Affiliation Due Diligence

Follow `../../shared/house-rules.md` throughout.

## What this produces
A planning package for a possible merger or affiliation: where the options sit on the spectrum and which to explore, a due diligence checklist with owners and status, deal-breaker watch list, state-level checks, the board process from first talk to integration, and a timeline. It plans and organizes; it doesn't draft merger agreements, resolutions or announcements (rule 10 and rule 11).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, finances.annual_revenue, finances.total_assets, finances.financial_review, governance.board_size, governance.committees, governance.policies_adopted, team.paid_staff_fte, church.tradition, church.denomination, church.polity.

Ask only what's missing, in one numbered message:
1. Who is the other organization (type, state, size), and why are you talking? What do you each hope to gain?
2. What forms are on the table: shared services, a joint program, parent-subsidiary, one absorbing the other, or a new combined entity?
3. How far along are you: early conversation, boards informed, boards voted to explore, negotiating?
4. Do either of you hold restricted or endowed funds, real estate, government grants or contracts, leases, union agreements or retirement plans?
5. Are there known concerns (debts, lawsuits, late filings, leadership transition)?
6. Does either organization have voting members, or (for churches) a denomination with a say over mergers or property?

Reference: `../../knowledge/partnerships.md` Sections 1 (spectrum, lightest tier, not merging is valid) and 7 (process, negotiation, due diligence areas, deal breakers, state attorney general concept, faith-aware note). For staff questions, `../../reference/employment.md` (verified 2026-12-21). For exempt-status documents, `../../reference/irs-rules.md` items 1 and 5 (verified 2026-12-21). If a church or faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Place the options** (Sections 1 and 7): collaboration, shared back office, joint venture, parent-subsidiary, merger by absorption, or a new combined entity. For each option on the table: what's combined, what each keeps, who decides. Say that a lighter structure, or not merging, is a valid result.
2. **Readiness check** (Section 7, "getting ready"): why, what each hopes to gain, leadership plans, and mission, vision and culture alignment. Flag any gap that should be settled before due diligence.
3. **Board process** (Section 7): each board decides whether to enter talks, often by resolution; one joint committee (with a few constructive skeptics) works through the issues and reports to both boards; a confidentiality agreement is signed before sensitive information is shared; minutes are kept of every negotiation meeting. Note member votes where bylaws require them, and for churches the body named by `church.polity`.
4. **Due diligence checklist** (Section 7 areas, expanded): for each item, both organizations, with Owner and Status (Requested / Received / Reviewed / Issue found):
   - **Corporate and governance**: articles, bylaws, board roster, minutes, subsidiaries and affiliates, member rights.
   - **Tax and exempt status**: determination letter, recent returns and which form each files (`irs-rules.md` item 1), any revocation history (item 5), state exemptions and charitable registrations.
   - **Finances**: audits or reviews, current statements, budget, debts, reserves.
   - **Donors and restricted funds**: restricted and endowed funds, gift agreements and donor conditions, pledges; how restrictions carry over (counsel and possibly a court or state official decide).
   - **Contracts and grants**: government and foundation grants, leases, vendor contracts, clauses needing third-party consent.
   - **Property and assets**: real estate, deeds, equipment, IP, domain names.
   - **IT and data**: systems, licences, donor and client databases, privacy obligations, consent to transfer data.
   - **People**: staff list, policies, pay and benefits, retirement plans, union agreements, worker classification (`employment.md` item 3), volunteer program.
   - **Risk and legal**: insurance, claims, litigation, regulatory issues, safeguarding history if minors are served.
   - **Programs and reputation**: outcomes, licences, quality concerns, community perception.
   - **Culture**: decision style, staff and volunteer expectations, brand attachment.
5. **Deal-breaker watch list** (Section 7): accounting problems, litigation, compliance or tax issues, consents that can't be obtained. If something troubling surfaces, tell the other organization. Save full due diligence for when both sides seem likely to proceed.
6. **State checks for `org.state`** (Section 7 concept): whether the attorney general must get notice or give approval, whether court review applies, filing steps for the chosen structure, and charitable registration updates. Frame every item as "check with counsel"; don't state any state rule as fact.
7. **Timeline**: phases (getting ready, exploration, negotiation and due diligence, approvals and filings, integration), each with milestones, decision points and owners. Use [dates] unless the user gives them. Phasing leaves time for diligence and lets funders support each step (Section 7).

## Churches and ministries
Denominational rules, property trust clauses (where a denomination holds an interest in local church property) and congregational votes may govern a church merger or affiliation; check them before any civil filing (Section 7). Name the deciding bodies under the church's polity and ask `church.tradition` if missing. Pastoral leadership and staff transitions follow both the church's polity and employment rules.

## Output format
### Merger and affiliation due diligence — {org.name} and {other org}
One paragraph: options, stage, top risk.
### Options spectrum
Table: Option | What's combined | What each keeps | Who decides | Fit
### Due diligence checklist
Table by area: Item | Org A owner/status | Org B owner/status | Notes
### Deal-breaker watch list
Bullets.
### State and denominational checks
Checklist.
### Board process and timeline
Table: Phase | Milestone | Decision point | Owner | Target date

## Rules
- Don't draft agreements, resolutions or public statements.
- State law and denominational rules are checks, never stated as fact.
- Tax and employment facts only from the reference files, with their verified dates.

## Close
Put the rule 11 professional-review line just before the closing line. End with the `merger-affiliation-due-diligence` line from `../../shared/cta.md`.
