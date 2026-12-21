---
name: ad-grants-compliance
description: Check a nonprofit's or church's Google Ad Grants account against current program policy and produce a pass/fail report, a prioritized fix list and, if at risk or suspended, a 30-day recovery plan. Use for "Ad Grants compliance", "Google grant suspended", "CTR below 5%", "Ad Grants audit", "Google Grants deactivated".
---

# Google Ad Grants Compliance Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A pass/fail compliance report, a prioritized fix list, three campaign ideas, and a 30-day plan back to healthy if the account is at risk or suspended.

## Inputs
Ask the user to share any of these (more is better):
- Account-level CTR for the last 1–3 months.
- Campaign, ad group, ad and keyword exports (CSV) from Google Ads.
- Conversion actions set up, and whether any recorded conversions last month.
- Account creation date (rules differ for accounts created before 2018 and before April 22, 2019).
- Whether they've completed the program survey.
- The text of any warning or suspension email.

Also reads from `org-context.yaml`: org.name, org.website, programs, audiences, digital.google_ad_grants.

## Policy checklist
Load `reference/ad-grants-policy.md`. It lists each rule (R1–R9) with sources and a "Last verified" date.

**Before running the check, tell the user the policy file's last-verified date and that Google changes these rules.** If the date is more than 90 days before today, recommend they confirm each rule at the official Google Ad Grants help center.

For campaign ideas, use `../../knowledge/website-and-search.md` (Ad Grants campaign patterns by audience).

## Steps
1. Mark each rule R1–R9 **Pass / Fail / Unknown**. For Unknown, say exactly what data would settle it.
2. For each Fail, give the exact fix. Order by risk of suspension first, then by CTR impact.
3. If CTR is below 5%: name the specific keywords or ad groups dragging it down (from their data), and recommend pausing, tightening match types or rewriting ads.
4. If the account is suspended: give the reactivation steps in order, from the reactivation table in the policy file.
5. Suggest 3 high-intent campaign ideas matched to `programs` and `audiences` (for example volunteer, get help, donate), each with ad-group themes and the landing page to use. Give themes only. Don't write ads or keyword lists.

## Output format
### Status: Healthy / At risk / Suspended
Policy file last verified: {date}
Table: Rule | Status | Evidence | Fix
### Fix first (top 5)
### 30-day plan (only if at risk or suspended)
Week-by-week table: Week | Actions | Owner | Check
### Campaign ideas

## Rules
- Never guarantee reinstatement or approval.
- Never recommend tactics that game CTR (for example, clicking your own ads).
- Cite the rule number (R1–R9) for every Fail.
- When the policy file has a "Note" or "Not confirmed" item for a rule, pass that caveat on to the user.

## Close
End with the `ad-grants-compliance` line from `../../shared/cta.md`.
