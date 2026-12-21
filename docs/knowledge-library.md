# Knowledge library

The `knowledge/` folder in each plugin gives the skills a grounding in published nonprofit practice, so their recommendations reflect what established sector guides advise rather than general web knowledge.

## Where it comes from

3nity keeps a private research library of public guides, toolkits and manuals from nonprofit associations, foundations, government agencies, accounting firms and church-leadership publishers, plus 3nity's own website-design research. Each knowledge file is a **distillation**: 3nity's own summary, in plain language, with numbered citations to the original guides (title, publisher and link).

What is and isn't in this public repo:

| In this repo | Not in this repo |
|---|---|
| 3nity's summaries, with citations | The original PDFs or their full text |
| Source titles, publishers and links | 3nity's proprietary methodologies |
| Paraphrased Google Ad Grants policy, with a verification date | Client data of any kind |

## Files

| File | Used by |
|---|---|
| `funding-streams.md` | funding-mix-check |
| `case-for-support.md` | case-for-support-review |
| `website-and-search.md` | nonprofit-seo-aeo-audit, ad-grants-compliance |
| `year-end-giving.md` | year-end-readiness-check |
| `faith-and-ministry.md` (in `shared/`) | all skills, when the org is faith-based |
| `nonprofit-org-health/knowledge/organizational-health.md` | organizational-health-assessment, infrastructure-scaling-plan |
| `nonprofit-org-health/knowledge/succession-and-sustainability.md` | succession-readiness-check, sustainability-dashboard, infrastructure-scaling-plan |
| `nonprofit-governance/knowledge/board-governance.md` | board-health-assessment, board-meeting-kit, founding-board-design, ed-evaluation-packet |
| `nonprofit-governance/knowledge/policies.md` | policy-gap-audit, political-activity-lobbying-guardrails |
| `nonprofit-governance/knowledge/strategic-planning.md` | strategic-planning-facilitator, kpi-dashboard-designer, mission-vision-values-workshop |
| `nonprofit-finance-compliance/knowledge/financial-management.md` | board-finance-packet, cash-runway-forecast, budget-variance-memo, audit-readiness-planner |
| `nonprofit-finance-compliance/knowledge/internal-controls.md` | internal-controls-scorecard |
| `nonprofit-finance-compliance/knowledge/grants-management.md` | grant-compliance-audit, grants-calendar-and-portfolio-risk, federal-award-readiness-check |

The files in the first rows (`funding-streams.md` and others without a plugin name) are in `nonprofit-growth/knowledge/`.

## Reference files (legal and tax facts)

The governance and finance plugins also have a `reference/` folder. These are not distillations of guides: they are facts compiled from **official government sources only** (irs.gov, the tax code, eCFR / Federal Register for 2 CFR 200, and state charity regulators), each with its source link and a verification date.

| File | Covers |
|---|---|
| `reference/irs-rules.md` | Form 990 types, due dates, penalties, e-file, revocation, 990-T, acknowledgments, noncash gifts, lobbying and political activity, excess benefit, 2026 deduction changes, church rules |
| `reference/federal-grants.md` | 2 CFR 200 thresholds (single audit, equipment, de minimis rate, procurement), closeout, subrecipients, SAM/UEI |
| `reference/state-solicitation.md` | State charitable solicitation registration; only rows confirmed from official state sites are filled in, the rest say "verify" |

Items that could not be confirmed are marked UNCONFIRMED or "verify". Re-verify reference files at least every 6 months and whenever the IRS, OMB or a state changes the rules. They are not legal or tax advice.

## Refresh cycle (research process)

1. Add new source documents to the private library.
2. Re-distill the affected knowledge file: original wording, short quotes only, every point cited, no statistics without their source and year.
3. Update the "Last updated" line and add a CHANGELOG entry.
4. Re-run the acceptance tests for the skills that use the file.

Google Ad Grants policy lives with its skill (`skills/ad-grants-compliance/reference/ad-grants-policy.md`) and should be re-verified against Google's help pages at least every 90 days.
