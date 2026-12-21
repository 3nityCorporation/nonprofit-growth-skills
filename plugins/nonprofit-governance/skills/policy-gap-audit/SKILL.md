---
name: policy-gap-audit
description: Audit a nonprofit's, ministry's or church's policies against the core set for its stage: gap table (priority, who adopts, review cycle), practice checks, Form 990 Part VI and state-law notes. Describes what missing policies cover; no policy text. Use for "policy audit", "which policies do we need", "missing board policies".
---

# Policy Gap Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A policy gap report: the organization's stage, a table of every core policy for that stage marked present, outdated, missing or not needed, the priority of each gap, who should adopt it and how often to review it, what each missing policy should cover, practice checks (is it followed, not just on paper), what the gaps mean for Form 990 Part VI in general terms, state-law items to check, and an adoption calendar. It doesn't write policy text.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, org.legal_structure, governance.policies_adopted, governance.board_size, governance.committees, finances.annual_revenue, finances.total_assets, finances.federal_awards_annual, team.paid_staff_fte, programs.

If any are missing, ask only the missing ones, in one numbered message:
1. Which written policies has the board adopted, and when was each adopted or last reviewed?
2. How many paid staff, and do you use volunteers?
3. Do you serve minors or vulnerable adults?
4. Do you hold investments, an endowment or a reserve fund?
5. Do you lobby, take positions on legislation, or run voter activities?
6. Do you receive government grants or contracts?
7. Which form does the org file each year: 990, 990-EZ, 990-N, 990-PF or none (church)?

Reference: `../../knowledge/policies.md` (Sections 1–6: what federal and state law require, Form 990 Part VI in general terms, stage sets, policy-by-policy coverage, audit method, church notes), `../../reference/irs-rules.md` (item 1, which return applies; verified 2026-12-21) and `../../shared/benchmarks.yaml` → `governance.policy_review_every_years`.

## Steps
1. **Set the stage** (Section 3 of policies.md): Stage 1 founding/all-volunteer, Stage 2 first staff, Stage 3 multiple programs or larger budget. Say which signals put the org there. Stages are cumulative.
2. **Build the inventory.** For each policy in the stage set, plus any the org already has: status present / outdated (past its review cycle) / missing / not needed (with the reason). Use the review cycle from policies.md; where it gives none, use `policy_review_every_years` (3nity default heuristic).
3. **Practice checks** (Section 5, step 3), for policies marked present: conflict disclosures signed this year; whistleblower path known to staff and volunteers and bypassing the chief executive; retention schedule actually followed, with a legal-hold step; child protection screening and training current; the board reviewed the return before filing (if one is filed). Mark each Confirmed / Not confirmed / Unknown.
4. **Rank gaps by risk** (Section 5, step 5): anything touching children and vulnerable adults, money handling, or exempt status is High. Then Medium (affects trust, funders or Part VI answers) and Low (good practice for this stage).
5. **Describe each missing policy** in 2–4 bullets drawn from the "Covers" lines in policies.md. Say who adopts it and the review cycle. Point to drafting sources: an attorney, the state nonprofit association's samples, or the denomination's model policy.
6. **Form 990 Part VI implications** (general terms only, from policies.md Section 2): which gaps would lead to "no" answers on questions about the written conflict policy and its monitoring, whistleblower and document retention policies, the process for setting top pay, documentation of meetings, and board review of the return. A "no" is not itself a violation, but readers notice it. Skip this section for orgs that don't file a 990 and say why (item 1 of the reference). For 990-EZ and 990-N filers, frame Part VI as the questions they'd face once they grow into the full 990 (thresholds in item 1, with its verified date); the same policies are good practice now.
7. **State-law notes.** List what to check in `org.state`: whether the state requires a conflict or whistleblower policy, audit or review thresholds, rules for endowment investments, related-party transaction steps, charitable solicitation rules, and mandated reporters. Don't state any state rule as fact unless the user supplied it; frame each as "check".
8. **Adoption calendar.** Spread the fixes across the next 2–4 board meetings: High gaps first, no more than 2–3 new policies per meeting (3nity default heuristic).

## Faith-based and church boards
Say which body adopts policies under the church's polity (elders, session, vestry, council, or the congregation). Denominational model policies (often child protection) come first. Child and vulnerable-adult protection is High for any church with children's or youth ministry. Pastor pay and housing follow the same independent, documented process as executive pay. Churches share the campaign-activity ban and can't make the 501(h) lobbying election (policies.md Section 6). Most churches don't file Form 990, so replace the Part VI section with a note that the policies are still expected by insurers, lenders and members.

## Output format
### Policy gap audit — {org.name} (Stage {n})
One paragraph: stage and why, count of present / outdated / missing.
### Gap table
Table: Policy | Status | Why it matters | Priority | Who adopts | Review cycle
### What each missing policy should cover
One short block per missing or outdated policy.
### Practice checks
Table: Check | Status | Evidence or next step
### Form 990 Part VI implications
Bullets, general terms.
### State-law items to check ({org.state})
Checklist.
### Adoption calendar
Table: Meeting or month | Policies to adopt or review | Owner

## Rules
- Don't draft policy text. Describe coverage only.
- Never say a policy makes the org "safe", "compliant" or "protected"; it lowers risk only if followed.
- Federal figures and filing facts only from `../../reference/irs-rules.md`, with its verified date.
- State law varies; US only.
- Add the rule 11 review line.

## Before you deliver
Check:
- The stage is stated with the signals that put the org there.
- Every core policy for the stage appears in the gap table with a status.
- Present policies have a practice check, not only a paper check.
- Children, money handling and exempt status gaps are ranked High.
- No policy text was drafted; coverage is described in bullets.
- Form 990 statements are general and point to the reference; state-law items are framed as checks.
- The adoption calendar spreads the work over realistic meetings.

### Status definitions
- **Present**: adopted in writing, inside its review cycle.
- **Outdated**: adopted, but past its review cycle or no longer matches practice.
- **Missing**: not adopted, and needed at this stage.
- **Not needed**: doesn't apply yet (say why, and when it would).

## Close
End with the `policy-gap-audit` line from `../../shared/cta.md`.
