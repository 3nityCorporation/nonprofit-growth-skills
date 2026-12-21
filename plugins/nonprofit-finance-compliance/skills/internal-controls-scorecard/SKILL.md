---
name: internal-controls-scorecard
description: Score a nonprofit's, ministry's or church's financial controls by area, map segregation-of-duties gaps with compensating controls for small teams, check offering counts, flag red flags and prioritize fixes. Use for "internal controls", "segregation of duties", "fraud prevention", "financial controls checklist", "offering count procedures".
---

# Internal Controls Scorecard

Follow `../../shared/house-rules.md` throughout.

## What this produces
A scored internal controls assessment: a 0–3 score for each of ten areas and an overall weighted score with its band, a who-does-what map showing where one person holds too many roles, compensating controls that fit the team's size, church offering-count checks where relevant, any red flags, and a prioritized fix list with owners and dates. Where a written policy is missing, it lists what that policy should cover. It doesn't draft the policy manual.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, finances.revenue_mix, finances.federal_awards_annual, finances.financial_review, governance.committees, governance.policies_adopted, team.paid_staff_fte.

Ask in one numbered message (skip anything already known):
1. How many people (staff or volunteers) touch the money, and what are their roles?
2. For each process, who does each step? Receiving gifts and mail, recording, depositing, approving bills, signing or releasing payments, reconciling the bank, running payroll, reviewing the books.
3. Do you have a written fiscal policies manual? Which policies are adopted (for example conflict of interest, whistleblower, gift acceptance, reserve, credit card)?
4. Please answer the questionnaire below with Yes / Partly / No for each item, plus a short note on any "Partly". Answer what you can. Unanswered items score 0 and are listed as gaps to confirm.

**Questionnaire**
- *Cash receipts:* mail opened and checks logged by someone outside accounting; checks endorsed on arrival; deposits on a set schedule; receipts log compared with deposits by someone who didn't handle the money; online-giving payouts reconciled monthly.
- *Disbursements:* every payment backed by an approved invoice; signers don't approve or record; blank checks locked; second approval above a set amount; vendor bank-detail changes verified by call-back.
- *Payroll:* written authority for hires, removals and pay changes; changes entered and approved by different people; time approved by supervisors; register compared with the approved staff list.
- *Credit cards:* written cardholder list and limits; receipts every cycle; someone other than the cardholder reconciles; someone reviews the executive director's card.
- *Petty cash:* small, one custodian, locked; replenished only against receipts; surprise counts.
- *Donations and in-kind:* gift acceptance policy used; donor database matched to ledger monthly; in-kind gifts logged with a basis for value; restricted gifts coded on receipt.
- *Grants and contracts:* grants register with terms and due dates; charges coded to the grant when entered; spending reconciled to grant budgets monthly; funder monitoring letters shared with the board.
- *IT and system access:* individual logins; access removed on departure day; multi-factor sign-in on bank, payroll and email; backups tested; bank alerts or positive pay.
- *Reconciliation and close:* all bank and card accounts reconciled monthly; the reconciler isn't a check signer, or a reviewer initials it; manual journal entries reviewed.
- *Board oversight:* someone outside finance sees bank activity; the board compares actuals with budget on a schedule; independent finance or audit committee; conflict-of-interest disclosures yearly; whistleblower channel.

Reference: `../../knowledge/internal-controls.md` (section 3 compensating controls, section 4 controls by area, section 6 red flags, section 7 scorecard method, section 8 church offering controls).

## Steps
1. **Score each of the ten areas 0–3** using the scale in `internal-controls.md` section 7. Record the evidence for each score from the user's answers.
2. **Weight and total.** Cash receipts, disbursements, payroll, and reconciliation and close count double. Grants and contracts also count double when grants are over a quarter of revenue (from `finances.revenue_mix` or the user). Overall = weighted points earned ÷ weighted points possible × 100. Show the arithmetic.
3. **Apply the override rules** in section 7. If any applies, cap the band at "weak" and say which rule triggered it.
4. **Size adjustment.** With one or two finance people, score segregation items as met only where a documented compensating control from section 3 is in place. Say where you applied this.
5. **Who-does-what map.** For each money process, list who approves, records, holds the asset and checks the records. Flag any process where one person holds three or more roles, or both approval and custody.
6. **Compensating controls.** For each flagged gap, pick one or two controls from section 3 that fit the team's actual size (for example, an officer reviews the bank statement before it goes to the bookkeeper, read-only access for the treasurer, two approvals above a set amount).
7. **Red flags.** Check the user's answers against section 6. Report any match neutrally as "a reason to look, not proof". Advise preserving records and involving the board chair or audit committee and a CPA or counsel before confronting anyone.
8. **Fix list**: the five to eight most important fixes, double-weight areas and override items first, each with owner and target date. Policy fixes list what the policy should cover (purpose, who may authorize, limits, documentation, review) rather than drafting it.
9. If `finances.federal_awards_annual` is above zero, note that federal award spending brings added internal control requirements. Point to `../../reference/federal-grants.md` and the `federal-award-readiness-check` skill.

## Church offering controls
If `org.category` is `church` or the org takes up offerings, add the checks in `internal-controls.md` section 8 as their own table: two unrelated counters every time, rotating teams, offering kept in sight of two people or sealed in a numbered bag, both counters sign a count sheet, same-day or night-drop deposit, the person posting giving records isn't the only counter, monthly comparison of count sheets with deposits, online giving reconciled. Also check that designated funds are set up by the finance committee before gifts are accepted, benevolence payments are approved by a committee and paid to vendors where possible, and giving statements are produced by someone other than the counters.

## Output format
### Internal controls scorecard — {org.name}
Overall: {score}/100 — {band} (3nity default heuristic). Override applied: {rule or "none"}.
Arithmetic: {weighted earned} ÷ {weighted possible} × 100.

### Scores by area
Table: Area | Weight | Score (0–3) | Evidence | Gap | Fix | Owner | By when

### Who does what
Table: Process | Approves | Records | Holds asset | Checks | Flag

### Compensating controls
For each flagged gap: the gap → the control → who does it, how often.

### Offering-count checks (churches)
Table: Check | In place? | Fix

### Red flags to look into
Leave this out if none.

### Fix first
Numbered, in priority order.

### Policies to write or update
Policy | What it should cover | Who approves it

## Rules
- Score only from what the user reported. Unanswered items score 0 and are listed as "to confirm".
- The scorecard and bands are a 3nity design, not an external standard. Label them that way.
- Never accuse anyone. Red flags are described as patterns to check.
- Don't draft a full policy manual. Describe contents.

## Close
*Review this with qualified legal and accounting professionals before relying on it. Rules change; figures are current only as of the dates shown.*

End with the `internal-controls-scorecard` line from `../../shared/cta.md`.
