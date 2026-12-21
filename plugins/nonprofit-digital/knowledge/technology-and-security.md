Distilled by 3nity from public nonprofit-sector and church guides listed under Sources. Last updated 2026-12-21. Part of an ongoing research and development project.

# Technology, Data and Security Knowledge for Mission Organizations

This is reference material for the assessment skills `tech-stack-health-check`, `software-selection-scorecard`, `saas-contract-risk-review`, `crm-data-health-audit`, `cybersecurity-readiness-scorecard`, `ai-readiness-use-policy-check`, `data-privacy-compliance-check` and, for accessibility of systems, `website-accessibility-audit`. It helps a skill score where an organization stands and what to fix first. It does not replace an IT provider, a security assessment or legal advice.

How to read it:
- A bracket number like [3] points to the Sources list at the bottom.
- Lines marked "(3nity practice note)" are working guidance from 3nity, not findings from a source. Treat them as starting points to test.
- Thresholds marked "(3nity default heuristic)" are 3nity's own rules of thumb, not industry statistics.
- "(dated)" means the figure comes from before 2015, or the source describes conditions that have since changed.
- Privacy laws, breach-notification duties, children's data rules, payment-card rules and other legal specifics are not stated here. See `reference/digital-compliance.md`. US-centric; state law varies.
- Website accessibility standards are in `plugins/nonprofit-growth/knowledge/website-and-search.md` §6.

---

## 1. Tech stack layers

Most nonprofits run some version of these layers. A stack health check lists what the organization uses in each one, who owns it, and how it connects (3nity practice note).

| Layer | What it does | Typical questions |
|---|---|---|
| CRM / donor or member database | Records of people, gifts, volunteers, members, participants | Is it the single source of truth? Who is the admin? |
| Online giving and events | Donation forms, recurring gifts, ticketing, peer-to-peer pages | Does gift data flow into the CRM automatically? |
| Finance and accounting | General ledger, payables, payroll, grants tracking | Do gift totals reconcile with the CRM each month? |
| Email and messaging | Newsletters, appeals, texts, automated journeys | Is it synced to the CRM, or exported by hand? |
| Website and CMS | Public site, forms, analytics | Who can edit, update plugins, renew the domain? |
| Collaboration and productivity | Email accounts, files, calendars, chat, video meetings | Are accounts organization-owned, with MFA? |
| Program and case data | Client records, attendance, outcomes, intake forms | Is sensitive data separated and access-limited? |
| Identity, devices and security | Sign-in, password manager, device protection, backups | Is there one place to remove a departing user? |

A CRM selection guide stresses separating what a CRM does from what a donation platform or an email tool does, then deciding which roles one system should cover [7]. NTEN's 2025 survey found 92% of respondents keep data in a cloud-hosted CRM or database staff reach online, while 19% still have data sitting on individual computers [6].

**Inventory and the "accidental techie."** Many small nonprofits rely on a willing staff member, not an IT professional, to solve technology problems; a state association's operations toolkit calls this person the "accidental techie" [16]. The same toolkit recommends a technology inventory listing each item's maker, model, operating system, user, purchase date and purpose, plus a log of each fault and its fix [16]. In a stack health check, a missing inventory and a single informal helper are both Emerging-stage signals (3nity practice note).

## 2. Stack health factors

Score each factor on the four-stage scale (Emerging, Developing, Established, Leading) used across this plugin (3nity default heuristic).

- **Integration.** Data moves between systems without retyping. Two-way sync between CRM and accounting is preferable to one-way or manual CSV import [7]. Manual export and import as a routine step is a flag (3nity practice note).
- **Duplication.** Two tools doing the same job (two email platforms, two donor lists, spreadsheets shadowing the CRM). A community foundation systems guide advises leaning toward multi-function systems where possible to reduce integration work [8].
- **Adoption.** Staff actually use the system as designed. Workarounds, side spreadsheets and "only one person knows how" are signs of low adoption (3nity practice note). Past projects often disappoint; in a 2024 survey many nonprofits said earlier digital projects had no effect or a negative effect on key results [12].
- **Cost.** Total yearly cost including add-ons, extra users, payment fees and consultants, compared against use. A selection guide recommends comparing implementation plus three years of subscription [7]. In one 2024 survey, nonprofits spent on average 3.9% of revenue on technology [12]; that sample leaned toward large organizations, so use it as context, not a target.
- **Ownership and administration.** The organization, not a volunteer or former employee, owns every account, domain and contract. At least two people hold admin rights on critical systems (3nity default heuristic). Licenses and renewal dates are listed in one place.
- **Security and support.** Each system has MFA available and switched on, vendor support is reachable, and software is still supported by its maker [1][3].
- **Accessibility and sustainability.** NTEN recommends an accessibility review when choosing any new tool, and planning ahead for ongoing license, maintenance and staff costs [15].

