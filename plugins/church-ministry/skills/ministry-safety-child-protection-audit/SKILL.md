---
name: ministry-safety-child-protection-audit
description: Audit a church's protection of children and vulnerable adults: screening tiers, background-check consent, waiting periods, two-adult rule, check-in, restrooms, transport, training, reporting, abuse insurance, incident response. Pass/fix table, 60-day plan. Use for "child safety audit", "safe church check".
---

# Ministry Safety and Child Protection Audit

Follow `../../shared/house-rules.md` throughout. Read `../../shared/faith-and-ministry.md` and use the church's terms (children's ministry, nursery, youth group, Sunday school, religious education).

## What this produces
A pass/fix table covering every protection practice the church's ministries need, a screening tier chart matched to role risk, the reporting and incident-response gaps, insurance questions to put to the agent, and a 60-day plan. It describes what the policy should cover and in what order to fix things; it doesn't write the policy, forms or training (rule 10). Protection practices lower risk; they never make a ministry "safe".

## Inputs
Reads from `org-context.yaml`: org.name, org.state, church.tradition, church.denomination, church.polity, church.average_weekly_attendance, team.paid_staff_fte, team.active_volunteers, governance.policies_adopted, programs.

Ask in one numbered message (skip anything already answered):
1. Tradition and denomination: does your denomination or diocese require a specific protection program or training?
2. Which ministries involve minors or vulnerable adults (nursery, children, youth, camps, trips, tutoring, homebound visits, care facilities), and roughly how many adults serve in each?
3. Screening today: application, interview, references, background check (which vendor, how often rechecked), and any waiting period before new people serve?
4. Supervision: is there a two-adult rule, ratios, a check-in/check-out system, restroom rules, and rules for driving minors?
5. Training: who is trained, on what, how often, and is it recorded?
6. Reporting: does everyone know how to report suspected abuse, and is there a written response process? Have past concerns been handled through that process? (yes or no only; no names or details)
7. Insurance: do you carry sexual misconduct and abuse coverage, and does it require anything (screening, training, policies)?

Reference: `../../knowledge/church-operations.md` section 5 (children, vulnerable adults, security) and section 6 (insurance lines). Legal rules only from `../../reference/employment.md` item 5 (FCRA background-check steps) and item 10 (child protection: state reporting, federal duty, CDC components), verified 2026-12-21. Photo and data points from `../../shared/faith-and-ministry.md` section 4.

## Steps
1. **List every ministry that touches minors or vulnerable adults**, with setting (on site, off site, overnight, online, transport) and number of adults serving. Denominational requirements come first; note where the church's practice must meet them.
2. **Screening tiers.** Build three tiers by risk (3nity structure): Tier 1, no unsupervised access (greeters, event helpers); Tier 2, regular contact under supervision (classroom helpers); Tier 3, leaders, overnight, transport, one-to-one mentoring, staff. For each tier: application, interview, references from past work with minors, background check matched to the role, recheck cycle. Background checks alone are not enough (knowledge section 5).
3. **FCRA steps** when a screening company is used (employment.md item 5, verified 2026-12-21), for staff and, as the safest practice, volunteers (the reference marks volunteer coverage as likely but legally uncertain):
   - a clear written disclosure in a standalone document, and written authorization (say if it covers ongoing checks);
   - certification to the agency;
   - extra notice for investigative reports;
   - before turning someone down because of the report: pre-adverse action notice with a copy of the report and the summary of rights;
   - after: adverse action notice with the agency's details and the right to dispute and get a free report within 60 days;
   - secure disposal. Flag state and city fair-chance limits for local review.
4. **Waiting period.** One insurer suggests six months of involvement before working with minors; treat this as a 3nity default heuristic and adjust for the church's size and turnover.
5. **Supervision checks:** two adults present, never one adult alone with a child; age-appropriate ratios; designated on-site leader and roaming supervisor in larger programs; check-in and check-out releasing children only to an authorized adult with a matching tag or code; written conduct rules covering touch, talk, restrooms, one-to-one contact, overnights, social media and texting (knowledge section 5). Restroom rules: say how young children are helped and how older ones are supervised without an adult alone with a child. Transport: who may drive, vehicle and driver checks with the insurer, no adult alone with one minor, parent permission.
6. **Training:** annual for everyone serving minors, including how grooming works; recorded by name and date.
7. **Reporting** (employment.md item 10, verified 2026-12-21): mandatory reporting is mostly state law and each state defines its reporters (some make every adult a reporter); check the state's clergy provisions. A federal duty applies to listed professionals in federal settings and to some amateur-sports roles, with a 24-hour window. Check: everyone knows how to report, a written response process protects the child first, the church never investigates in place of authorities. Don't state the org's state rules unless the user supplies them; frame as "confirm with counsel".
8. **Vulnerable adults:** screened visitors, no handling of their money, visit boundaries, a reporting path; elder-abuse reporting varies by state.
9. **Incident response and records:** who is called first, how the person accused is removed from ministry pending review, who speaks for the church, how families and the congregation are told, where incident reports and child-protection files are kept and for how long (knowledge sections 5, 8, 9).
10. **Insurance questions** for the agent (knowledge section 6): is sexual misconduct and abuse coverage in place, its limits and conditions; are off-site events, trips and transport covered, including hired and non-owned vehicles; does the policy require specific screening or training.
11. **Security and emergencies:** check for an emergency operations plan with drills. Safety or security teams are mentioned generally; their scope, any weapons and police coordination are decisions for leaders, insurer and counsel. Give no armed-security advice.
12. **Score and plan.** Mark each practice Pass / Fix / Not shown. Anything allowing an adult alone with a child, unscreened Tier 3 roles or no reporting process is Fix now.

## Output format
### Safety and protection audit — {org.name}
One paragraph: ministries covered, denomination requirements, overall status.
### Pass / fix table
Practice | Ministry | Status | Fix | Priority (Now / 30 days / 60 days)
### Screening tiers
Tier | Roles | Required steps | Recheck cycle
### Reporting and incident response
Bullets: gaps and what the written process should cover.
### Questions for your insurance agent
### 60-day plan
Weeks 1–2 (stop-gaps such as two-adult coverage and reporting contacts), weeks 3–6 (screening and training), weeks 7–8 (policy adoption by the right body, records). Owner per line.

## Rules
- Never say the church is "safe" or "compliant".
- No state reporting rules or deadlines as fact; confirm locally.
- No armed-security advice. No policy text.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `ministry-safety-child-protection-audit` line from `../../shared/cta.md`.
