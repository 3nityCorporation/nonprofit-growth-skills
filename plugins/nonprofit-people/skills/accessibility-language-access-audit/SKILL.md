---
name: accessibility-language-access-audit
description: Audit a nonprofit's, ministry's or church's physical, program, communications, digital and language access, with legal context (ADA Title III, church exemption, Title II and HHS 504 web deadlines, WCAG) and a pass/fix table. Use for "accessibility audit", "is our website accessible", "ADA check", "language access plan", "interpretation and translation".
---

# Accessibility and Language Access Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A pass/fix table across five areas (physical, program, communications, digital, language access), a short statement of which federal accessibility rules may reach the organization, and a prioritized fix list. It points to the recognized facility checklist rather than replacing it, and it doesn't rewrite web pages or materials.

## Inputs
Reads from `org-context.yaml`: org.name, org.website, org.category, org.faith_based, org.legal_structure, org.region, programs, finances.federal_awards_annual, digital.cms, team.paid_staff_fte.

Ask only what's missing, in one numbered message:
1. Where do you serve people (your own building, rented sites, homes, online)? Has anyone walked the site with an accessibility checklist?
2. Do you receive federal funds (especially HHS grants) or deliver services under a state or local government contract?
3. Which languages do people you serve, or want to serve, speak? How do you handle interpretation and translation today?
4. Who has bilingual skills on staff, and are they asked to interpret?
5. Have you received or turned down any accommodation or language requests in the past year?
6. Has your website been checked for accessibility? Do you use an accessibility overlay or widget?
7. How many employees do you have?

Reference: `../../knowledge/equity-and-access.md` sections 1–4 and 8, `../../reference/digital-compliance.md` items 3, 4, 5 and 11, and `../../reference/employment.md` item 6 (all verified 2026-12-21).

## Steps
1. **Legal context** (reference only, verified 2026-12-21; state which apply and say "confirm with counsel"):
   - ADA Title III covers public accommodations. DOJ says the ADA reaches goods and services offered on the web but has no Title III regulation setting technical web standards; WCAG is offered as guidance.
   - Religious organizations, entities they control, and places of worship are exempt from Title III (42 U.S.C. 12187). That exemption covers only Title III; Section 504 (if federally funded), Title II through a government contract, state law, and ADA Title I as an employer may still apply (those other sources are UNCONFIRMED in the reference).
   - Government contractors: the Title II web rule requires WCAG 2.1 AA, and reaches content governments deliver through contractors. Deadlines: April 26, 2027 (populations 50,000+) and April 26, 2028 (under 50,000 and special districts).
   - HHS recipients: WCAG 2.1 AA under 45 CFR 84.84 by May 11, 2027 (15+ employees) or May 10, 2028 (fewer than 15).
   - WCAG 2.2 is the latest (2023); meeting 2.2 AA also meets 2.1 AA, except the removed 4.1.1 Parsing criterion.
   - ADA Title I (employees) starts at 15 employees (employment.md item 6).
   - Federal-funding language-access duties are not in the verified references: flag for counsel.
2. **Physical access.** Point the org to the ADA National Network's checklist for existing facilities (approach and entrance, getting to goods and services, toilet rooms, other amenities). Record its findings, plus parking and drop-off, step-free routes, seating space, quiet space, signs, lighting and an evacuation plan for people who can't use stairs.
3. **Program access**: registration and event forms ask what support people need; accommodations arranged and tracked; alternate ways to apply (phone, paper, in person); barriers such as hours, transit and documents at intake.
4. **Communications**: plain language; large print and screen-reader-ready formats; captions and transcripts for video; sign language interpreters on request; images reviewed for inclusiveness.
5. **Digital.** If the org has a website, you may fetch a few of its own pages (home, donate or register, a program page, contact) and check what HTML shows: page language set, heading order, image alt text present, link text that makes sense, form labels, captions on embedded video. Say this is a sample, not a conformance audit; full testing needs keyboard and screen-reader checks, ideally by people with disabilities. Overlays: the FTC's 2025 order against accessiBe ($1 million) alleged its AI plug-in didn't consistently make sites WCAG-conformant (digital-compliance item 11). Don't treat an overlay as a fix.
6. **Language access** (knowledge section 4): a written plan (needs, services, notice, training, evaluation); interpretation (spoken or signed, real time) and translation (written) planned and budgeted separately; trained interpreters for legal, medical, safety, financial or eligibility matters; never children as interpreters except in an emergency, and avoid family members; qualified human translation for vital documents; free-help notices in top languages; vetted phone or video vendors; bilingual staff given training, time and, where policy allows, extra pay.
7. **Score and prioritize.** Pass / Fix / Unknown per item. Flag for action (3nity default heuristic): no written language approach where many residents speak another language, any unmet accommodation request in the past year, or no website check in the past year. High priority: anything with a dated legal deadline that applies, safety, and vital documents.

## Churches
Use worship and ministry terms. Common starting points: large print and audio for liturgy or lyrics, captioned livestreams, a hearing loop, step-free access to the sanctuary and children's areas. Note the Title III exemption honestly, and that most churches want their buildings open to all anyway.

## Output format
### Access audit — {org.name}
One paragraph: which rules may apply, biggest gaps.
### Legal context
Bullets with dates and the verified date.
### Pass/fix table
Table: Area | Item | Status (Pass / Fix / Unknown) | Evidence | Fix | Priority
### Fix first
Numbered, top 5, owner and date.

## Rules
- Legal rules and dates only from the reference files; keep UNCONFIRMED labels.
- Never call the org or its site "compliant" or "ADA certified".
- Only fetch the org's own website; don't rewrite its pages.

## Before you deliver
Check:
- Every area has at least one row, and Unknowns name who can find out.
- Legal context lists only rules that may apply to this org, with dates and the verified date.
- The website check is labeled a sample, not a conformance audit.
- No overlay is recommended as a fix.
- Language access separates interpretation from translation and rules out child interpreters.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `accessibility-language-access-audit` line from `../../shared/cta.md`.