Planning context: a 2022 Tech Impact and TAG resource reported a TechSoup finding that only 52% of nonprofits have the resources needed to carry out their digital strategy [9]. A written technology plan that ties tools to mission goals is the usual fix; that resource offers a template [9]. A simpler outline covers the mission, services, current systems and inventory, technology goals, and recommendations from an IT professional [16].

**Policy and documentation inventory.** Kentucky Nonprofit Network's 2019 excellence workbook gives an information and technology checklist that works well as a documentation audit [17]. Its recommended items include: a written technology plan; acceptable-use and security policies; off-site or cloud backup; a business continuity and disaster recovery plan; basic protections on every computer (firewall, virus scanning, passwords, spam filtering); a technology budget that covers maintenance and upgrades; a training plan for staff and volunteers; information security and data-sharing policies; social media policies; software license compliance; procedures for theft and security breaches; and management of laptops and mobile devices [17]. The workbook marks some items, such as records retention and certain health and card-payment rules, as legal requirements where they apply; the legal detail is in `reference/digital-compliance.md`. Score each item as present, outdated (not reviewed in a year or more), or missing (3nity default heuristic).

## 3. Software selection process and criteria

**Process** (our structure, drawing on [7][8][15])
1. Name the problem in plain words and confirm software is the answer, not a process change.
2. Form a small selection group: leadership, daily users, finance, and program staff if participant data is involved [7].
3. Write requirements: must-have versus nice-to-have, record volumes now and in three years, users and roles, integrations, reporting, accessibility, and data sensitivity [7][15].
4. Set a budget for implementation plus at least three years of subscription [7].
5. Shortlist about three options. Run scripted demos using your own real tasks, not the vendor's tour [7].
6. Check references from organizations of similar size and type; ask about hidden costs, support and implementation [7].
7. Review the contract before deciding (see §4) [7].
8. Plan migration, training and change management as part of the purchase. Change support is consistently underestimated [8][15]. Avoid heavy customization where you can [8].

**Scorecard criteria** (3nity practice note; weight them for the organization)
Fit to must-have requirements · ease of use for the least technical user · integration with existing systems · reporting · data export and portability · security (MFA, encryption, certifications such as SOC 2) · accessibility · vendor stability and nonprofit experience · support quality and hours · implementation effort · three-year total cost · contract terms · AI features and how they use your data.

**Change management.** Prosci's ADKAR model (Awareness, Desire, Knowledge, Ability, Reinforcement) is one widely used way to plan adoption; credit Prosci when naming it. Whatever model is used, measure adoption by role at 30, 60 and 90 days after go-live (3nity practice note).

## 4. SaaS contract risk areas

The corpus has little contract guidance. Sources point to data ownership, termination terms and auto-renewal as items to review [7], and list data provisions to include when a vendor holds sensitive data [4]. The structure below is 3nity's. Contract review is legal work; the skill flags issues for counsel.

| Area | What to look for | Common red flags (3nity practice note unless cited) |
|---|---|---|
| Auto-renewal | Renewal term, notice window, how to give notice | Long notice windows that are easy to miss; renewal for a longer term than the original |
| Price increases | Caps, notice period, what triggers an increase | No cap; increases tied to record counts that grow automatically |
| Data ownership | Who owns uploaded and derived data | Vendor claims rights to your data or to use it to train products [4][10] |
| Export and exit | Format, timing and cost of getting data out | No export, or high fees to retrieve data [7]; data deleted soon after termination |
| Deletion at end | Vendor must delete your data when service ends, unless law requires keeping it [4] | No deletion commitment |
| Security terms | Encryption, access controls, certifications, breach notice to you [4] | Vague or missing security language |
| Subprocessors | Disclosure of other companies handling your data | Unlimited subcontracting without notice |
| Service levels (SLA) | Uptime commitment, support response times, remedies | No SLA, or credits as the only remedy |
| Termination | Right to leave for breach or poor service; termination for convenience | Multi-year lock-in with penalties [7] |
| Liability and indemnity | Caps and who covers what in a breach [4] | Vendor liability capped near zero; organization indemnifies vendor for everything |
| Government requests | How the vendor handles subpoenas for your data [4] | Vendor may hand over data without telling you |
| AI terms | Whether your data trains models; opt-out options [10] | Silent changes to AI use in updated terms |

