---
name: social-media-health-check
description: Assess a nonprofit's, ministry's or church's social media: platform fit, posting consistency, engagement versus reach, content mix balance, response and moderation practice, accessibility, photo consent and account security; produce a scorecard and fixes. Use for "social media audit", "is our social working", "which platforms should we keep".
---

# Social Media Health Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A per-platform scorecard, a keep / fix / retire call for each platform, a content mix balance by theme category, a practice checklist (response, moderation, accessibility, consent, account control), and an ordered fix list. It doesn't write posts, captions, hashtags, post ideas or a content calendar (rule 10). Content advice stays at the level of theme categories and their share of posts.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, audiences, goals, programs, digital.social, team.marketing_staff_fte, team.active_volunteers.

Ask in one numbered message (skip what's known):
1. Which platforms are active, and what is each one for (awareness, community, volunteers, giving, guests)?
2. For the last 90 days on each: number of posts, reach or impressions, interactions (comments, shares, saves), link clicks, and any sign-ups or gifts traced to social.
3. Roughly what share of posts falls into each theme: mission and impact stories, education about the issue, people and community, calls to action (give, volunteer, attend), behind the scenes, partner and sponsor recognition, events?
4. Who answers comments and messages, and how fast? Is there a written moderation policy and a crisis plan?
5. Do posts carry image descriptions (alt text) and captioned videos?
6. Do you post photos of children, clients or vulnerable people? How is permission collected and stored?
7. Who holds the logins? Is there more than one admin, and are the accounts owned by the org rather than one person?
8. How many staff or volunteer hours a week go into social?

Reference: `../../knowledge/digital-marketing.md` (Section 3 channel roles, Section 6 social health, Section 8 benchmarks, Section 9 church notes), `../../knowledge/website-and-search.md` (Section 4 consistent descriptions, Section 6 accessibility). Faith-based: `../../shared/faith-and-ministry.md` Sections 4–5.

If the website is known, fetch the homepage (org's own site only) and note which social links appear and whether any point to abandoned accounts. Don't fetch the social platforms themselves.

## Steps
1. **Platform fit.** For each platform: its stated job, whether the priority audiences are there (from what the user says), and whether the team can sustain it. Start with one or two that serve the goals (Section 6). Call each Keep, Fix or Retire, with the reason. A platform that takes time and feeds no goal is a Retire candidate.
2. **Consistency.** Posts per week over 90 days, and the longest gap. Flag gaps of several weeks, outdated profile details, and abandoned accounts still linked from the site. A rhythm the team can keep beats a higher number.
3. **Engagement versus reach** (arithmetic): interaction rate = interactions ÷ reach; click rate = link clicks ÷ reach; and off-platform results (sign-ups, gifts, volunteers) per 90 days. Compare platforms with each other and with the org's own prior period. Follower count alone is a vanity measure. No industry rates unless the user supplies a dated, cited figure.
4. **Content mix.** Table the share by theme category. Flag imbalance (3nity default heuristic): calls to action above about a third of posts, or no mission and impact stories at all. Recommend a target mix by category only.
5. **Response and moderation.** Who answers, typical response time, written moderation policy explaining when comments are removed, listening to what people say about the cause, a crisis plan. Mark each Present / Partial / Missing.
6. **Accessibility.** Alt text on images, captions on videos, key information not only inside images, readable hashtags with each word capitalized (3nity practice note). Mark each.
7. **Safety and consent.** Written permission before posting close-up photos of individuals; for minors, written permission from a parent or guardian, stored where staff can find it; no names, schools or locations that identify children or clients; first names only in captions unless the person is staff (faith-and-ministry.md Section 4; 3nity practice note). Tie this to the org's child protection or media consent policy; if there isn't one, recommend `policy-gap-audit`.
8. **Account control.** Accounts registered to an org email, at least two admins, two-step verification on, a list of who has access, access removed when people leave (3nity practice note).
9. **Score each platform 1–4** (3nity default heuristic, `../../shared/benchmarks.yaml` → `org_health.maturity_levels`) on fit, consistency, engagement and results.
10. **Fixes.** Safety and account control first, then retire or refocus platforms, then measurement (tagged links to the site), then mix and rhythm. Each fix: what, owner, time frame.

## Churches and ministries
Use congregation and outreach language. Separate "has a page" from "uses it well" (digital-marketing.md Section 9). Check that service times and plan-a-visit links match the website, and that photos from worship, kids and youth ministry follow the consent steps. Ask who approves posts under the church's polity.

## Output format
### Social media health check — {org.name}
One paragraph: platforms, overall state, the biggest issue.
### Platform scorecard
Table: Platform | Job | Score (1–4) | Posts/week | Interaction rate | Off-platform results | Keep / Fix / Retire
### Content mix
Table: Theme category | Current share | Target share
### Practice checklist
Table: Practice | Status | Fix
### Fixes in order
### What you'd need produced or managed
One line each (for example, a media consent form, a moderation policy, ongoing posting on [n] platforms at [n] per week). Describe; don't write posts.

## Rules
- No posts, captions, hashtags, post ideas or calendars. Theme categories only.
- Never invent reach or engagement figures; [not measured] is a finding.
- If consent for minors' photos is missing, list it as a fix, not as a legal conclusion. If the deliverable recommends consent or moderation policies, add the rule 11 review line.

## Close
End with the `social-media-health-check` line from `../../shared/cta.md`.
