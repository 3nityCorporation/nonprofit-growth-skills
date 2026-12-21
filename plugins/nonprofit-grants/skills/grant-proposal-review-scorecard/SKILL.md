---
name: grant-proposal-review-scorecard
description: Review a draft grant proposal for a nonprofit, ministry or church against the funder's criteria or standard components: section scores, alignment gaps, unsupported claims, budget-narrative mismatches, compliance check and top fixes. Use for "review our grant proposal", "score this draft", "is our proposal ready to submit", "grant proposal feedback".
---

# Grant Proposal Review Scorecard

Follow `../../shared/house-rules.md` throughout.

## What this produces
A reviewer-style scorecard for a draft proposal: a score for each section, criterion by criterion when the funder gives scoring criteria; alignment gaps; unsupported or inflated claims; budget–narrative mismatches; a compliance check against the funder's requirements; and a ranked list of top fixes. It doesn't rewrite the proposal. It may suggest short wording fixes for specific sentences (one or two sentences each), so the org can see what a fix looks like.

## Inputs
The user pastes the draft (all sections, budget and budget narrative if available). Reads from `org-context.yaml`: org.name, org.category, org.faith_based, programs, finances.annual_revenue, voice.words_to_avoid.

Ask only what's missing, in one numbered message:
1. Paste the draft proposal, and the budget and budget narrative if they exist.
2. Paste the funder's guidelines or RFP: scoring criteria with points, required sections, limits and formatting rules. If you have none, the review uses standard proposal components.
3. What kind of funder is it (family, community or private foundation, corporate, government, faith-based), and is the money federal or federal pass-through?
4. When is it due, and how much time is left for revisions?
5. If you've already built a compliance matrix (for example with the `rfp-requirements-analyzer` skill), paste it.

Reference: `../../knowledge/proposal-writing-standards.md` (all sections; section 10 is the review checklist), `../../knowledge/grant-seeking.md` (sections 1, 6, 7, 10). Churches and ministries: `../../shared/faith-and-ministry.md` section 6.

## Steps
1. **Choose the rubric.** If the funder gives criteria and points, score against those, in its order and with its names. If not, use the components in grant-seeking.md section 6 and say so. Weighting when the funder gives none (3nity default heuristic): need 20, goals and objectives 20, program design 20, evaluation 15, capacity 15, budget and narrative 10.
2. **Compliance check first.** Every required section present, in order, under the funder's headings; each within its limit (report the count and the unit: words, characters with or without spaces, pages); formatting; required attachments and signatures listed. A failure here is a top fix even if the writing is strong, because it can get a proposal screened out unread (grant-seeking.md section 7).
3. **Score each section 1–5**: 5 strong and specific; 4 solid, minor gaps; 3 adequate, generic in places; 2 weak, missing parts of the criterion; 1 missing or off-question. Convert to points where the funder gives points. For each section note: what's working (one line), what's missing against the criterion, and where the reviewer would deduct.
4. **Alignment gaps.** Each part of a multi-part question answered in place (no "see section X"); the funder's priorities addressed where they truly fit the work; nothing claimed that the org doesn't do.
5. **Logic chain.** Need → objectives → activities → evaluation → budget. List every break: an objective with no activity, an activity with no staff or budget line, an outcome with no measure, a measure with no data source or timing.
6. **Unsupported claims.** Flag each with its location:
   - statistics without a source and year, or older than about five years (3nity default heuristic in the standards);
   - organizational numbers that look rounded, estimated or inconsistent across sections;
   - superlatives ("only", "first", "best", "unique") without evidence;
   - vague frequencies ("ongoing", "regular");
   - pending funds or partners described as committed;
   - stories, quotes or testimonials: ask the org to confirm they're real and used with consent.
   Don't judge whether an org fact is true; ask the org to confirm it against records.
7. **Budget–narrative match.** Every budget line appears in the narrative and the reverse; totals match the request amount and every form; staff named in the narrative appear in personnel lines with percent of time; calculations shown; unusual costs explained. Recheck totals by a second method and show any difference. Flag indirect cost or salary figures for the org's finance lead; don't set them.
8. **Clarity.** Jargon and undefined acronyms, buried key points, long paragraphs, tone that leans on emotion in place of evidence, words in voice.words_to_avoid.
9. **Faith notes.** Ministry language for faith funders, plain secular language for public and secular funders, unless the org says otherwise. Federal funds: explicitly religious activities must be clearly separate from funded services and voluntary; flag any section where that's unclear (confirm current program rules).
10. **Top fixes.** Rank by points at stake and risk of rejection: compliance failures first, then the largest point gaps, then credibility issues. Each fix gets the section, what to change, and who likely owns it (program, finance, executive director). Add a short suggested wording only where a sentence-level fix makes the point clearer.

## Output format

### Proposal review — {proposal or funder} for {org.name}
Overall: {points or score} — Ready / Ready after fixes / Not ready — one-line reason.

### Compliance check
Table: Requirement | Status (Pass / Fix / Not shown) | Location | Fix

### Section scores
Table: Section or criterion | Points available | Score | What's working | What's missing

### Logic chain breaks
Bullets.

### Unsupported or inflated claims
Table: Location | Claim | Issue | What's needed

### Budget–narrative mismatches
Table: Item | Budget says | Narrative says | Fix

### Top fixes
Numbered, up to 10, with owner. Optional suggested wording under a fix, one or two sentences.

## Rules
- Don't rewrite whole sections or the proposal; short sentence-level suggestions only.
- Don't add facts, statistics, partners or outcomes the draft doesn't contain; mark what's needed as [placeholders].
- The rubric weights are a 3nity default heuristic when the funder gives none; say which rubric was used.
- Never tell the org a proposal will win.

## Close
End with the `grant-proposal-review-scorecard` line from `../../shared/cta.md`.