Review the order form and any online terms the contract links to, since vendors can change linked terms (3nity practice note).

## 5. CRM data health

**What to measure** (3nity practice note unless cited)
- **Duplicates.** Share of records that are likely duplicates (same email, or same name and address). Duplicate detection and merge tools are a standard CRM feature to check for [7].
- **Completeness.** Share of active records with a usable email, mailing address, and the fields your reports rely on (source, constituent type, first gift date).
- **Accuracy and validity.** Formatting rules at entry (dates, states, phone numbers) [7]; address updates after returned mail.
- **Consent and preference fields.** Email opt-in status, do-not-contact, do-not-mail, communication preferences, and the date and source of consent. NTEN's 2025 survey found most organizations rely on general statements for consent, and 15% offer no way to opt out [6].
- **Gift and finance reconciliation.** Monthly match of CRM gift totals with the accounting system (3nity default heuristic).
- **Source tracking.** Each new record carries how and where the person came in, so marketing results can be traced (see `digital-marketing.md` §7).

**Hygiene routines** (3nity default heuristic)
- Weekly: review new records from online forms for duplicates.
- Monthly: merge duplicates, reconcile gifts with finance, process bounces and returned mail.
- Quarterly: review user access; remove departed staff and volunteers.
- Yearly: data audit against the data inventory (§8); archive or delete records past their retention period.
- Written data-entry standards with examples, and one named data owner.

**Map journeys before judging data.** Field completeness only matters for the fields the organization's processes need. Build Consulting's constituent journey mapping approach, which documents each group's path through its whole relationship with the organization, is one named way to find those needs; credit Build Consulting when naming it [21].

NTEN's 2025 research advises training matched to each role rather than one-size-fits-all, since everyone touching data needs a basic grasp of good practice [6].

## 6. Cybersecurity baseline

The NIST Cybersecurity Framework's functions (identify, protect, detect, respond, recover) are the common frame in nonprofit guides [1][2][3]. NIST's 2024 update (CSF 2.0) added a sixth function, govern (3nity practice note; confirm current version with NIST).

**Baseline controls the scorecard checks**
- **Multi-factor authentication** on email, cloud files, CRM, finance, banking and admin accounts [1][2][3]. Without it, a stolen password is often enough to get in [3].
- **Password manager** for unique, long passwords [2]. Current NIST guidance favors long passphrases and changing passwords after suspected compromise rather than on a fixed schedule; some older guides still advise frequent changes [2][3] (3nity practice note).
- **Backups** taken regularly, with at least one copy offline or separate, and restores actually tested; staff should know how to use backups to resume work [1][3].
- **Patching and supported software.** Update all software and devices, including printers and routers, and replace anything the maker no longer supports [1][3].
- **Device protection.** Endpoint protection, full-disk encryption, and secured Wi-Fi and routers [1][3].
- **Phishing and social-engineering training**, repeated and paired with simulated tests [3]. A 2019 Microsoft and NTEN report found 59% of nonprofit respondents did no cybersecurity training for staff [2].
- **Access reviews.** Give each person access only to what their role needs, and review it regularly [3][4]. Remove access on the day someone leaves (3nity practice note). The offboarding list should include social media accounts, design tools and shared content storage, with any shared passwords changed and new admins assigned [22].
- **Payment and wire verification.** Confirm payment or banking changes by phone or in person, not by email alone, to stop business email compromise [3].
- **Incident response plan.** Who to call, how to contain, who to notify (people affected, law enforcement, insurers, funders), and how to restore; test it [1][2][3]. Notification duties are in `reference/digital-compliance.md`.
- **Inventory.** A list of devices, software, data and accounts, and a simple network map [3].
- **Cyber insurance** considered as a risk transfer, after controls are in place [2].

**Free government help.** CISA (the US Cybersecurity and Infrastructure Security Agency) offers free services such as vulnerability scanning, and has published a list of bad practices to avoid, including unsupported software, default passwords and single-factor sign-in [3]. The FTC and NIST publish small-organization guidance [3].

