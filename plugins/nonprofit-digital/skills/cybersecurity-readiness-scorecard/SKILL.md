---
name: cybersecurity-readiness-scorecard
description: Score a nonprofit's, ministry's or church's cybersecurity basics (MFA, tested backups, patching, phishing training, access, offboarding, incident plan, vendors, cyber insurance), assign a tier, rank top risks and build a 90-day plan. Use for "are we secure", "cybersecurity checklist", "ransomware readiness".
---

# Cybersecurity Readiness Scorecard

Follow `../../shared/house-rules.md` throughout.

## What this produces
A scorecard of baseline security controls marked Yes / Partly / No / Unknown with evidence, a readiness tier (Foundation, Enhanced, Advanced), the top five risks in plain language, an incident-readiness check, and a 90-day plan with owners. It is a self-assessment from answers given, not a technical scan or penetration test.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, team.paid_staff_fte, team.active_volunteers, digital.donation_platform, programs.

Ask in one numbered message (skip anything already answered). Answer each control Yes / Partly / No / Don't know:
1. **MFA** on staff email, cloud files, CRM, accounting, banking and every admin account?
2. **Password manager** in use by staff (and volunteers with system access)?
3. **Backups:** taken on a schedule, one copy offline or separate, and a restore actually tested? When was the last test?
4. **Patching:** automatic updates on computers, phones, routers and printers; any software or devices the maker no longer supports?
5. **Devices:** endpoint protection, full-disk encryption, secured Wi-Fi; personal devices used for work?
6. **Phishing training:** how often, and are simulated tests used?
7. **Access reviews:** does each person have only what their role needs, and when was access last reviewed?
8. **Offboarding:** is access removed the day someone leaves, including volunteers and board members?
9. **Payment verification:** are bank-detail or wire changes confirmed by phone or in person?
10. **Incident plan:** written? Does it name who to call, how to contain, who to notify, how to restore? Ever tested?
11. **Vendor security:** do you check security terms before giving a vendor your data?
12. **Inventory:** is there a list of devices, software, accounts and where sensitive data lives?
13. **Cyber insurance:** do you have it, and do you know what it requires and covers?
14. Do you serve people facing targeted risk (survivors, immigrants, activists), hold children's, health or case data, or take card payments?

Reference: `../../knowledge/technology-and-security.md` §6 (baseline controls, tiers, CISA help) and §9 (church notes); `../../reference/digital-compliance.md` §8 (breach notification) and §9 (PCI DSS), verified 2026-12-21. If faith-based, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Score each control:** Yes = 2, Partly = 1, No or Unknown = 0 (3nity default heuristic). Unknown counts as 0 because an unverified control can't be relied on. Show the total out of 26 and as a percentage.
2. **Assign the tier** (§6, 3nity default heuristic). The tier is the highest level where every control is Yes:
   - **Foundation:** MFA everywhere, password manager, backups tested, updates on, training at least yearly, offboarding checklist, payment verification.
   - **Enhanced:** Foundation plus access reviews, encryption, vendor security checks, written and tested incident plan, inventory.
   - **Advanced:** Enhanced plus outside assessment, monitoring, and penetration testing where data is highly sensitive. Ask about these only if Enhanced is met.
   If any Foundation control is not Yes, the tier is "Below Foundation"; say which controls block it.
3. **Top five risks.** Rank by how likely and how damaging, in this order of weight: no MFA on email, finance or admin accounts; untested or online-only backups; no payment verification (business email compromise); unsupported software; access left open after people leave. Raise the rank of anything touching children's, health, case or card data, and of client-safety exposure for people at targeted risk (§6 context). One plain sentence each on what could happen.
4. **Incident readiness.** Check the plan covers: contacts (IT help, insurer, counsel, bank), containment steps, restore from backup, and notification of affected people, law enforcement, insurers and funders. On notification: every state, DC and the territories have breach-notification laws; neither verified source says nonprofits are exempt, and coverage depends on each state's definition, so confirm by state (§8, verified 2026-12-21). Don't state a deadline; none is in the reference.
5. **Cyber insurance.** Treat it as risk transfer after controls are in place (§6). Ask the org to check its policy's control requirements and exclusions with its broker. Don't say whether a policy covers an event.
6. **Card payments.** If cards are taken, note that any organization accepting cards must comply with PCI DSS; v4.0.1 is the only supported version, and a fully outsourced hosted donation page may fit SAQ A. The processor or acquirer decides which SAQ applies (§9, verified 2026-12-21).
7. **90-day plan.** Days 1–30: free or low-cost Foundation gaps (MFA, payment verification, offboarding list, updates). Days 31–60: backups with a restore test, password manager, training. Days 61–90: access review, written incident plan with a tabletop test, vendor check of the top three systems. Point to CISA's free services (§6).

## Church and ministry notes
- **Volunteer access:** volunteers with database, giving, streaming or website log-ins get named accounts (no shared log-ins), MFA, and removal when they step away. Two admins on each system, owned by the church (§9).
- **Children's data:** check-in systems, permission and medical forms and photos of minors limited to approved, screened workers (§9).
- **Directories and pastoral notes:** behind log-in, limited access, never exported casually.
Name the body that should approve the plan under the church's polity (`church.polity`); ask if unknown.

## Output format
### Cybersecurity readiness — {org.name}
Tier, score (x/26, %), one-paragraph summary.
### Scorecard
Table: Control | Answer | Points | Evidence or gap | Tier it belongs to
### Top five risks
Numbered, each with a one-line fix.
### Incident readiness
Checklist: Element | In plan? | Next step
### 90-day plan
Table: Window | Action | Owner | Cost (free / low / [estimate]) | Done when

## Rules
- Never claim the org is "secure" or "compliant"; describe controls in place.
- Never ask for passwords, keys or account details; tell the user to remove any pasted.
- Legal points only from `digital-compliance.md` with its verified date; keep UNCONFIRMED labels.
- Heuristic scoring is labeled.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `cybersecurity-readiness-scorecard` line from `../../shared/cta.md`.
