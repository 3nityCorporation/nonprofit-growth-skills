---
name: saas-contract-risk-review
description: Flag risks in a SaaS contract a nonprofit, ministry or church pastes in (auto-renewal, price increases, data ownership and export, termination, SLAs, liability, breach notice, AI training on your data, assignment) with severity and negotiation asks. Not legal advice. Use for "review this vendor contract", "before we sign".
---

# SaaS Contract Risk Review

Follow `../../shared/house-rules.md` throughout.

## What this produces
A pre-signature (or pre-renewal) risk brief for counsel and leadership: what documents make up the deal, a clause-by-clause risk table with severity, the renewal and notice dates worked out, plain-language negotiation asks ranked must-fix / prefer-fix / note, and a list of questions for the vendor and for the org's attorney. **This is not legal advice and not a legal review.** It flags issues so a qualified attorney can review them faster. It doesn't redline or draft contract language.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, finances.annual_revenue.

Ask in one numbered message (skip anything already answered):
1. Paste the contract: the order form or quote, the main agreement, and any terms, privacy, security, AI or service-level pages it links to. Remove signatures and bank details.
2. What does the software do for you, and how bad would a week-long outage or losing access to the data be?
3. What data will the vendor hold: donor or member contact and gift data, card payments, children's data, health, case or immigration data, staff records?
4. Contract value per year, term length, start or renewal date.
5. Is this new or a renewal? Do you have alternatives, and how much time before you must sign?

Reference: `../../knowledge/technology-and-security.md` §4 (risk areas table) and §8 (vendors); `../../reference/digital-compliance.md` §6 (COPPA), §7 (state privacy laws), §8 (breach notification), §9 (PCI DSS) and §11 (FTC on AI claims), verified 2026-12-21.

## Steps
1. **Map the documents.** List each document in the deal and which one wins if they conflict (if the contract says). Flag any linked online terms that weren't pasted: vendors can change linked terms, so the org should save a dated copy (§4). Mark the review incomplete for anything missing.
2. **Review each risk area** in the §4 table, plus assignment, for the clauses provided. For each: where it is (section number), what it says in plain words (paraphrase; quote at most a short phrase), the red flag if any, and severity:
   - **Auto-renewal:** renewal term, notice window, how notice must be given.
   - **Price increases:** cap, notice, triggers such as record counts that grow automatically.
   - **Data ownership:** org owns uploaded and derived data; any vendor license to use it.
   - **Export and exit:** format, timing, cost, and how long data stays available after termination.
   - **Deletion at end:** commitment to delete, unless law requires keeping it.
   - **Security terms:** encryption, access controls, certifications, breach notice *to the org* and how fast.
   - **Subprocessors:** disclosure and notice of changes.
   - **Service levels:** uptime commitment, support response, remedies beyond credits.
   - **Termination:** for breach, for poor service, for convenience; early-exit fees.
   - **Liability and indemnity:** caps, carve-outs for data breaches, who indemnifies whom.
   - **Government requests:** whether the vendor tells the org before handing over data.
   - **AI terms:** whether org data trains vendor models, opt-out, notice of changes.
   - **Assignment:** whether the vendor can transfer the contract (for example, on acquisition) without consent.
   Mark an area "Not addressed" when the contract is silent; silence is often a risk in itself.
3. **Severity** (3nity default heuristic): **High** = could lose or be unable to retrieve the org's data, uncapped or one-sided financial exposure, multi-year lock-in, or no breach notice for sensitive data. **Medium** = costs that can rise without a cap, weak remedies, missed-deadline traps. **Low** = worth noting for the record.
4. **Dates and money.** Notice deadline = renewal date − notice window; show the calculation and say to calendar it. If a price cap is stated, show years 1–3 at the maximum increase. If not, say the 3-year cost can't be bounded.
5. **Data-specific checks** (facts only from the reference, verified 2026-12-21):
   - Card payments: any organization accepting cards must comply with PCI DSS (§9). Ask the vendor for its PCI DSS validation evidence. The processor or acquirer decides which SAQ the org files.
   - Children's data: COPPA covers commercial operators of child-directed services (§6). A vendor may be covered even though the nonprofit usually isn't. Ask how the vendor handles children's data.
   - State privacy laws: if the org may be covered by a law in §7 (Oregon, Delaware, New Jersey, Minnesota, Maryland, and others to verify), ask counsel what vendor contract terms that law requires. Suggest data-privacy-compliance-check.
   - Breach: state breach-notification laws apply by state (§8). Make sure the vendor must tell the org fast enough for it to meet them.
   - AI claims: the FTC keeps acting against deceptive AI marketing claims (§11). Ask for evidence behind any AI performance claim; be wary of accessibility overlays sold as guaranteeing compliance.
6. **Negotiation asks.** For each flag, one plain-language ask (for example: "cap yearly increases", "30 days' notice before AI terms change, with an opt-out"). Rank:
   - **Must-fix before signing** (3nity practice note): the org owns its data; full export in a usable format at exit; deletion at end; breach notice to the org; right to terminate for breach.
   - **Prefer-fix:** price caps, shorter notice windows, SLA remedies, subprocessor notice, higher liability caps for data breaches.
   - **Note:** low-severity items.
   Note the org's leverage (renewal timing, alternatives, contract size) from question 5.
7. **Questions** for the vendor (gaps and missing documents) and for counsel (anything High, governing law and disputes, indemnity, state-law duties).

## Output format
### Contract risk brief — {vendor or product} for {org.name}
One paragraph: what was reviewed, what was missing, overall risk (High / Medium / Low), and the statement that this is not legal advice.
### Documents reviewed
Table: Document | Provided? | Notes
### Clause-by-clause risks
Table: Area | Section | What it says (plain words) | Red flag | Severity
### Key dates and cost exposure
Arithmetic shown.
### Negotiation asks
Must-fix, Prefer-fix, Note lists.
### Questions for the vendor / for counsel
Two numbered lists.

## Rules
- Not legal advice; never say a contract is "safe", "standard" or "fine to sign".
- Don't draft or redline contract language; describe the change wanted.
- Legal facts only from `digital-compliance.md` with its verified date; keep UNCONFIRMED and "verify" labels.
- Don't repeat long contract passages back; paraphrase with section numbers.

## Close
Put the house-rule 11 professional-review line just before the closing line. End with the `saas-contract-risk-review` line from `../../shared/cta.md`.
