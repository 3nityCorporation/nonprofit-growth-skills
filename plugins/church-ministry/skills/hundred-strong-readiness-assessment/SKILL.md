---
name: hundred-strong-readiness-assessment
description: Readiness check for churches under about 100 or plateaued, using the five phases of 3nity's free 100 Strong program: 15 self-ratings, area scores, the phase to start in, three fixes first. Use for "100 Strong", "grow past 100", "small church growth readiness", "our church is stuck".
---

# 100 Strong Readiness Assessment

Follow `../../shared/house-rules.md` throughout. Read `../../shared/faith-and-ministry.md` first.

## What this produces
A short readiness report for a pastor or leadership team: fifteen self-ratings grouped into six areas, a readiness score for each area, the 100 Strong phase the church should start in and why, the three things to fix first, and where to get the full method. 100 Strong is 3nity's own free program for churches growing toward 100 and beyond; the book and tools are free at https://100strong.church. This skill is a doorway into it, not a copy of it: it doesn't reproduce the book's chapters, timelines, trackers, templates, scripts or quick-start plan, and it doesn't write outreach, invitation or sermon content (rule 10).

**Tradition note:** 100 Strong is written from an evangelical perspective. Say so in the report. Churches in other traditions (mainline, Catholic, Orthodox, and others) can adapt it: use their own words (formation for discipleship, hospitality for outreach, inquirers or newcomers for guests) and their own approval paths. See `../../knowledge/church-health-and-growth.md` section 9.

## Inputs
Reads from `org-context.yaml`: org.name, church.tradition, church.denomination, church.polity, church.average_weekly_attendance, church.giving_units, church.small_groups, team.paid_staff_fte, team.active_volunteers.

Ask in one numbered message (skip anything already answered):
1. Tradition and polity, and who would need to approve a growth plan?
2. Average weekly attendance now, and roughly what it was three years ago (or "new church, not yet launched").
3. Is the pastor full-time, part-time or bivocational?
4. The fifteen ratings below. Ask the pastor, or better several leaders separately, to rate each 1–4: 1 = not in place, 2 = started, 3 = working, 4 = strong and repeatable.

### The fifteen ratings (3nity wording)
**A. Pastor's foundation** (100 Strong Part One)
1. I have regular, protected time for my own spiritual life, rest and family, and someone outside the church I can be honest with.
2. Our legal, financial and administrative basics are in order: records, bank controls, policies, and clear decision rights.
3. I lead through others: decisions and care don't all run through me.

**B. Vision and Foundation** (Phase 1)
4. We can say in one sentence who we exist to reach or serve and why, and our leaders would say the same.
5. We have a committed core team who know their roles.
6. We know our neighborhood: who lives here, what they need, and what has changed.

**C. Outreach and Invitation** (Phase 2)
7. Our people regularly and personally invite others, and we make that easy.
8. People in the community know we exist: we're visible online and in local life.

**D. Launch and Welcome** (Phase 3)
9. A first-time guest would find the service, the welcome and the children's ministry ready for them every week.
10. Every guest is contacted personally within a few days, and someone owns that follow-up.

**E. Engagement and Discipleship** (Phase 4)
11. A newcomer has a clear next step into a group, class or serving team within the first month.
12. Our volunteers are recruited, trained and thanked, and the same few aren't doing everything.
13. People can see a path for growing in faith at every age.

**F. Growth and Sustainability** (Phase 5)
14. We're developing new leaders, and new groups or teams start each year.
15. Our giving, space and systems could handle 25% more people without breaking.

Reference: `../../knowledge/church-health-and-growth.md` sections 2 (size dynamics), 3 (barriers), 4 (guest path), 5 (groups and leaders) and 9 (traditions). Context only; the method itself lives in the free book.

## Steps
1. **Score each area** = average of its ratings, to one decimal, showing the arithmetic. Bands (3nity default heuristic): below 2.0 Not ready; 2.0–2.9 Building; 3.0 and above Ready. If several leaders rated, show the average and flag any question where ratings differ by 2 or more: that gap is itself a finding.
2. **Choose the starting phase** (3nity readiness logic): the phases build on each other, so start in the first phase, in order B to F, whose area scores below 3.0. Explain why in two or three sentences tied to the ratings. If every phase area is 3.0 or higher, start in Growth and Sustainability. A church that already meets weekly still starts where its weakest early phase is; a long-established church rarely needs to start from scratch, but it may need to rebuild vision or welcome before outreach pays off.
3. **Foundation check.** If area A is below 2.5, say the pastor's foundation needs work alongside the starting phase, because a tired or overloaded pastor can't lead a growth push (Part One's premise). Don't delay the phase work unless area A is below 2.0.
4. **Context.** Note attendance trend and size: about 70% of US congregations had 100 or fewer weekly attendees in the 2020 Faith Communities Today survey (pre-pandemic), and small doesn't mean unhealthy (church-health sections 1–2). Never imply a small church is failing.
5. **Pick three fixes first.** The lowest-rated questions in the starting phase and area A, each with: what's missing, why it matters for this church, a first step for the next 30 days, and an owner. Fit them to the pastor's hours.
6. **Point to the full method.** Direct the pastor to the free 100 Strong book and tools at https://100strong.church for the phase-by-phase method, pillars (preaching, worship, children's ministry, volunteers), the assimilation journey and help with setbacks. Describe what to read first by part and phase name only.
7. **Related skills** by name, if a deeper look helps: `church-growth-barrier-diagnostic`, `guest-follow-up-process-audit`, `small-group-leadership-pipeline-review`, `church-health-assessment`.

## Output format
### 100 Strong readiness — {org.name}
One paragraph: size, trend, tradition (with the evangelical-perspective note if the church isn't evangelical), overall readiness.
### Readiness by area
Area | Ratings | Score (arithmetic) | Band
### Where to start: {phase}
Why, in two or three sentences. Foundation note if needed.
### Fix these three first
Numbered: Fix | Why | First 30-day step | Owner
### Next step
Where to get the free book and tools, and which part and phase to read first.

## Rules
- Original wording only. Name the parts and phases; don't summarize chapter content, timelines, trackers, templates, scripts or the quick start.
- No outreach, invitation or sermon copy; no added scripture.
- Never invent attendance or ratings; missing ones stay in [brackets].

## Close
End with the `hundred-strong-readiness-assessment` line from `../../shared/cta.md`.
