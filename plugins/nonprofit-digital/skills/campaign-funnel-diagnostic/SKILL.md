---
name: campaign-funnel-diagnostic
description: Diagnose one nonprofit, ministry or church campaign's funnel from the user's stage numbers (reach, clicks, page views, conversions, gifts, repeat): stage conversion rates with arithmetic, the leakiest stage, likely causes and test hypotheses. Use for "why didn't our campaign convert", "where did people drop off", "campaign funnel analysis".
---

# Campaign Funnel Diagnostic

Follow `../../shared/house-rules.md` throughout.

## What this produces
A funnel table for one named campaign with every stage-to-stage rate worked out, a data-quality check, the leakiest stage and why it was picked, the likely causes to confirm, and a short test plan written as hypotheses. It doesn't write new ads, emails, subject lines or page copy (rule 10); a test describes what to change, not the words.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, digital.donation_platform, digital.ga4_installed, digital.google_ad_grants, fundraising.average_gift.

Ask in one numbered message (skip what's answered):
1. Campaign name, goal (gifts, dollars, sign-ups, registrations), dates and channels used.
2. Numbers for each stage you have, for the same date range:
   - Reach: people sent to or shown (emails delivered, impressions, mail pieces).
   - Clicks: link clicks to your site.
   - Landing page views or sessions.
   - Form starts (if your platform reports them).
   - Conversions: completed forms (gifts, sign-ups, registrations).
   - Gifts and dollars (if conversions aren't gifts).
   - Repeat: second gifts or recurring sign-ups from these donors, and over what window.
3. Where each number came from (email tool, ad platform, analytics, donation platform, CRM).
4. A comparison, if any: the same campaign last year, a similar campaign, or the target you set.
5. Split by channel or device, if you have it (for example, phone versus desktop conversion).

Reference: `../../knowledge/digital-marketing.md` (Section 2 funnel stages and warning signs, Section 4 donation page friction, Section 7 tracking and attribution, Section 8 benchmarks), `../../knowledge/website-and-search.md` (Section 3 donation pages). Faith-based: `../../shared/faith-and-ministry.md` Sections 4–5.

## Steps
1. **Lay out the funnel** in order, only with stages the user gave. Never fill a missing stage; write [not measured].
2. **Check the data first.** Flag before analysing:
   - A later stage larger than an earlier one (page views above clicks, gifts above form submissions): usually different sources, date ranges or double counting.
   - Analytics gifts that don't match the donation platform's count: a tracking gap; recommend `tracking-attribution-audit`.
   - Numbers from different date ranges or attribution windows.
   Say which rates are trustworthy and which are not.
3. **Compute each rate and show the arithmetic**: rate = next stage ÷ this stage, drop-off = 1 − rate. Example format: "Click rate = 1,240 ÷ 48,000 = 2.6%; drop-off 97.4%." Also compute overall conversion (conversions ÷ reach), revenue per click and average gift if dollars were given.
4. **Pick the leakiest stage**, using the strongest comparator available:
   1. The org's own prior campaign or last year (preferred).
   2. The target the user set.
   3. With no comparator, use mechanical signals (3nity default heuristic): page views below about 80% of clicks suggests slow loading, redirects or broken tags; fewer than half of form starts completed suggests form friction; no repeat gifts after 90 days suggests no follow-up path. Say the call is provisional until a baseline exists.
   Don't quote industry rates unless the user supplies a dated, cited figure.
5. **Likely causes for that stage.** List candidate causes and ask the user to confirm or rule out each; don't assert any. Common ones by stage:
   - Reach to click: audience fit, list health, timing, the promise in the message.
   - Click to page view: load speed on phones, redirects, links stripped of tags.
   - Page view to conversion: message match between ask and page, form length, forced accounts, payment options, mobile layout, trust signals (Section 4).
   - Conversion to repeat: thank-you timing, no follow-up path, recurring option hidden.
6. **Test ideas as hypotheses.** Two or three, each: "If we [change], then [stage rate] will rise, because [cause]." Give the metric, the minimum run (until each version has enough completions to compare, or at least one full send cycle), and the decision rule (keep, change, stop). One change at a time.
7. **Retention check.** If repeat isn't measured, make measuring it a fix: second-gift rate for first-time donors from this campaign over a stated window.

## Output format
### Funnel diagnostic — {campaign name} ({dates})
One paragraph: goal, overall result, the leakiest stage and the comparator used.
### Data check
Bullets: issues found and which rates are reliable.
### Funnel table
Table: Stage | Count | Source | Rate to next stage (arithmetic) | Drop-off | Comparator
### Leakiest stage and likely causes
Table: Possible cause | How to confirm | Confirmed? (ask the user)
### Test plan
Table: Hypothesis | What changes (described, not written) | Metric | Run length | Decision rule
### What you'd need produced
One line per piece the tests require (for example, a shorter form variant, a second landing page version). Describe; don't write.

## Rules
- Every rate shows its numerator and denominator.
- Never invent a stage count, a comparator or a cause. Causes stay "possible" until the user confirms.
- No industry benchmarks without a dated source the user provides.
- Tests describe the change. No ad, email or page copy.

## Close
End with the `campaign-funnel-diagnostic` line from `../../shared/cta.md`.
