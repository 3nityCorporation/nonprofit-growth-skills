---
name: fiscal-sponsorship-readiness
description: Assess fiscal sponsorship from either side, project or sponsor: Models A, B and C compared, fit questions, fees and services, control of funds, exit and spin-off, sponsor readiness checklist. Use for "fiscal sponsor", "fiscal sponsorship", "should we sponsor a project", "start without our own 501(c)(3)".
---

# Fiscal Sponsorship Readiness

Follow `../../shared/house-rules.md` throughout.

## What this produces
For a **project**: a model comparison applied to its situation, a readiness checklist, questions to ask prospective sponsors, and an exit plan outline. For a **sponsor**: a readiness checklist, a fit screen for a specific project, and the decisions its agreement must settle. Either way, a short recommendation. It doesn't draft the sponsorship agreement (an attorney should) or write fundraising copy (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.mission, org.state, org.legal_structure, finances.annual_revenue, finances.financial_review, team.paid_staff_fte, governance.policies_adopted.

First ask which side the user is on. Then ask only what's missing, in one numbered message:
- **Project side**
  1. What is the project's charitable purpose and who does it serve?
  2. Expected budget for the next 12 months and main funding sources (grants, gifts, earned income)? Use your own figures.
  3. Will the project have paid staff or contractors? How many?
  4. Does the project already have its own legal entity (an LLC or nonprofit corporation without exemption)?
  5. How independent does it need to be (its own bank account, contracts, brand, board)?
  6. Is sponsorship a bridge to its own 501(c)(3), or the long-term home? Any target date?
- **Sponsor side**
  1. The project's purpose, budget, staffing and funding sources (as above).
  2. How close is the project to your mission?
  3. Your finance, HR, insurance and compliance capacity: who would do the bookkeeping, payroll, grant reporting and contract review?
  4. Have you sponsored projects before? Under which model?
  5. Do you have a board-approved sponsorship policy and fee schedule?

Reference: `../../knowledge/partnerships.md` Section 6 (what fiscal sponsorship is, the conduit concern, Models A, B and C, project and sponsor readiness questions) and Section 3 (agreement contents). If the sponsor is a church, read `../../shared/faith-and-ministry.md`.

## Steps
1. **Explain the arrangement** (Section 6): an established 501(c)(3) lets a charitable project use its exempt status to receive grants and tax-deductible gifts, keeps real oversight, and usually charges a fee. A sponsor acting as a mere pass-through (conduit) is not acceptable to the IRS.
2. **Compare the models** using Section 6's definitions only:
   - **Model A, comprehensive (direct) project**: the project is a program of the sponsor with no separate legal identity; the sponsor receives and reports the funds, project staff are sponsor employees, and the sponsor carries full legal and financial liability, so it exercises significant control.
   - **Model B, independent contractor project**: the sponsor keeps the funds and responsibility, and contracts with an outside person or entity to do the work. Less common in practice.
   - **Model C, pre-approved grant relationship**: the project has its own legal identity and is the sponsor's grantee; the sponsor receives funds, grants them to the project, keeps control over their use and the right to redirect them, and the project handles its own tax filings.
   Models A and C are the most widely used. Mixed setups can be improper, so the parties must know which model they run. Map the user's answers (entity, staff, independence) to the model that fits, and say why.
3. **Control and redirection of funds** (the right to redirect is often called "variance power"; confirm the term and scope with counsel): because a sponsor can't be a conduit, it keeps real oversight of the funds it receives in each model, and in Model C keeps the stated right to redirect them (Section 6). Explain what that means for the project: the sponsor can approve, question or redirect spending to keep it within its charitable purpose. The agreement should state this control explicitly; have counsel confirm the wording.
4. **Fees and services**: list the services to expect for the model (bookkeeping, payroll, grant administration, insurance, compliance, gift acknowledgment, reporting). Fees vary by sponsor; ask for the full schedule in writing (Section 6). Use only fee figures the user or sponsor provides, and show the arithmetic on the project's budget.
5. **Project readiness checklist** (Section 6): charitable and close to the sponsor's mission; right model available; can accept the fee and approval steps; ownership of IP, data and equipment clear; exit clause; budget, a lead contact and basic bookkeeping; bridge or long-term home decided. Mark Ready / Gap / Unknown.
6. **Sponsor readiness checklist** (Section 6): mission fit and no risk to exempt status; finance, HR, insurance and compliance capacity to absorb it; what happens to the project if you say no; agreement explicit on model, term, fees, funds handling, IP, disputes, indemnification and exit; a board-approved policy naming which model(s) you offer and who approves new projects. Mark Ready / Gap / Unknown.
7. **Exit and spin-off**: notice period; how remaining funds, grants, assets, IP and data move to a new sponsor or the project's own 501(c)(3); what happens to funds if the project ends; whether funders must consent to transferring grants. Flag each for counsel.
8. **Recommendation**: proceed, proceed after fixing named gaps, or don't, with the next three actions and owners.

## Output format
### Fiscal sponsorship readiness — {org.name} ({project or sponsor})
One paragraph: situation, best-fit model, recommendation.
### Model comparison
Table: Model | Who holds funds | Project's legal identity | Staff employed by | Liability | Fit for this case
### Readiness checklist
Table: Item | Status | Fix | Owner
### Questions to ask (project) or decisions to settle (sponsor)
Numbered.
### Exit and spin-off plan
Bullets.
### Next three actions
Table: Action | Owner | Due

## Rules
- Use only Section 6's model definitions and labels. Don't mention other models in detail.
- No fee benchmarks; use only fees supplied.
- Tax treatment beyond Section 6 goes to a CPA or attorney.

## Close
Put the rule 11 professional-review line just before the closing line. End with the `fiscal-sponsorship-readiness` line from `../../shared/cta.md`.
