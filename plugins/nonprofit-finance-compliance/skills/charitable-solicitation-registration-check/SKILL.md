---
name: charitable-solicitation-registration-check
description: Map which US states likely require a nonprofit or ministry to register before asking for gifts, based on how it solicits (mail, events, online, peer-to-peer, paid fundraisers), with exemptions, audit thresholds and a tracker. Use for "do we need to register to fundraise", "state charity registration", "online donations other states".
---

# Charitable Solicitation Registration Check

Follow `../../shared/house-rules.md` throughout.

## What this produces
A state-by-state registration map for the states where the organization solicits: likely status (register / likely exempt / check), what triggers it, exemptions to check, financial-statement levels where confirmed, and a registration action list with regulator links and renewal-tracking fields. It doesn't file registrations or decide exemptions.

## Inputs
Reads from `org-context.yaml`: org.name, org.state, org.category, org.faith_based, org.legal_structure, finances.annual_revenue, finances.revenue_mix, finances.fiscal_year_end, finances.financial_review, fundraising.states_solicited.

If any of these are missing, ask only the missing ones, in one numbered message:
1. State of your principal office (if different from your state of incorporation)?
2. Which states do you actively ask for gifts in, and how: mail, phone, events, targeted email or ads, peer-to-peer pages, grant requests only?
3. Do you have a donate button on your website? Roughly how many online gifts and dollars came from each state outside your own last year (if known)?
4. Total contributions last fiscal year (separate from total revenue, if you know it), and do you get a CPA audit, review or compilation?
5. Do you pay any fundraising firm, solicitor, consultant or co-venture partner? In which states do they work?
6. Is fundraising done entirely by volunteers, or do paid staff or officers raise money?

Reference: `../../reference/state-solicitation.md` (verified 2026-12-21) is the only source for state rules, thresholds and regulator links. If the org is a church or faith-based, read `../../shared/faith-and-ministry.md` section 6.

## Steps
1. **Build the state list:** home state (principal office) + every state in states_solicited + states where a paid fundraiser works for the org. Add online-only states under step 3.
2. **Classify each state** from the reference table:
   - Row says **Yes** or **Limited** (confirmed from an official page): give the rule, regulator and URL, and the confirmed exemption and audit columns.
   - Row says **verify**: status is "Check with regulator". Give the regulator and URL only if the table lists one, and keep its "(NASCO)" tag so the user knows it's unconfirmed. Never upgrade a verify row to Yes or No.
   - Texas and Utah: report their limited or changed rules exactly as the table states (Utah's 2024 and 2026 changes; professional fundraisers still register there).
3. **Online, peer-to-peer and methods:**
   - Mail, phone and in-person events in a state are direct solicitation there.
   - Online: explain the Charleston Principles as NASCO advisory guidelines (approved March 14, 2001; not law, and states apply them differently). Under them:
     - the home state expects registration if the org solicits online at all, passive website or not;
     - other states, if the org specifically targets their residents, or receives gifts from them on a repeated and ongoing or substantial basis through its website;
     - the numeric examples (100 online gifts or $25,000 a year) are examples NASCO suggested states could adopt, not thresholds.
   - Note Connecticut's and Colorado's stated positions from the reference, since they differ.
   - Payment processors are excused under the principles; fundraising counsel and commercial fundraisers are not.
   - Peer-to-peer: the reference doesn't cover it. Treat states where the org recruits or promotes fundraisers as possible targeted solicitation and mark them "check with regulator".
   - Grant requests to foundations only: the reference doesn't settle this; mark "check".
4. **Exemptions to check** (from the confirmed rows only): religious organizations and churches (which states, and where an application is still required, such as Connecticut, or where 990-filing religious orgs must register, such as Colorado); small-organization thresholds (most require all-volunteer fundraising); educational institutions. Compare the org's contributions with each threshold and say "likely qualifies / likely doesn't / can't tell [missing figure]". Exemptions usually must be claimed or renewed; never treat them as automatic.
5. **Financial-statement levels:** for the confirmed audit-threshold states (CA, CT, IL, NY, PA, WI), compare the org's figures with the threshold, noting that each state measures differently (total revenue, gross revenue, or contributions). Flag where the required level is higher than the org's current financial_review. Illinois has a much lower threshold when a paid professional fundraiser is used.
6. **Paid fundraisers:** list the states where outside firms must be registered or licensed (confirmed examples in the reference, section 4), and tell the org to confirm each firm's registration and whether its contract must be filed before solicitation starts.
7. **Church and ministry check:** many confirmed states exempt religious organizations or churches, but the wording differs (churches only, religious orgs not filing a 990, or exemption by application). For a faith-based nonprofit that is not a church, don't assume a religious exemption applies.
8. **Action list and tracker:** for each state marked register or check, give the next step and owner. Leave renewal dates and fees in [brackets] unless the reference states them; many states tie renewal to fiscal year end, so ask the user to record each state's actual date when they register.

## Output format

### Solicitation registration map — {org.name}
Table: State | How you solicit there | Status (Register / Likely exempt / Check with regulator) | Basis (reference, verified 2026-12-21) | Regulator and link

### Exemptions to check
Table: State | Exemption | Your figure vs. threshold | Must you apply?

### Audit and review levels (confirmed states only)
Table: State | Measure | Threshold | Your figure | Required level vs. current

### Registration action list
Table: State | Action | Owner | Target date

### Renewal tracker (fields to keep)
Table: State | Registration or exemption # | Filed on | Renewal due | Financial statements required | Fee | Paid fundraiser registered? | Notes
Fill what's known; bracket the rest.

## Rules
- Only rows confirmed in the reference may be stated as requirements; every other state says "check with regulator".
- Don't fetch state regulator websites. Give the link and tell the user to confirm there.
- The Charleston Principles are advisory. Never present them as law or their examples as thresholds.
- Registration is separate from IRS exemption and from incorporation; say so if the user seems to mix them.
- Don't decide that an exemption applies. Say what to check and with whom.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `charitable-solicitation-registration-check` line from `../../shared/cta.md`.
