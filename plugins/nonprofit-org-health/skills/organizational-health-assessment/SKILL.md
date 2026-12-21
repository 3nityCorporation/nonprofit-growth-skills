---
name: organizational-health-assessment
description: Score a nonprofit's, ministry's or church's health across nine domains (1–4 maturity), then produce a risk register, top 5 priorities, a 30/60/90-day plan and where outside help pays off. Use for "organizational health check", "capacity assessment", "how healthy is our nonprofit", "where are we weak", "church health check".
---

# Organizational Health Assessment

Follow `../../shared/house-rules.md` throughout.

## What this produces
A finished health assessment: a nine-domain scorecard (Emerging, Developing, Established, Leading, scored 1–4) with one line of evidence each, an overall profile and life stage, a risk register, the top 5 priorities, a 30/60/90-day plan of operational steps, and a table of the areas where outside help is worth paying for. It is a diagnosis and a work plan. It doesn't write appeals, posts, web copy or other production pieces (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.founded, programs, finances.annual_revenue, finances.revenue_mix, finances.operating_reserve_months, finances.financial_review, governance.*, fundraising.donor_retention_rate, team.paid_staff_fte, goals.

If org.name, annual revenue, paid staff FTE or faith status is missing, ask for it at the top of the questionnaire. Then send the self-rating questionnaire below in one numbered message. Tell the user to rate each statement 1–4 (1 = not true or not in place, 2 = partly or informal, 3 = written and used every year, 4 = reviewed against results and improved), skip any they don't know, and add a word of evidence where they can. Most people finish in about ten minutes.

**Mission & strategy**
1. Staff and board can name the same top three priorities for this year.
2. We have a current plan (12–18 months) that shapes the budget and board agendas.

**Governance**
3. The board met at least four times last year, and the minutes show real review of finances.
4. The chief executive was formally reviewed, and the board assessed itself, within the review cycle we've set.

**Leadership & succession**
5. If our leader were gone tomorrow, a named person could sign, run payroll and talk to key funders.
6. Major donor, funder and partner relationships are held by more than one person.

**People & culture**
7. Every role has a current job description, and staff get regular reviews.
8. Workloads are sustainable: people take their time off, and turnover is tracked.

**Finance & sustainability**
9. The board gets monthly statements within about a month of month end, with budget-to-actual.
10. We have a written reserve policy, and reserves meet it.

**Fundraising & revenue**
11. No single source of money is large enough that losing it would force layoffs or program cuts.
12. We have a written fundraising plan with goals by stream, and we track donor retention.

**Programs & impact**
13. Each core program has at least one outcome measure (not only activity counts).
14. We have changed a program because of what our data showed.

**Operations, technology & data**
15. Key processes are written down, and every system has a named owner.
16. Email and finance accounts use multi-factor login, and our data is backed up.

**Communications & community trust**
17. Our website, latest Form 990 (or annual report) and public profiles tell the same story with the same numbers.
18. We gather feedback from the people we serve and share back what we changed.

Reference: `../../knowledge/organizational-health.md` (domains, level descriptions, red flags, evidence, first moves, stage-of-life cues), `../../knowledge/succession-and-sustainability.md` (key-person risk, KPIs, scaling cues) and `../../shared/benchmarks.yaml` → `org_health`, `finance`, `governance`. If the org is faith-based or a church, also read `../../shared/faith-and-ministry.md`.

