---
name: volunteer-screening-risk-matrix
description: Tier every volunteer role at a nonprofit, ministry or church by risk (minors, vulnerable adults, money, data, driving, time alone) and set the screening, FCRA background-check steps, training, supervision and rescreening for each tier. Use for "volunteer background checks", "screening policy", "child safety for volunteers", "which volunteers need checks".
---

# Volunteer Screening Risk Matrix

Follow `../../shared/house-rules.md` throughout.

## What this produces
A risk matrix covering every volunteer role: its risk factors, tier, required screening, training, supervision rules and rescreening cycle, plus the FCRA steps for background checks, notes on the Volunteer Protection Act and insurance, and a gap list against current practice.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, programs, team.active_volunteers, church.tradition, church.denomination.

Ask only what's missing, in one numbered message:
1. List each volunteer role and what it involves. For each: contact with minors or vulnerable adults? One-on-one or out of sight? Handling cash or donations? Access to personal, donor or client data? Driving? Keys or overnight stays?
2. What screening do you do now (application, interview, references, background checks, driving records)? Through which screening company, if any?
3. Do you have a written child or vulnerable-adult protection policy, adopted by the board?
4. What do your insurer and (for churches) your denomination require for screening and training?
5. Who decides when a screening result raises concerns?

Reference: `../../knowledge/volunteers.md` sections 4, 9, 12 and 13, and `../../reference/employment.md` items 4, 5 and 10 (verified 2026-12-21).

## Steps
1. **Rate each role** on six factors: minors or vulnerable adults; time alone or out of sight; money; sensitive data; driving; keys, overnights or travel.
2. **Assign a tier** (3nity default heuristic):
   - Lower: supervised group setting, none of the factors.
   - Moderate: one factor other than minors or vulnerable adults (e.g., counting offerings in pairs, data entry, facilities keys).
   - Higher: any contact with minors or vulnerable adults, any one-on-one or unsupervised contact, transport, or money handled alone.
3. **Screening by tier** (scale to risk, knowledge section 4):
   - Lower: application, conversation, orientation, signed conduct agreement.
   - Moderate: add an interview, two references, role-specific checks (e.g., a motor vehicle record for occasional drivers).
   - Higher: add a criminal background check through a consumer reporting agency, abuse or neglect registry checks where the state allows [check {org.state}], a motor vehicle record for any driver, protection training before the first shift, and, if policy calls for it, a waiting period of regular involvement before serving with minors (for example 6 months; 3nity default heuristic; for churches a policy choice, not a legal rule).
   - No one serves in a Higher-tier role until screening and training are complete.
4. **FCRA steps for background checks** (reference item 5, verified 2026-12-21):
   1. Before ordering: a clear written disclosure in a standalone document; written authorization (say if it covers ongoing checks); certification to the screening company.
   2. Investigative reports (interviews about character): extra notice and the right to ask about scope.
   3. Before acting on the report: pre-adverse action notice with a copy of the report and "A Summary of Your Rights Under the Fair Credit Reporting Act".
   4. After: adverse action notice with the agency's contact details, a statement that the agency didn't decide, and the right to dispute and get a free report within 60 days.
   5. Dispose of reports securely.
   Volunteers: FTC staff's 2011 report reads "employment purposes" liberally, possibly including volunteer-staffed nonprofits. It's staff guidance, not a regulation, so coverage is likely but legally uncertain: apply the full process to volunteers. Many states and cities add fair-chance and ban-the-box limits [check {org.state}].
5. **Supervision rules** (knowledge section 9): two screened adults or open, visible spaces; no private messaging, rides or social media contact with minors outside approved channels; check-in and check-out with authorized pickup lists; two unrelated people for counting money; data access limited to the role.
6. **Reporting.** Who must report suspected abuse is set by state law [check {org.state}]. The federal duty (34 U.S.C. 20341) covers listed professionals in federal facilities and certain amateur-sports settings, with a 24-hour window (item 10). Use CDC's six components as the policy frame: screening, interaction guidelines, monitoring, safe environments, responding, training.
7. **Volunteer Protection Act and insurance** (item 4): shields individual volunteers acting in scope, not the org; no protection for gross negligence, crimes of violence, sexual offenses, civil rights violations, impairment, or harm from operating a vehicle that requires a license or insurance. Volunteers lose it if they get more than reasonable expenses plus $500 a year. States may add conditions; which states opted out is UNCONFIRMED. Ask the broker about volunteer accident, general liability and abuse coverage (knowledge section 9).
8. **Rescreening and records**: set a cycle per tier per insurer, denomination or state [check]; store screening results apart from rosters (section 13).

## Churches
Children's and youth ministry, nursery, home visits, transport and benevolence are Higher. Follow the denomination's model protection policy first. Use the church's terms and name who approves the policy under its polity.

## Output format
### Volunteer screening matrix — {org.name}
One paragraph: roles reviewed, count per tier, biggest gap.
### Matrix
Table: Role | Risk factors | Tier | Screening | Training before first shift | Supervision rules | Rescreen
### FCRA checklist
Numbered steps.
### Gaps against current practice
Table: Gap | Risk | Fix | Owner | By when
### Reporting, VPA and insurance notes
Bullets.

## Rules
- Legal steps and figures only from `employment.md`, with its verified date.
- Never say screening makes a program "safe"; protections must work regardless of screening.
- Treat criminal history fairly and per state law; refer decisions to counsel.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `volunteer-screening-risk-matrix` line from `../../shared/cta.md`.
