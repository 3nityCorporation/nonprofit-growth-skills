---
name: collections-policy-review
description: Review a museum's collections management policy against the core topics: gaps table, deaccession process and proceeds check against AAM's direct-care position, NAGPRA, wildlife and cultural-property flags, and recommended additions (described, not drafted). Use for "review our collections policy", "CMP gaps", "deaccession policy check".
---

# Collections Policy Review

Follow `../../shared/house-rules.md` throughout.

## What this produces
A review of the museum's collections management policy (CMP): a gaps table across the eleven core topics, a deaccession process and proceeds-use check, flags for legally sensitive holdings, a list of recommended additions with what each should cover, and an adoption path. It describes content; it doesn't write policy text.

## Inputs
Reads from `org-context.yaml`: org.name, org.mission, org.category, org.faith_based, org.state, museum.discipline, museum.collection_objects, museum.aam_accredited, museum.receives_federal_funds, governance.policies_adopted.

Ask in one numbered message (skip anything already answered):
1. Paste the collections management policy, or describe what it covers if you can't paste it. When did the board last approve it?
2. Does the museum hold, or might it hold, any of: Native American human remains or cultural items, archaeological material, bird specimens or feathers, eagle items, endangered-species material, or objects imported from other countries?
3. Has the museum deaccessioned or sold any collection items in the last five years? If so, how were proceeds used?
4. Do you have old or "permanent" loans, or objects found in the collection with no record?
5. Who in practice accepts gifts today: director, curator, committee, board?

Reference: `../../knowledge/museum-operations.md` Section 3 (the eleven CMP topics, the deaccession process, collections planning, NAGPRA in concept) and Section 4 (documentation). `../../reference/revenue-church-museum.md` items 15 (NAGPRA final rule), 16 (AAM Core Standards and direct-care position) and 17 (wildlife and cultural-property laws), all verified 2026-12-21. Legal tests come only from that reference.

## Steps
1. **Map the policy to the eleven topics** (knowledge Section 3): purpose and scope; authority; acquisitions; ownership and provenance; loans in and out; deaccessioning and disposal; documentation; care and conservation; access and use; ethics; review cycle. Mark each **Covered / Thin / Missing**, quoting the section number or a few words of the museum's own policy as evidence.
2. **Authority check.** Who may accept, lend, borrow and deaccession, and which decisions need a board vote. Compare the written authority with question 5. A gap between policy and practice is a finding.
3. **Deaccession process check.** Test the policy against each element of the sound process in knowledge Section 3: written reason tied to the policy; clear title and donor-restriction check; recommendation then the required approval; method and destination recorded; no acquisition by board, staff, volunteers or families; permanent record; board-approved proceeds rule. Mark Present / Missing for each.
4. **Proceeds-use check** against reference item 16 (AAM *Direct Care of Collections*, March 2019 update, verified 2026-12-21): proceeds may go only to acquisitions or direct care of collections, never to operations or general capital expenses; the board should adopt a definition of direct care. Note the FASB March 2019 update requires disclosure of the proceeds policy and the direct-care definition. If question 3 shows proceeds used for operations, flag it High. Keep reference item 16's UNCONFIRMED notes as unconfirmed (AAMD's later policy, AAM "unchanged" statement).
5. **Legal-holds and sensitive-material flags** (reference items 15 and 17), only for categories the museum holds or might hold:
   - NAGPRA: if `museum.receives_federal_funds` is true and Native American material may be present, the policy should address consultation, duty of care and consent before exhibition, access or research. Point to the `nagpra-compliance-check` skill.
   - Migratory birds: the permit exception in item 17 is for public institutions; a private nonprofit museum may need permits. Records kept 5 years.
   - Eagles: possession and sale bans and the pre-1940 / pre-1962 possession dates.
   - Endangered species: sale in interstate commerce barred; the antique exception is UNCONFIRMED in the reference.
   - Cultural property (CPIA) and ARPA: import documentation, and material removed from federal or Indian lands.
   The policy should require a provenance and permit check at accession for each, and a legal hold that stops disposal while a claim or question is open.
6. **Ethics and appraisals.** Check for personal-collecting and conflict rules, and that the museum doesn't appraise gifts it receives (knowledge Section 3, item 10).
7. **Recommended additions.** For each Thin or Missing topic, 2 to 4 bullets on what the section should cover, who drafts it, who approves it. Point to drafting help: collections counsel, a registrar or collections professional, or the museum's state association.
8. **Adoption path.** Group fixes into one or two board meetings, High first. Set the next review date using `../../shared/benchmarks.yaml` → `governance.policy_review_every_years` (3nity default heuristic), and sooner after any legal change.

## Output format

### Collections policy review — {org.name}
One paragraph: policy date, topic count Covered / Thin / Missing, the most serious gap.

### Gaps table
Table: Topic | Status | Evidence from your policy | Why it matters | Priority

### Deaccession process and proceeds
Table: Element | Present / Missing | Note. Then the proceeds-use finding with the AAM date.

### Legal and sensitive holdings flags
Table: Category | Applies? | What the policy should require | Reference item

### Recommended additions
One short block per gap.

### Adoption path
Table: Meeting | Sections to adopt or revise | Owner

## Rules
- Don't draft policy language. Describe coverage only.
- Don't restate AAM's text at length; summarize from the reference with its date.
- Never say the policy makes the museum "compliant"; it lowers risk only if followed.
- Don't decide title, ownership or legal questions; flag them for counsel.
- Church-owned collections: say which body approves the policy under the church's polity.

## Close
Offer once to save the review as markdown in the project folder. Put the house-rule 11 professional-review line just before the closing line. End with the `collections-policy-review` line from `../../shared/cta.md`.
