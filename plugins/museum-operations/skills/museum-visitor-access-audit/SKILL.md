---
name: museum-visitor-access-audit
description: Audit a museum's visitor access across seven types: physical, sensory, cognitive, language, price, hours and digital/website. Covers ADA Title III, Title II and HHS 504 where government-funded, WCAG versions, and why overlay widgets aren't a fix. Prioritized fixes. Use for "accessibility audit", "is our museum accessible", "ADA check", "website accessibility".
---

# Museum Visitor Access Audit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A checklist audit of the museum's access in seven areas, the legal context that applies to it, and a prioritized fix list that separates quick, low-cost fixes from capital projects. It frames access as removing barriers for everyone. It doesn't write web copy, label text or signage text; it says what each needs to do.

## Inputs
Reads from `org-context.yaml`: org.name, org.website, org.category, org.faith_based, org.legal_structure, org.region, museum.discipline, museum.annual_visitors, museum.receives_federal_funds, programs, team.paid_staff_fte.

Ask in one numbered message (skip anything already answered):
1. Building: entrances, parking, routes between galleries, lifts or ramps, restrooms, seating. Any historic-structure limits?
2. What's in place now for visitors who are blind or have low vision, Deaf or hard of hearing, neurodivergent, or have limited English? (Large print, captions, assistive listening, audio description, touch objects, quiet hours, sensory guides, translated materials.)
3. Admission prices, free or reduced programs (free days, community or library passes, benefit-card programs), and opening hours.
4. Does the museum run programs under a contract with, or receive grants from, a state or local government? Any HHS grants?
5. Website: ticketing platform, any accessibility plug-in or overlay in use, and whether anyone has tested the site with a screen reader or keyboard only.
6. Has the museum gathered feedback from disabled visitors or community groups? What did they say?

If `org.website` is known, you may review the museum's own site pages (home, visit, tickets, accessibility page) for the digital checklist. Fetch nothing else.

Reference: `../../knowledge/museum-operations.md` Section 7 (seven access types and notes) and Section 9 (access review in exhibition design). `../../reference/digital-compliance.md` items 3 (ADA Title II web rule, Title III, HHS 504, religious exemption), 4 (WCAG versions) and 11 (FTC accessiBe order), all verified 2026-12-21.

## Steps
1. **Legal context** (reference items 3 and 4, verified 2026-12-21). State only what applies:
   - **Title III:** covers public accommodations (confirm the museum's status with counsel; the reference doesn't list museums). DOJ has no regulation setting technical web standards for Title III; its 2022 guidance says online offerings must be accessible and points to WCAG as helpful, not mandatory.
   - **Title II via government contracts:** if the museum delivers services for a state or local government, the government must ensure Title II compliance, including WCAG 2.1 AA for web content. Deadlines (after the April 20, 2026 interim rule): population 50,000+ April 26, 2027; under 50,000 and special districts April 26, 2028.
   - **HHS Section 504:** HHS grant recipients must meet WCAG 2.1 AA: 15+ employees by May 11, 2027; under 15 by May 10, 2028.
   - **WCAG version:** the US rules above require 2.1 AA; 2.2 AA also meets 2.1 AA except the removed 4.1.1 Parsing criterion. Recommend testing to 2.2 AA as 3nity practice.
   - **Religious exemption:** if the museum is run or controlled by a religious organization, Title III doesn't apply, but other duties may (reference item 3 notes, some UNCONFIRMED).
2. **Audit seven access types** (knowledge Section 7). For each item mark **Yes / Partial / No / Unknown**:
   - **Physical:** parking, accessible entrance, step-free routes, ramps and lifts, seating along the route, accessible restrooms, case and label heights, reach to interactives.
   - **Sensory:** print size and contrast, lighting, captions on all media, audio description, assistive listening, touch objects, quiet or low-stimulus times.
   - **Cognitive:** plain-language labels, clear wayfinding, layered information, pre-visit guides (visual stories, what to expect).
   - **Language:** languages spoken locally, key materials translated, multilingual staff or volunteers.
   - **Price:** free or reduced options, fees posted openly, how passes are obtained without stigma.
   - **Hours:** times that fit working families and school groups, any evening or weekend access.
   - **Digital:** accessibility page with practical visit information; keyboard-only navigation; alt text; captions; color contrast; form labels and errors; accessible ticketing checkout; online collection access. If you reviewed the site, cite the page for each finding.
3. **Overlay widgets.** If an overlay or "one-line fix" plug-in is in use or being considered, say that it doesn't replace fixing the site itself, and cite reference item 11: the FTC's 2025 accessiBe order ($1 million) over claims its AI plug-in made sites WCAG-compliant, with a claims process announced December 17, 2026. Recommend fixing the source code and testing with real assistive technology users.
4. **Lived experience.** Weigh feedback from disabled visitors above the checklist (knowledge Section 7). If none exists, make gathering it a priority action.
5. **Prioritize fixes.** Group: **Quick and low-cost** (signage, large-print guides, website alt text, posting prices, staff training), **Planned** (captioning backlog, assistive listening, pre-visit guides, translations), **Capital** (lifts, restrooms, entrances). Within each, rank by number of visitors affected and legal exposure. Each fix: owner, cost band, by when.
6. **Exhibition tie-in.** Recommend an access review at the design phase of every new exhibition (knowledge Section 9).

## Output format

### Visitor access audit — {org.name}
One paragraph: legal context in one sentence, strongest and weakest access types.

### Legal context
Bullets that apply, with dates.

### Access checklist
One table per access type: Item | Status | Evidence | Fix

### Overlay note
Only if relevant.

### Prioritized fixes
Table: Priority | Fix | Access type | Group | Owner | Cost band | By when

## Rules
- Don't say the museum or site is "ADA compliant"; report findings and gaps.
- Legal dates and standards only from `digital-compliance.md` with the verified date.
- Barrier removal for everyone; no demographic quotas (knowledge Section 7).
- No web copy, label text or signage text; describe what's needed.
- No vendor names.

## Close
Offer once to save the audit as markdown in the project folder. Put the house-rule 11 professional-review line just before the closing line. End with the `museum-visitor-access-audit` line from `../../shared/cta.md`.