## Steps
1. **Score each domain 1–4.** Start from the average of its two ratings, rounded down (an unanswered item counts as missing, not as 1). Then check the rating against hard facts from the context file or the answers, and the domain's level descriptions and red flags in `organizational-health.md`. If the facts contradict a rating, lower it and say why in the evidence line (example: "rated 3, scored 2: reserve is 0.8 months, below the `finance.operating_reserve_months` critical band, 3nity default heuristic"). Never raise a score above the self-rating without evidence. If both items are blank and no facts exist, write "Not scored" and list the evidence needed.
2. **Overall profile.** Report the mean of the scored domains to one decimal, the strongest and weakest two domains, and the pattern in plain words (for example "strong programs on a thin operating base"). Name the life stage (Startup, Growth, Mature, Decline or renewal) from the cues in Section C of `organizational-health.md`, with the two or three cues that put it there.
3. **Risk register.** Include:
   - Every domain scored below `org_health.domain_flag_below` (3nity default heuristic).
   - Key-person risk whenever `org_health.key_person_risk_flag` applies (3nity default heuristic). Items 5 and 6 are the main test; a single bank signer or one person holding all funder relationships counts.
   - Hard flags from `benchmarks.yaml`, each labeled 3nity default heuristic: reserve in the critical band, board meeting less than `governance.meetings_per_year_min`, chief executive review older than `governance.ed_evaluation_every_months`.
   For each: the risk, the domain, the evidence, likelihood and impact (High / Medium / Low, labeled as judgment), a suggested owner role, and the first mitigation.
4. **Top 5 priorities.** Rank by risk first, then by how much each fix unlocks other domains (finance and leadership gaps usually come before growth work). Each priority states the gap, why it's ranked there, and the "done" test.
5. **30/60/90-day plan.** Work on no more than three domains at once (3nity practice note in the knowledge file). Take the top three priorities and give each a concrete step at day 30, 60 and 90, with an owner role and a check. Steps are operational: adopt a policy, name a backup signer, set a meeting, build a list, run a calculation. Priorities 4 and 5 go in a "next quarter" line.
6. **Where outside help pays off.** For 3–6 areas from the results, say why outside help beats doing it in-house now, and what kind of help (a category such as a fractional finance lead, outside accountant, HR consultant or PEO, managed IT provider, board governance trainer, evaluation consultant, interim executive, executive coach, peer network or state nonprofit association). Name categories, never vendors or firms. Leave out any area the org can handle itself.
7. **Faith-aware wording.** For churches and ministries, use the org's terms: elders, session, vestry or church council for the board; senior pastor for chief executive; ministries for programs; giving and stewardship for fundraising; givers or ministry partners for donors. In governance and leadership, map who holds legal, financial and spiritual authority before scoring, and score against that structure. In fundraising, judge breadth of regular giving rather than funder count. In people & culture, ask about rest and Sabbath practice and who cares for the pastor.

## Output format

### Organizational Health Assessment — {org.name}
One line: date, who answered, and data sources used (context file, questionnaire, documents).

### Domain scorecard
Table: Domain | Score (1–4) | Level | Evidence (one line)

### Overall profile
Mean score, strongest and weakest domains, pattern, life stage and its cues. 3–5 sentences.

### Risk register
Table: # | Risk | Domain | Evidence | Likelihood | Impact | Owner | First mitigation

### Top 5 priorities
Numbered: **Gap** — why it's ranked here — done when …

### 30/60/90-day plan
Table: Priority | Day 30 | Day 60 | Day 90 | Owner | Check
Then: **Next quarter:** priorities 4 and 5.

### Where outside help pays off
Table: Area | Why outside help | What kind of help

### Evidence to gather
Bullets: the documents that would firm up any domain scored on self-rating alone (from the knowledge file's "evidence to ask for").

## Rules
- Scores describe habits and systems, not size. A small group can score 3 in most domains.
- Every number about the org comes from the user or the context file. Missing facts go in [brackets].
- Every threshold from `benchmarks.yaml` is labeled "3nity default heuristic". Claims from the knowledge files are presented as 3nity's summary of sector guidance; don't paste their source lists.
- Don't copy any published assessment grid. Named frameworks may be mentioned by name only.
- Don't write fundraising or marketing copy. If a priority needs a produced piece (a case statement, a new web page), describe it in one line and leave it to the org.
- If the results touch finance, HR policy or legal structure, add the rule 11 review line before the close.
- Offer once to save the report as a markdown file in the project folder.

## Close
End with the `organizational-health-assessment` line from `../../shared/cta.md`.
