---
name: digital-marketing-health-check
description: Score a nonprofit's, ministry's or church's digital marketing maturity across website, search, email, social, paid ads and Ad Grants, tracking and content capacity; find funnel gaps; list the top 5 fixes and what needs producing. Use for "digital marketing audit", "how healthy is our online presence", "where are we leaking online".
---

# Digital Marketing Health Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A one-page maturity scorecard for seven channels, a funnel view (awareness, engagement, conversion, retention) showing where supporters drop away, the top 5 fixes in order, and a table of what the organization would need produced or managed to close the gaps. It diagnoses. It doesn't write posts, emails, ads, page copy or a content calendar (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.website, org.category, org.faith_based, audiences, goals, fundraising.email_list_size, fundraising.active_donors_12mo, fundraising.recurring_donors, digital.*, team.marketing_staff_fte, team.paid_staff_fte, team.contractors.

Ask only what's missing, in one numbered message:
1. Website address, and who can update it (staff, volunteer, vendor)?
2. Email: which tool, about how many subscribers, and how often do you send?
3. Social: which platforms are active, and roughly how often do you post on each?
4. Paid and grant ads: Google Ad Grants status, and any paid ads (search, social) with a monthly budget?
5. Tracking: is Google Analytics 4 installed, and are completed donations and sign-ups counted as key events? Do campaign links carry UTM tags?
6. Capacity: who produces content, and how many hours a week across all of them?
7. For the last 12 months, any of these numbers you have: website users, new email subscribers, online gifts and online revenue, first-time online donors who gave again.

Reference: `../../knowledge/digital-marketing.md` (Sections 1–3 maturity stages, funnel and channel roles; 9 church notes), `../../knowledge/website-and-search.md` (Sections 1–3 site and donation page basics), `../../shared/benchmarks.yaml` → `org_health.maturity_levels` and `org_health.domain_flag_below`. Faith-based: `../../shared/faith-and-ministry.md` Section 4.

If the website is known, fetch the homepage and the donate page (only on the org's own site) and check: the five plain-text answers (who, what, who you serve, where, how to help), a visible Donate link, an email sign-up, and contact details. Record what you saw; never guess what you couldn't load.

## Steps
1. **Score each channel 1–4** (Emerging, Developing, Established, Leading; 3nity default heuristic, stages described in digital-marketing.md Section 1). Give the evidence for each score, or mark it [unknown] and score it 1 provisionally.
   1. **Website**: plain-text clarity, page per program, mobile, donate path, freshness.
   2. **Search**: program pages people can find, Google Business Profile, basic hygiene (titles, descriptions). Point deep work to `nonprofit-seo-aeo-audit`.
   3. **Email**: regular schedule, sign-up on every page, segmentation, welcome and donor paths.
   4. **Social**: one or two platforms that fit, steady rhythm, interaction and clicks rather than follower counts.
   5. **Paid and Ad Grants**: whether grant or paid traffic lands on matching pages and reaches a tracked conversion. Compliance belongs to `ad-grants-compliance`.
   6. **Tracking**: analytics on every page including giving pages, key events, tagged links, a monthly review.
   7. **Content capacity**: hours available versus what the channels in use demand; an owner per channel.
2. **Weight the basics.** Website, email and tracking carry more weight than social reach (digital-marketing.md Section 1). Any channel scored below `domain_flag_below` (3nity default heuristic) goes in the fix list. Overall stage = the lowest of website, email and tracking, because the weakest of those limits results most.
3. **Funnel gaps.** For each stage (digital-marketing.md Section 2), record the metric, the current value from the user, the data source and the leak it suggests. Where the user has no number, write [not measured] and treat that as a finding. Compare with the org's own prior year first; quote no industry rates.
4. **Channel questions** (Section 3): for each active channel, note its owner, its single main goal and the conversion it feeds. A channel with no owner or no conversion is a fix.
5. **Top 5 fixes.** Rank by effect on conversions and retention, then by effort. Each fix gets one line on what changes, an owner role and a time frame (this month, this quarter). Measurement fixes usually come first, because everything else depends on them.
6. **What you'd need produced or managed.** List the work the fixes require: pieces to produce (for example, a welcome series of [n] emails, program pages for [n] programs), setup work (key events, UTM sheet) and ongoing management (ad account, social posting). One line each, sized to their channels. Describe; don't write.
7. **Next skills to run.** Name the deeper skills that fit the weakest areas: `campaign-funnel-diagnostic`, `tracking-attribution-audit`, `donation-page-friction-audit`, `email-program-health-check`, `social-media-health-check`, `website-accessibility-audit`.

## Churches and ministries
Use congregation, giving and outreach language. The church funnel usually runs visit, connect, give; plan-a-visit forms, group sign-ups and online giving are the tracked actions (digital-marketing.md Section 9). Separate "has the tool" from "uses it well" (livestream, Facebook page, online giving). Ask who approves outreach under the church's polity.

## Output format
### Digital marketing health check — {org.name}
One paragraph: overall stage, strongest and weakest channel, the single biggest leak.
### Channel scorecard
Table: Channel | Score (1–4) | Stage | Evidence | Gap
### Funnel view
Table: Stage | Metric | Current value | Source | Leak it suggests
### Top 5 fixes
Numbered: fix, why, owner, time frame.
### What you'd need produced or managed
Table: Item | Type (produce / set up / manage) | Purpose | Audience | Size or frequency
### Next skills to run

## Rules
- Scores rest on evidence the user gave or pages you fetched. Unknown is a finding, not a guess.
- No industry benchmark rates unless the user supplies a dated, cited figure.
- Don't write marketing copy, post ideas or calendars. Describe the pieces needed.
- If the report raises email, privacy or accessibility compliance items, add the rule 11 review line.

## Close
End with the `digital-marketing-health-check` line from `../../shared/cta.md`.
