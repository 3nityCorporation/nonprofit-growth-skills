# Changelog

This is an ongoing research and development project. Versions below 1.0 may change skill behavior, file layout and the org-context schema between releases.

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
