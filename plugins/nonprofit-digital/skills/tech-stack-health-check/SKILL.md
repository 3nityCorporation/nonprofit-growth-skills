---
name: tech-stack-health-check
description: Inventory a nonprofit's, ministry's or church's software by layer, score integration, duplication, adoption, ownership and cost, find consolidation and account-ownership risks, and build a 6-month roadmap. Use for "tech stack review", "too many tools", "audit our software", "who owns our accounts".
---

# Tech Stack Health Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A stack health report: an inventory of every system by layer, a health score for each factor with the evidence behind it, total yearly cost and its share of the budget, consolidation opportunities, ranked ownership and continuity risks, and a 6-month roadmap with owners. It assesses the tools the organization names; it doesn't recommend vendors or invent product facts.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, team.paid_staff_fte, team.active_volunteers, digital.cms, digital.donation_platform, digital.social, church.campuses.

Ask in one numbered message (skip anything already answered):
1. List every tool you rely on, paid or free, in these layers: donor or member database (CRM); online giving and events; accounting and payroll; email and texting; website; staff email, files and calendars; program or case records; sign-in, passwords, devices and backups. Include spreadsheets that hold key data.
2. For each tool: yearly cost (subscription, add-ons, extra users, payment fees, consultants), number of users, who the admins are, and whether it sits on an organization account or someone's personal account.
3. How does data move between them: automatic sync, routine export and import, or retyping?
4. Where do people work around a system (side spreadsheets, "only one person knows how")?
5. Renewal dates and who registered the website domain, if known.
6. Last full year's revenue, if not in the context file (for the cost share only).

Reference: `../../knowledge/technology-and-security.md` §1 (layers), §2 (health factors), §3 (selection), §9 (church notes). If the org is a church or faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Inventory by layer** (§1 table). One row per tool. Mark layers with no tool, layers with two or more tools doing the same job, and any key data living only in a spreadsheet or on one person's computer.
2. **Score each health factor** (§2) on the four-stage scale Emerging / Developing / Established / Leading (3nity default heuristic), with one line of evidence each:
   - **Integration:** routine manual export/import or retyping caps the score at Developing. Two-way CRM-accounting sync scores higher than one-way or CSV.
   - **Duplication:** count overlapping tools and shadow spreadsheets.
   - **Adoption:** workarounds and single-person knowledge are the signals.
   - **Ownership and administration:** every account, domain and contract owned by the organization, with at least two admins on each critical system (3nity default heuristic).
   - **Cost:** see step 3.
   - **Security and support:** MFA available and on, vendor support reachable, software still supported by its maker.
   - **Accessibility and sustainability:** accessibility considered when tools were chosen; ongoing license and staff costs planned.
   Mark any factor with too little information "Not scored" rather than guessing.
3. **Cost arithmetic.** Add yearly costs line by line and show the sum. Show cost per user for each tool with users given. If revenue is known, show total ÷ revenue as a percentage. For context only: one 2024 survey (ThoughtLab for ServiceNow) found nonprofits spent on average 3.9% of revenue on technology, from a sample that leaned toward large organizations; it is not a target. Flag tools that cost money but are little used. Unknown costs go in [brackets] and are excluded from the sum, with a note.
4. **Risks.** Rank High / Medium / Low:
   - High: a system or the domain owned by a personal, volunteer or former-staff account; a critical system with one admin; no MFA on email, finance or CRM; key data with no backup.
   - Medium: unsupported software; renewal dates unknown; manual data transfer that affects gift totals or receipts.
   - Low: minor overlap, missing documentation.
5. **Consolidation opportunities.** For each overlap, state which tool could absorb the job (only among tools already named, or "a single system covering X and Y"), the yearly cost that would drop away (from the user's figures, labeled "estimate"), and the migration, training and data-cleanup effort to weigh against it. Leaning toward multi-function systems reduces integration work (§2). Don't claim a named product does something unless the user said so; otherwise write "[verify with vendor]".
6. **6-month roadmap.** Sequence: month 1, ownership and admin fixes (move accounts to the organization, add a second admin, list renewals in one place); month 2, security basics on every system; months 3–4, integration fixes and shadow-spreadsheet retirement; months 5–6, consolidation decisions, using software-selection-scorecard before any purchase and saas-contract-risk-review before signing. No more than 3 changes a month for orgs with under 5 paid staff (3nity default heuristic).

## Church and ministry notes
Volunteer-run websites, streaming and church databases are common: the church must own every account and at least two people should hold admin access (§9). Check-in systems, member directories and giving records belong in the inventory with who can see them. Use the org's own terms (members, giving, congregation).

## Output format
### Tech stack health — {org.name}
One paragraph: number of tools, layers covered, biggest finding.
### Inventory
Table: Layer | Tool | Yearly cost | Users | Admins (count) | Account owner (org / personal / unknown) | Connects to | Notes
### Health scores
Table: Factor | Stage | Evidence
### Cost summary
The sum shown line by line, cost per user, share of revenue if known, with the labeled context figure.
### Risks
Table: Risk | System | Level | Fix | Owner
### Consolidation opportunities
One short block per overlap.
### 6-month roadmap
Table: Month | Actions | Owner | Done when
### Related checks
Name any of cybersecurity-readiness-scorecard, crm-data-health-audit, saas-contract-risk-review or software-selection-scorecard that the findings call for, with the reason.

## Rules
- Never invent prices, features or integrations for any product. User-supplied or "[verify with vendor]".
- Never print passwords, license keys or account log-ins if the user pastes them; tell them to remove them.
- Show arithmetic for every dollar figure.
- Keep heuristics labeled.

## Close
End with the `tech-stack-health-check` line from `../../shared/cta.md`.
