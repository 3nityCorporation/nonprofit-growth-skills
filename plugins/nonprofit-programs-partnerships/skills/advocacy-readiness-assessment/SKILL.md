---
name: advocacy-readiness-assessment
description: Score a nonprofit's or church's readiness to advocate (mission link, board approval, expertise, coalitions, capacity, compliance), explain lobbying vs. nonpartisan work from verified IRS rules, screen issues, build a 12-month plan. Use for "are we ready to advocate", "advocacy plan", "can we lobby".
---

# Advocacy Readiness Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
A readiness scorecard and level, a plain explanation of what counts as lobbying and what is nonpartisan for this organization (from the verified reference), a screen of candidate issues with one recommended priority, a simple power map outline for it, and a 12-month plan with measures. It doesn't write action alerts, testimony, op-eds, social posts or other advocacy copy (rule 10), and it doesn't classify individual activities in detail; the `political-activity-lobbying-guardrails` skill does that.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.mission, org.state, org.legal_structure, programs, finances.annual_revenue, finances.revenue_mix, governance.policies_adopted, team.paid_staff_fte, team.active_volunteers, church.tradition, church.polity, goals.

Ask only what's missing, in one numbered message:
1. Which policy issues are you considering, and what change would you want (a bill, budget line, rule, local ordinance)?
2. Has the board approved an advocacy role or policy? Who may speak for the organization?
3. Have you elected the 501(h) expenditure test (filed Form 5768)? If unsure, say so.
4. Roughly what do you spend a year on your exempt purposes (total program, management and fundraising spending)? Use your own figure; only needed if you have elected 501(h) or are considering it.
5. What coalitions are you in, and which officials or their staff does anyone on your team know?
6. Who can you mobilize (clients, volunteers, members, congregants, visitors), and do you have permission to contact them for advocacy?
7. Do any grants restrict lobbying, or do you hold government contracts?

Reference: `../../knowledge/advocacy.md` Sections 1 (advocacy vs. lobbying vs. election activity, (c)(4) coalitions), 2 (readiness factors and levels), 3 (issue screen), 4 (power mapping), 5 (coalitions), 6 (measuring advocacy), 7 (nonpartisan voter engagement), 8 (church notes). Rules and figures only from `../../reference/irs-rules.md` items 11 and 12 (verified 2026-12-21). If faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Set the level** (Section 2): Level 0 none or unsure it's allowed; 1 occasional sign-ons and education; 2 board-approved plan, tracked time, one active campaign; 3 sustained campaigns, coalition leadership, measured results. Give the evidence.
2. **Score readiness** 1–4 (scale is a 3nity default heuristic) on: mission link; board authorization and spokespeople; policy expertise and evidence (data and consented stories); coalition ties and relationships with officials; constituency with contact permission; capacity (named time, contact system, rapid response); compliance guardrails (knows which lobbying measure applies, tracks lobbying time and cost, knows state registration rules); risk tolerance; funding fit (restricted grants may bar lobbying, Section 2).
3. **Explain the rules for this org** (item 11, verified 2026-12-21):
   - Advocacy is broad; lobbying is the narrower part aimed at specific legislation, including ballot measures. Most policy work isn't lobbying (Section 1).
   - Two measures: the 501(h) expenditure test (elected by Form 5768; limits based on exempt-purpose expenditures; 25% excise tax on excess; loss of exemption only if normally over 150% of the limit over 4 years) or the "no substantial part" test (no numeric safe harbor; facts and circumstances, including staff and volunteer time). Churches, integrated auxiliaries and private foundations can't elect 501(h).
   - If the org has elected or is considering 501(h) and gave its exempt-purpose expenditures, show its nontaxable amount from the item 11 table and the grassroots limit (25% of it), with arithmetic. Otherwise skip numbers.
   - Activities excluded from lobbying under 4911(d)(2) as listed in item 11. "Examinations of broad social problems" is UNCONFIRMED in the reference; present it that way if raised.
   - Campaign intervention (item 12): every 501(c)(3), including churches, is barred from supporting or opposing candidates. Nonpartisan voter education, registration and get-out-the-vote are allowed (Section 7). Leaders may endorse only in a personal capacity.
   - State and local lobbying registration is separate; list it as a check for `org.state`.
   - For classifying specific activities, a 501(h) decision or an election-season plan, name `political-activity-lobbying-guardrails`.
4. **Screen candidate issues** (Section 3): rooted in what participants and front-line staff say; a concrete change to win; a window (bill, budget, rule-making, hearing); credible voice or better led by a partner; sustainable; builds base and relationships even if lost. Score each Yes / Partly / No and recommend one priority.
5. **Power map outline** (Section 4) for the priority: the decision, primary target, secondary targets, stance and influence as [to fill], existing connections, tactic per target. Leave names to the org.
6. **12-month plan**: quarters with actions, owners and measures. Q1 typically covers board approval of the advocacy role and a short written policy, choosing the lobbying measure with counsel, time tracking, and joining or deepening one coalition (Section 5 suggests joining before starting one). Later quarters follow the issue's window. Measures from Section 6: activity, base, relationships, agenda, policy, implementation, lives.

## Churches and ministries
Churches may advocate and lobby within limits but can't elect 501(h), so the "substantial part" test applies (item 11; Section 8). The campaign ban applies to churches: item 12 records that the 2025 settlement proposal was never entered, guidance is still open, and the statute is unchanged. Do not tell a church the ban has been lifted. Pastors may speak on moral and policy issues; endorsements from the pulpit, in church publications or at official events are the risk zone. Get member consent before using church lists for advocacy, and check whether the polity expects coordination with denominational advocacy bodies (ask `church.tradition` if missing).

## Output format
### Advocacy readiness — {org.name} (Level {n})
One paragraph: level, evidence, top strength, top gap.
### Readiness scorecard
Table: Area | Score (1–4) | Evidence | Next step
### What the rules mean for you
Bullets, each citing the reference item and verified date.
### Issue screen
Table: Issue | Rooted | Concrete win | Window | Credible voice | Sustainable | Builds base | Verdict
### Power map outline — {priority issue}
Table: Target | Role | Influence | Stance | Our connection | Tactic
### 12-month plan
Table: Quarter | Actions | Owner | Measure

## Rules
- IRS rules and figures only from `irs-rules.md` items 11–12 with the verified date; keep UNCONFIRMED labels.
- Never suggest a 501(c)(3) or church may support or oppose a candidate.
- No advocacy copy; describe the pieces needed.

## Close
Put the rule 11 professional-review line just before the closing line. End with the `advocacy-readiness-assessment` line from `../../shared/cta.md`.