**Context.** A Microsoft-cited 2016 benchmark found even well-resourced nonprofits scored low on data protection maturity [1]. Nonprofits that serve people at risk (survivors, immigrants, activists) face targeted threats and should treat client safety online as part of security [2][4].

**Continuity and recovery.** Security readiness includes keeping work going when systems, buildings or people are unavailable.
- *Essential functions.* List the organization's key tasks by department (finance, HR, technology, communications, fundraising, services), set the longest downtime each can tolerate, and plan recovery in that order, starting with tasks that cannot wait a day, such as payroll [18][19]. One continuity worksheet treats a task as essential if it is needed for the mission, other work depends on it, clients rely on it, its loss would cost significant revenue, or law requires it [19].
- *Losing the network.* For each essential function, record the fallback if IT is down: paper workarounds, working from home or another site, local copies of key records, or deferring the work [19].
- *Critical records.* Name the most critical records (such as the donor database and financial files), where they are backed up, and who can reach the backups [19]. Keep the continuity plan and contact lists themselves in the cloud so they can be opened from anywhere [18].
- *Remote work.* Confirm staff can reach email, files and core systems from outside the office [20], and keep written directions for remote email, voicemail and video meetings, plus a way to retrieve needed passwords across the organization (a shared password manager, 3nity practice note) [18].
- *Backup people.* Name a primary decision-maker and several alternates in order, and do the same for the public spokesperson and for the internal contact method [19]. List IT support among the emergency contacts [19].

Scorecard tiers (3nity default heuristic): **Foundation** (MFA everywhere, password manager, backups tested, updates on, training yearly, offboarding checklist); **Enhanced** (access reviews, encryption, vendor security checks, written and tested incident plan, continuity plan with downtime targets for essential functions); **Advanced** (outside assessment, monitoring, penetration testing where data is highly sensitive).

## 7. AI readiness and acceptable-use policy

**Readiness factors**
- **Business case first.** Name the problem and check non-AI options; proceed only if AI is the most practical answer [10]. NTEN's AI series weighs impact, effort and fit [11].
- **Data.** Is the data clean, organized and legally usable for the purpose? Weak CRM health (§5) limits AI value (3nity practice note).
- **Policy.** A written policy exists before staff use tools on organization data [10].
- **Use cases.** Start with low-risk internal tasks (drafting, summarizing, sorting) and pilot before scaling [10].
- **Human review.** Keep people in the loop, especially for decisions about people and for donor or client relationships; give people a way to ask for a human review [10].
- **Privacy.** Decide what data may and may not go into public tools versus tools the organization provides [10].
- **Vendor terms.** Confirm content ownership and whether your data trains the vendor's models [10].
- **People.** Involve staff, find early adopters, train continuously, and discuss effects on jobs openly [10].

