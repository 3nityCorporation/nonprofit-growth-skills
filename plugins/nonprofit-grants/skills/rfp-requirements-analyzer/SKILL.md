---
name: rfp-requirements-analyzer
description: Turn a pasted RFP, NOFO or funder guidelines into an eligibility check, compliance matrix, scoring criteria map with points, back-planned dates, questions for the funder and red flags, for a nonprofit, ministry or church. Use for "analyze this RFP", "break down this NOFO", "compliance matrix", "what does this grant require".
---

# RFP Requirements Analyzer

Follow `../../shared/house-rules.md` throughout.

## What this produces
An RFP analysis pack, ready for the proposal team: eligibility verdict, a compliance matrix (one row per requirement), a scoring map with points and suggested page share, a back-planned calendar, questions to send the funder, and red flags. It works only from the document the user supplies. It doesn't draft narrative.

## Inputs
The user pastes or uploads the RFP, notice of funding opportunity (NOFO), guidelines, application form questions and any FAQ or amendments. Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.legal_structure, org.region, org.state, programs, finances.annual_revenue, finances.financial_review, finances.federal_awards_annual, team.paid_staff_fte.

Ask only what's missing, in one numbered message:
1. Paste the full document, plus any amendments, FAQ or template forms. Page numbers help.
2. Which program or project would this fund, and roughly what amount would you request?
3. Who is on the proposal team (writer, program lead, finance, signer), so the matrix can name owners? Roles are fine.
4. Do you already have SAM.gov registration and a UEI (federal only), and how long does your board need to approve a request or resolution?

Reference: `../../knowledge/grant-seeking.md` (sections 5, 6, 7, 10), `../../knowledge/proposal-writing-standards.md` (section 6, limits), `../../reference/federal-grants.md` (items 1, 3, 9, 10, 11; verified 2026-12-21) when the funds are federal or pass through a state from a federal source. Churches and ministries: `../../shared/faith-and-ministry.md` section 6.

## Steps
1. **Read the whole document twice.** Extract only what it says, with section and page. Where it is silent or ambiguous, write "not stated" and add a question for the funder. Never fill a gap from general knowledge of the funder.
2. **Eligibility check.** Applicant type, geography, population, size, experience, required partners, registrations, cost share. Mark each Meets / Doesn't meet / Unclear against the org's facts. Any Doesn't meet goes to the top as a stop. Churches: check whether a determination letter or 501(c)(3) proof is required (faith-and-ministry.md section 6).
3. **Disqualifiers.** List everything the document says leads to rejection without review: late submission, wrong portal, over page limit, missing forms or signatures, duplicate applications.
4. **Compliance matrix.** One row per requirement, in RFP order: requirement; RFP section and page; format and limits (words, characters with or without spaces, pages, font, margins, spacing, file type, file name); attachment or form; where the proposal answers it; owner; status (Not started / In progress / Done / Question pending). Use the funder's exact section names and numbers.
5. **Scoring map.** Each criterion with its points and percent of total, the proposal section that answers it, and a suggested share of the page or word budget proportional to points (grant-seeking.md section 5). If no points are given, say so and list the criteria in the order the funder gives them.
6. **Budget rules.** Allowable and unallowable costs, administrative or indirect caps, match type and amount, budget forms, narrative requirement. Federal: if the notice is silent on indirect costs and the org has no negotiated rate, note the de minimis option of up to 15% of modified total direct costs (item 3, verified 2026-12-21) as a question to confirm with the agency and the accountant. Record the Assistance Listing number if given (item 10).
7. **Key dates, back-planned.** Deadline with time and time zone; question deadline; webinar; letter of intent date; award and start dates. Back-plan from the deadline: final submission target at least 3–5 days early, as federal instructions in the knowledge file urged (grant-seeking.md section 5); leadership sign-off; budget lock; full draft; letters and MOUs requested (they need lead time); board resolution if required; SAM.gov check (federal; registration must be active before applying, item 9). Name the owner of each date.
8. **Award terms to know now.** Reporting frequency, required measures, data collection, site visits, audit requirements (federal single audit at $1,000,000 in federal spending in a fiscal year, item 1), prior approvals after award (item 11). Mention that a 2026 OMB proposed rule is pending and was not final as of 2026-12-21.
9. **Faith-based notes** (federal funds): explicitly religious activities must be separated in time or place from funded services and be voluntary; flag where the program design must show this (faith-and-ministry.md section 6; confirm current program rules).
10. **Red flags.** Tight timeline against lead times, reimbursement-only payment, match not yet committed, data the org doesn't collect, reporting heavier than the award size suggests, eligibility items marked Unclear, conflicting instructions within the document.

## Output format

### RFP analysis — {opportunity title} for {org.name}
Three lines: eligibility verdict, deadline (date, time, zone), biggest risk.

### Eligibility
Table: Requirement | RFP ref | Org status | Notes

### Disqualifiers
Bullets with RFP ref.

### Compliance matrix
Table: # | Requirement | RFP section/page | Format and limits | Attachment/form | Answered in | Owner | Status

### Scoring map
Table: Criterion | Points | % | Proposal section | Suggested length

### Calendar (back-planned)
Table: Date | Milestone | Owner | Lead-time note

### Questions for the funder
Numbered, each tied to an RFP ref, ready to send before the question deadline.

### Red flags
Bullets, most serious first.

## Rules
- Use only the document's own words for requirements; paraphrase faithfully and cite section and page.
- Federal figures only from `../../reference/federal-grants.md`, with its verified date.
- Don't draft narrative, and don't suggest framing beyond what the scoring criteria say.

## Close
If the funds are federal or federal pass-through, put the house-rule 11 professional-review line just before the closing line. End with the `rfp-requirements-analyzer` line from `../../shared/cta.md`.
