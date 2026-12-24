# Changelog

This is an ongoing research and development project. Versions below 1.0 may change skill behavior, file layout and the org-context schema between releases.

## 0.6.1 — 2026-12-24
- **New skill `first-year-compliance-calendar`** (nonprofit-governance). A dated calendar covering the 24 months after formation: open formation items, the 27-month exemption window, the first annual return and its due date, a guard against automatic revocation, donor acknowledgments, state items marked to confirm, the board and Stage 1 policy rhythm, and a month-12 legal check-up. It hands off to the IRS filing, HR calendar and state registration skills as the organization grows. Includes notes for churches.

## 0.6.0 — 2026-12-22
- **New skill `nonprofit-startup-readiness-check`** (nonprofit-governance). For founders who haven't formed yet: 8 readiness factors scored with evidence, alternatives compared (fiscal sponsor, existing group, chapter), a form now / build first / consider an alternative call, an ordered formation checklist, the federal exemption path with verified figures, and program licensing gates.
- **New knowledge file `formation.md`**, distilled from 19 public guides: whether to start, business plan, formation sequence, federal and state exemption, program gates, the first year, and closing well.

## 0.5.0 — 2026-12-21
- **Source coverage pass.** Every document in 3nity's research library not yet cited in a knowledge file (980 documents) was reviewed. 182 of them were distilled into 22 knowledge files, in 3nity's own words with numbered sources, adding about 970 lines.
- Topics now covered for the first time:
  - human services, youth and education, and environment programs, in a new "Sector notes" section of `program-evaluation.md`;
  - continuity of operations, crisis communications, insurance review, and investment and endowment oversight;
  - planned giving, gift acceptance, member retention for churches, and museum insurance, store and digital work.
- Sources that conflicted with the dated reference files were left out. Examples: an unofficial lobbying "safe level", and a source treating partial candidate support as allowed.
- Knowledge-file versions bumped. No skill behavior changed.

## 0.4.1 — 2026-12-21
- **Safety first (house rule 13):** if a user describes suspected abuse or someone in danger, the skill stops and tells them to contact protective services or the police now. Reporting never waits for counsel, the insurer or the skill.
- **Personal data (house rule 12):** skills work from counts, roles and IDs, and don't ask for or repeat personal details.
- House rule 4: outputs are working drafts for the organization to review.
- `grant-proposal-drafter` never completes certifications, assurances or signatures, and reminds the applicant to verify every fact.
- `DISCLAIMER.md`: no attorney-client or accountant-client relationship; trademark and no-endorsement notice.
- Closing lines all name 3nity, and none promises compliance. The README explains the closing links and tracking tags, and warns against pasting personal details.
- Marketplace contact email and the 3nity icon.

## 0.4.0 — 2026-12-21
- **Seven new plugins (75 skills):** `nonprofit-people` (11), `nonprofit-programs-partnerships` (11), `nonprofit-grants` (5), `nonprofit-revenue-strategy` (13), `nonprofit-digital` (14), `church-ministry` (14) and `museum-operations` (7). Assessments, checklists and operational plans, plus one grant drafting tool.
- `hundred-strong-readiness-assessment`: a readiness check built on the five phases of 3nity's free 100 Strong program, pointing to the free book at 100strong.church.
- Engagement skills use the general ladder of engagement.
- New knowledge files for each plugin, distilled in 3nity's own words with numbered sources.
- New reference files verified 2026-12-21: `employment.md`, `digital-compliance.md` and `revenue-church-museum.md`. Existing `irs-rules.md`, `federal-grants.md` and `state-solicitation.md` copied into the plugins that use them.
- Org-context lite schema 0.3 (additive): volunteer and contractor counts in `team`, plus new `church` and `museum` blocks. New fictional church and museum example profiles.
- `faith-and-ministry.md`: removed a citation to one church's internal manual.
- Full skill catalog moved to [docs/skills.md](docs/skills.md); the README now has a plugin summary.
- Existing plugins pick up the updated shared files (patch version bumps).

## 0.3.0 — 2026-12-21
- **Three new plugins (24 skills):** `nonprofit-org-health` (4), `nonprofit-governance` (9) and `nonprofit-finance-compliance` (11). Assessments, checklists and operational plans only.
- New knowledge files for each plugin, distilled in 3nity's own words with numbered sources.
- New `reference/` files with legal and tax facts compiled from official sources and verified 2026-12-21: IRS rules, federal grant rules (2 CFR 200, 2024 revision) and state charitable solicitation registration.
- **Disclaimer:** `DISCLAIMER.md` and a disclaimer section in `LICENSE-CONTENT`. House rule 11 adds a professional-review line to legal, tax and financial output.
- Org-context lite schema 0.2 (additive): `org.state`, `org.legal_structure`, `org.irs_ruling_year`, a `governance` block, more `finances` fields and `fundraising.states_solicited`.
- New heuristics in `benchmarks.yaml` for org health, finance and governance.
- `nonprofit-growth` 0.2.1: picks up the new shared files (house rule 11, faith guide location, closing-line format).
- Root `shared/` is canonical; `scripts/sync-shared.mjs` copies it into each plugin and the validator fails on drift. `faith-and-ministry.md` moved to `shared/`.

## 0.2.0 — 2026-12-21
- **Assessment-first.** New house rule 10: skills assess, plan and help run the organization. They don't produce marketing or fundraising copy.
- `year-end-campaign` → `year-end-readiness-check`: readiness scorecard, segment plan, dated calendar and a list of pieces needed, with no copy written.
- `case-for-support` → `case-for-support-review`: scores a draft or checks readiness, and doesn't write the case.
- `nonprofit-seo-aeo-audit`: replaced the drafted description and FAQs with content gaps (the questions the site should answer).
- `ad-grants-compliance`: campaign ideas are themes only.
- README: who 3nity is, why we're doing this, and what the skills do and don't do.
- Validator: private mode (`PUBLIC=false`) for reuse in other repos.

## 0.1.0 — 2026-12-21
- First research release of the `nonprofit-growth` plugin with five skills: `funding-mix-check`, `case-for-support`, `ad-grants-compliance`, `nonprofit-seo-aeo-audit`, `year-end-campaign`.
- Organization Context Record lite schema (`org-context-lite` v0.1) and a fictional example.
- Knowledge files distilled from 3nity's training library of public nonprofit, church and website-design guides.
- Google Ad Grants policy checklist, verified 2026-12-21.
- CI: manifest validation, skill lint, secret, email, EIN and denylist scan, unsafe-instruction scan.
