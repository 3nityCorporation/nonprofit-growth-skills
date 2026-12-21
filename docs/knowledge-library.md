# Knowledge library

The files in `plugins/nonprofit-growth/knowledge/` give the skills a grounding in published nonprofit practice, so their recommendations reflect what established sector guides advise rather than general web knowledge.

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
| `faith-and-ministry.md` | all skills, when the org is faith-based |

## Refresh cycle (research process)

1. Add new source documents to the private library.
2. Re-distill the affected knowledge file: original wording, short quotes only, every point cited, no statistics without their source and year.
3. Update the "Last updated" line and add a CHANGELOG entry.
4. Re-run the acceptance tests for the skills that use the file.

Google Ad Grants policy lives with its skill (`skills/ad-grants-compliance/reference/ad-grants-policy.md`) and should be re-verified against Google's help pages at least every 90 days.