**What an AI acceptable-use policy covers** (3nity structure, informed by [10][11])
1. Purpose and scope: which staff, volunteers, board members and tools it covers.
2. Approved, restricted and banned tools, with a way to request a new tool.
3. Data rules: what must never be entered (client records, health or immigration data, donor financial details, children's data), and what may be entered in organization-provided tools.
4. Human review: AI output is a draft; a named person checks facts, tone and fairness before it is used or sent.
5. Disclosure: when the organization tells people that AI helped produce something.
6. Bias and fairness checks for any use that affects people.
7. Prohibited uses: decisions about eligibility, hiring or services made by AI alone; impersonation; creating misleading images or quotes.
8. Security: organization accounts only, MFA, no sharing of log-ins.
9. Records and copyright: keep source material; respect intellectual property.
10. Training, ownership, and a review date (at least yearly; 3nity default heuristic).

**Human-approval guardrail** (3nity practice note): any automated action that sends messages, changes records, moves money or publishes content needs a named approver, a stated risk level, a way to undo it, and a log. Pause and escalate if the scope changes or a step fails repeatedly.

## 8. Privacy program basics

Concepts only; legal duties are in `reference/digital-compliance.md`.

- **Inventory (data map).** List what personal data you collect, where it is stored, who can see it, how long you keep it, and which outside parties receive it under what agreement [1][4]. Review it regularly [4].
- **Minimization.** Collect only what you need; delete or de-identify data once its purpose is met, while honoring legal record-keeping duties [4].
- **Notices.** A public privacy notice that says what you collect, why, who you share it with, and people's choices [1]. Check that the notice matches what the website's tracking tools actually do [5].
- **Consent.** Prefer active opt-in for marketing and sensitive data; give a simple way to opt out [6].
- **Retention.** A written schedule for each data type, including deletion [4].
- **Vendors.** Due diligence on security and privacy, contracts with confidentiality and deletion terms [4].
- **Ownership.** One named person coordinates privacy and data protection [1].
- **Policies and requests.** Written data handling, sharing, incident response and retention policies [4]; a process to answer people who ask to see, correct or delete their data [1].
- **Legal requests.** A plan for subpoenas and government demands for client data, made with counsel [4].
- **Law applicability.** Some state consumer privacy laws exempt nonprofits and others do not [5]. Health, education and children's data carry special rules [1][4]. Specifics are in `reference/digital-compliance.md`.

## 9. Church and ministry notes

- **Children's and youth data.** Check-in systems, permission forms, medical notes and photos of minors are sensitive. Limit access to approved, screened workers; avoid posting identifiable photos or names without guardian permission; keep pixels and analytics off these pages (3nity practice note). Special rules can apply to children's data [1]; see `reference/digital-compliance.md`.
- **Member directories.** Directories expose home addresses, phone numbers and family details. Put them behind log-in, let members opt out or choose what to show, and remove departed members promptly (3nity practice note).
- **Pastoral care and prayer requests.** Treat these like confidential case notes: limited access, no casual export, and no entry into public AI tools (3nity practice note).
- **Online giving.** Online giving spread quickly among US congregations (from 31% to 58% in about five years before the 2020 pandemic, per Faith Communities Today) [14]. Use a processor that meets card-industry security standards [13], reconcile online gifts with the finance system monthly, and protect giving records from broad staff access (3nity practice note).
- **Volunteer-run tech.** Churches often depend on one volunteer for the website, streaming or the church database. Make sure the church owns the accounts and at least two people hold admin access (3nity default heuristic).

## 10. Known gaps and dated material

- SaaS contract guidance in the corpus is thin; §4 is mostly 3nity structure and needs legal review per contract.
- CRM data-quality benchmarks (duplicate rates, completeness rates) were not found with sources; §5 thresholds are heuristics.
- The Microsoft cybersecurity guide [1] cites 2014 to 2017 sources; its control list still matches newer guides [3].
- Password-change advice in [2] and [3] predates or departs from current NIST guidance; follow NIST.
- AI frameworks in the corpus [10][11] are from 2023 to 2024 and grantmaker-focused in part; AI tools and vendor terms change quickly.
- No public church-specific technology or data-protection guidance suitable for citation was found; §9 relies on 3nity practice notes.
- The operations toolkit [16] is a 2024 edition, but its technology section reads as much older (it mentions fax machines and on-site servers); it is cited only for the inventory and planning ideas.
- Continuity sources [18][19][20] are written mainly for natural disasters; ransomware and cloud-vendor outages need the same planning but are not covered in depth.

---

## Sources

1. *Nonprofit Guidelines for Cybersecurity and Privacy.* Microsoft Philanthropies, undated (c. 2017). https://cdn2.hubspot.net/hubfs/575821/Nonprofit_Guidelines_for_Cybersecurity_and_Privacy.pdf
2. Afua Bruce, *Cybersecurity for Nonprofits: A Guide.* NTEN with Microsoft, February 2020. https://word.nten.org/wp-content/uploads/2020/02/Cybersecurity-for-Nonprofits_-February-2020.pdf
3. *Cybersecurity for Nonprofits: Improve Your Defenses.* The Vanguard Group, 2024. https://workplace.vanguard.com/content/dam/inst/iig-transformation/insights/pdf/2023/2211_NP_Cybersecurity_BRO_Final.pdf
4. *Data Protection Best Practices for Nonprofits.* Nonprofit Resiliency Network: New York Lawyers for the Public Interest and Lawyers Alliance for New York, May 2025. https://www.nylpi.org/wp-content/uploads/2025/05/Data-Protection-Best-Practices-for-Nonprofits.pdf
5. Kelly DeMarchis Bastide and John Banghart, *Nonprofit Organization Data Privacy and Security* (presentation). Venable LLP, March 16, 2023. https://www.venable.com/-/media/files/events/2023/03/nonprofit-organization-data-privacy-and-security-p.pdf
6. Katya Abazajian, *2025 Data Empowerment Report.* NTEN, 2025. https://word.nten.org/wp-content/uploads/2025/07/2025-Data-Empowerment-Report.pdf
7. Kyle Behrend and Krista Hiddema, *Nonprofit Guide to CRM Selection.* For The Greater Good, 2025. https://drkristahiddema.com/wp-content/uploads/2025/11/Nonprofit-Guide-to-CRM-Selection.pdf
8. *Guide to Selecting Integrated Systems for Community Foundations.* Technology Association of Grantmakers, June 2022. https://www.tagtech.org/wp-content/uploads/2024/06/TAG-GuidetoCFSystems-final-1.pdf
9. *Strategic Technology Planning Template for Nonprofits.* Tech Impact and Technology Association of Grantmakers, January 2022. https://www.tagtech.org/wp-content/uploads/2023/10/tag_ti_strategic_tech_plan_t.pdf
10. *Responsible AI Adoption in Philanthropy: An Initial Framework for Grantmakers*, version 1. Technology Association of Grantmakers and Project Evident, December 2023. https://www.tagtech.org/wp-content/uploads/2024/01/AI-Framework-Guide-v1.pdf
11. Afua Bruce and Rose Afriyie (ANB Advisory Group), *Deciding on AI: Frameworks for Making Decisions, Use Cases & Tools.* NTEN, 2024. https://word.nten.org/wp-content/uploads/2024/10/3_Deciding-on-AI-2024.07.23.pdf
12. *Tech and Impact: Nonprofit Digital Transformation Research Report.* ThoughtLab for ServiceNow, 2024. https://thoughtlabgroup.com/wp-content/uploads/2024/12/nonprofit-digital-transformation-report-2024.pdf
13. *What Is a Nonprofit CRM? An Introductory Guide.* CharityEngine, undated. https://21030860.fs1.hubspotusercontent-na1.net/hubfs/21030860/Introductory%20Guide%20to%20a%20Nonprofit%20CRM/CE-WhatIsANonprofitCRM.pdf
14. *Twenty Years of Congregational Change: The 2020 Faith Communities Today Overview.* Faith Communities Today, Hartford Institute for Religion Research, 2020. Publisher site: https://faithcommunitiestoday.org/ (exact PDF URL not recorded in the 3nity corpus index).
15. *Equity Guide for Nonprofit Technology.* NTEN, September 2020. https://word.nten.org/wp-content/uploads/2021/07/NTEN-Equity-Guide-for-Nonprofit-Technology_September_2020_v2.pdf
16. *Nonprofit Operations Toolkit*, 3rd edition. Montana Nonprofit Association, 2024. https://mtnonprofit.org/wp-content/uploads/2024/12/NonprofitOperationsToolKit3rdEdPub.pdf
17. *Organizational Planning & Implementation Workbook*, 2nd edition. Kentucky Nonprofit Network, 2019. https://www.kynonprofits.org/sites/default/files/P&P%20workbook_final_0.pdf
18. Nancy Bacon and Margaret Meps Schulte, *Disaster Planning for Nonprofits: An Action-Oriented Guide with Tools You Can Use*, 2020. https://www.wafarmersmarkettoolkit.org/wp-content/uploads/2021/02/Nonprofit-Disaster-Plan-Guide-v1.pdf
19. *Nonprofit Business Continuity Plan Worksheet* (based on a UC Santa Barbara continuity template). Southwest Florida coalition (swflcoalition.org), 2025. https://swflcoalition.org/wp-content/uploads/2025/08/Nonprofit-Business-Continuity-COOP-Worksheet.pdf
20. *Nonprofit Organization Disaster Continuity Plan.* NECHAMA – Jewish Response to Disaster, 2025. https://nechama.org/wp-content/uploads/2025/04/Nonprofit-Organization-Disaster-Continuity-Plan.pdf
21. Peter Mirus, *Relationships & Constituent Journey Mapping* (presentation). Build Consulting, 2020. https://buildconsulting.com/wp-content/uploads/2020/09/relationships-and-constituent-journey-mapping.pdf
22. *Social Media Toolkit for Nonprofits.* La Crosse Area Community Foundation, 2025. https://www.lacrosseareafoundation.org/wp-content/uploads/2025/09/Social-Media-Toolkit-La-Crosse-Area-Community-Foundation.pdf
