Distilled by 3nity from public nonprofit-sector and church guides listed under Sources. Last updated 2026-12-21. Part of an ongoing research and development project.

# Digital Marketing Knowledge for Mission Organizations

This is reference material for the assessment skills `digital-marketing-health-check`, `campaign-funnel-diagnostic`, `tracking-attribution-audit`, `donation-page-friction-audit`, `email-program-health-check` and `social-media-health-check`. It helps a skill judge how healthy an organization's digital marketing is and where it leaks. It is not a guide to writing posts, emails, ads or page copy; the skills diagnose and describe what is needed, and leave production to the organization or its professionals.

How to read it:
- A bracket number like [3] points to the Sources list at the bottom.
- Lines marked "(3nity practice note)" are working guidance from 3nity, not findings from a source. Treat them as starting points to test.
- Thresholds marked "(3nity default heuristic)" are 3nity's own rules of thumb, not industry statistics. Default values live in `shared/benchmarks.yaml`.
- "(dated)" means the figure comes from before 2015, or the source describes platforms that have since changed.
- Website page structure, donation-page best practices, search content and accessibility are covered in `plugins/nonprofit-growth/knowledge/website-and-search.md`. This file cross-references it rather than repeating it.
- Email sender rules, consent and cookie law, and other legal specifics are not stated here. See `reference/digital-compliance.md`.

---

## 1. Digital maturity stages

**What the research says**
- A 2024 survey of 300 nonprofit leaders by ThoughtLab for ServiceNow grouped organizations into three maturity bands: Starters, Advancers and Pacesetters [1]. Respondents in that survey spent on average 3.9% of revenue on technology, 52% had no dedicated innovation budget, and 47% said senior leaders lacked digital knowledge [1]. The sample leaned toward very large organizations, so treat these as signals of direction, not as norms for a small nonprofit.
- Many respondents in the same survey reported that past digital projects had no effect, or a negative effect, on results such as donor retention [1]. Buying tools without a plan to use them is a common failure (3nity practice note).
- A 2023 Unit4 study found that about six in ten nonprofits named digital transformation a key priority [2].
- NTEN's 2025 research found a lasting gap between what organizations say in policies and plans and what they actually practice with data [9].

**3nity's four-stage scale for the health check** (matches the `org_health.maturity_levels` in `shared/benchmarks.yaml`; 3nity default heuristic)

| Stage | What it usually looks like |
|---|---|
| 1. Emerging | Website exists but is rarely updated. Email goes out irregularly from a basic tool. Social posting is ad hoc. No analytics, or analytics nobody reads. Online gifts are not tied back to a source. |
| 2. Developing | A regular email schedule and sign-up form. One or two active social channels. Analytics installed with at least the donation confirmation tracked. Campaign links tagged some of the time. |
| 3. Established | A written channel plan with an owner for each channel. Segmented email. Conversions tracked for donations, sign-ups and registrations. Tagged links on every campaign. Monthly review of a small dashboard. Online data flows into the CRM. |
| 4. Leading | Testing is routine. Results are compared across channels using a consistent attribution view. Journeys are automated with human review. Data, consent and privacy practices are documented and audited. |

Score each area (website, search, email, social, paid, tracking, donation flow) on this scale. An organization is rarely at one stage across the board; the weakest area usually limits results most (3nity practice note).

**Maturity signals beyond tools** (use alongside the table)
- *Written plans.* Kentucky Nonprofit Network's excellence workbook lists a marketing plan, a social media plan with policies, and a crisis communications plan among the documents a well-run nonprofit should hold [15]. Count which exist, when each was last reviewed, and whether staff can find them.
- *Capacity match.* A 2025 community foundation toolkit sets social media expectations by the hours a team really has each week, from a minimal tier (one platform, a post or two a week, answer messages) up to a tier with a content calendar, testing and delegated tasks [14]. A health check should judge an organization against the capacity it has, and flag plans that need more hours than anyone holds (3nity practice note).
- *Formal review.* One communications toolkit recommends a written evaluation of communications every six to twelve months [17] (dated, 2017). No review cycle at all is an Emerging-stage signal (3nity practice note).

Basics come first. One widely used guide advises getting the website and email program working well before worrying about social media follower counts [3]. The health check should weight website, email and tracking ahead of social reach (3nity practice note).

## 2. The funnel and what to measure at each stage

Most marketing guides describe some version of a path from first contact to lasting support. Georgetown's Center for Social Impact Communication sorts digital metrics into awareness, engagement and behavior tiers [4]. Cause Communications stresses the gap between outputs (what you produced) and outcomes (what changed as a result) [5]. 3nity uses four stages for the funnel diagnostic:

**Awareness**: people who did not know you now encounter you.
- Measure: website users and new users by source, search impressions, social reach and impressions, email list additions from new sources, event attendance from outside the existing base [4].
- Warning signs: traffic comes almost entirely from people who already know you (direct and branded search); no growth in new users over a year (3nity practice note).

**Engagement**: people interact and show interest.
- Measure: pages per session and time on key pages, email open and click rates, social comments, shares and saves, video views past the first few seconds, return visits [4].
- Warning signs: high reach but very low interaction; email clicks falling while list size grows (3nity practice note).

**Conversion**: people take a step that matters to the mission.
- Measure: donations, recurring gift sign-ups, volunteer and event registrations, email sign-ups with their referral source, service inquiries. Set these up as tracked conversions in analytics [4][6].
- Warning signs: no conversion tracking at all; donation page visits without a matching record of completed gifts; conversion rate dropping on phones only (3nity practice note).

**Retention**: people stay and deepen their support.
- Measure: second-gift rate for first-time online donors, recurring donor failure and cancellation counts, email list churn, repeat volunteers and attendees. The RFM idea (recency, frequency, monetary value) is a simple way to sort supporters by how recently, how often and how much they engage [3].
- Warning signs: no planned follow-up after a first online gift; nobody watches failed recurring payments (3nity practice note).

For each stage, the diagnostic records: the metric, the current value (from the organization, never invented), the trend, the data source, and the leak it suggests (3nity practice note). Compare an organization against its own past performance first; one guide argues your own history is the most useful benchmark [6].

**Sort reported metrics by level.** A 2023 United Nations crisis communication toolkit lays out an evaluation dashboard that runs from inputs (the activity), to outputs (posts, stories, attendance), out-takes (engagement, recall, awareness), outcomes (understanding, trust, advocacy) and finally impact (social change) [16]. In a diagnostic, tag each metric the organization reports with its level. Reports that stop at outputs and out-takes are common and show activity, not results (3nity practice note).

**Communications audit.** A simple inventory helps the funnel diagnostic: list every communication piece sent in the past year (website, social, events, press, e-news) and record for each its goal, intended audience, effort, cost, brand consistency and whether the goal was met [17] (dated, 2017). Pieces with high effort and no stated goal are the first candidates to cut (3nity practice note).

## 3. Channel roles

Each channel has a job. A health check asks whether each channel is doing its job, not whether it is busy (3nity practice note).

- **Website**: the hub. Every other channel should send people somewhere useful on it. Track where visitors go, how long they stay, and which campaigns cause traffic spikes [5]. Page-level standards are in `website-and-search.md`.
- **Organic search**: people looking for help, volunteering or a place to give. Content and structure guidance is in `website-and-search.md` §4.
- **Google Ad Grants**: free search ads for eligible nonprofits. Compliance rules are handled by the `ad-grants-compliance` skill in the `nonprofit-growth` plugin; this plugin only checks whether grant traffic reaches a tracked conversion (3nity practice note).
- **Email**: the most direct owned channel for both news and fundraising. Cause Communications calls it one of the cheapest and most direct ways to reach supporters, and an important fundraising tool [5]. See §5.
- **Social media**: discovery, community and social proof. It can drive traffic, but platforms limit how many followers see each post [6]. See §6.
- **Paid digital ads**: search, social and display ads bought with a budget. Costs are usually charged per click, per thousand impressions or per action, and each ad should send people to a matching landing page [5].
- **Peer-to-peer and crowdfunding**: supporters raise money from their own networks on campaign pages. Cause Communications notes many groups now use these alongside their own donation pages [5]. A health check asks whether fundraiser pages are branded, whether gifts flow into the CRM, and whether new donors from these pages get a follow-up path (3nity practice note).

- **Text messaging (SMS)**: short alerts and reminders. A 2019 refugee resettlement toolkit describes bulk text messages in several languages for notices such as office closures and fraud warnings [18]. Consent and calling-hours rules for texting are in `reference/digital-compliance.md`; the health check only asks whether consent is recorded and the channel has an owner (3nity practice note).

**Audience fit.** Channel choice should follow the people being served. The same refugee toolkit prioritizes visual simplicity, low-literacy and low digital-literacy needs, and cultural and language adaptation, delivered through a mobile-optimized site, an app and texts [18]. Health-check questions (3nity practice note): Which languages do the people served use, and which channels exist in them? Does key content work on a basic phone? Is anything essential available only as dense text or only on one platform?

**Signs a channel looks abandoned.** A veterans' organization toolkit warns that a homepage still announcing events from months ago tells visitors the group is inactive, and that a rarely updated account can do more harm than having none [19]. Check last-updated dates on the homepage, events page and each social profile.

Channel questions for the health check (3nity practice note): Who owns the channel? What is its single main goal? What conversion does it feed? How often is it reviewed? What would happen if it stopped tomorrow?

## 4. Donation page friction factors

Best practices for donation pages (single page, few fields, suggested amounts, payment options, monthly giving, trust signals, mobile-first, tracking) are in `website-and-search.md` §3. The `donation-page-friction-audit` skill uses those plus the friction points below.

**Friction to check** (3nity practice note unless cited)
- Number of steps and screens from "Donate" click to confirmation; each extra screen is a place to drop off.
- Required fields beyond what the gift and receipt need (title, phone, how-did-you-hear made mandatory).
- A redirect to a third-party page that looks different from the organization's site, with no explanation.
- Slow load on a phone connection, layout shifts, or a form that only works after scrolling sideways.
- Error messages that clear the form, appear only at the top, or do not say what to fix.
- Missing digital wallets or bank payment where the platform offers them.
- A forced account creation or log-in before giving.
- Recurring option hidden, or preselected without clear terms (see `website-and-search.md` §3).
- No visible security cues. Card payments should go through a processor that meets the card industry's security standard (PCI DSS); one CRM vendor guide recommends choosing a certified processor [10].
- A confirmation page with no next step (share, sign up, learn more) and no tracking tag.
- Receipt email slow, missing tax wording, or sent from an address donors do not recognize. Receipt rules are in `reference/digital-compliance.md` and the finance plugin.

**How to audit** (3nity practice note): complete a small real test gift on a phone and on a desktop; time each step; record every field; screenshot errors; check that analytics recorded the gift with the right source; check that the CRM record and receipt arrived. Never ask the organization for card details or log-ins.

## 5. Email program health

**List growth and churn**
- Lists shrink naturally as people change addresses or unsubscribe. A 2010 guide put typical annual loss at 20 to 30 percent of a list (dated) [3]. Growth has to outpace that loss.
- Sign-up options should appear on every page of the site and on every form the organization uses [3].
- Know how each address joined. Opt-in means the person chose to join; opt-out means they were added and can leave [5]. Purchased or traded lists are a deliverability and trust risk (3nity practice note).

**Deliverability concepts** (rules and thresholds in `reference/digital-compliance.md`)
- Mass emails can be filtered into a separate tab or into spam, so not everyone on the list actually sees them [11].
- Sender authentication (SPF, DKIM and DMARC records on the sending domain) tells inbox providers the mail is genuine. Major mailbox providers now expect it from bulk senders (3nity practice note; details in `reference/digital-compliance.md`).
- Bounces, spam complaints and long-inactive addresses all hurt sender reputation. Regular removal of hard bounces and a re-engagement or sunset rule for inactive subscribers keep the list healthy (3nity practice note).
- A visible, one-click unsubscribe and a recognizable sender name and address reduce complaints (3nity practice note).

**Frequency and fatigue**
- Too often looks like spam; too rarely and readers forget you [5]. Watch unsubscribes after each send; a spike suggests sending too often [5]. Crisis guidance also warns that too many emails lead to unread messages and unsubscribes [11].

**Segmentation**
- Segment by relationship (donor, monthly donor, volunteer, client family, event attendee), by recency of engagement, and by interest where known [3]. RFM is one way to group supporters [3].
- Signs of weak segmentation (3nity practice note): every message goes to the whole list; donors get the same appeal the week after giving; new subscribers get no welcome sequence.

**Engagement metrics**
- Track open rate, click rate, unsubscribes and conversions per send [3][4]. Cause Communications recommends testing one change at a time, such as a subject line, so you know what caused a difference [5].
- Open rates are less reliable than they used to be because some mail apps load images automatically for privacy, which can count as an open. Weight clicks and conversions more heavily than opens (3nity practice note).

**Email health questions** (3nity practice note): How many active subscribers? How many joined in the last 12 months, and from where? Is sender authentication set up? What share of the list has not opened or clicked in a year? Is there a welcome series, a donor thank-you path and a lapsed-supporter path? Who reviews results, and how often?

## 6. Social media health

**Platform fit**
- Start with one or two platforms that serve your goals rather than opening an account everywhere [7] (dated). Choose platforms based on where your audience is and the kind of content you can sustain [8].
- Retire a platform that drains time without moving the mission; your data can justify stepping back [6].

**Consistency**
- Post on a steady, sustainable rhythm and plan it with a content calendar [8]. The rhythm matters more than the number; a schedule the team cannot keep will collapse (3nity practice note).
- Gaps of several weeks, abandoned accounts still linked from the website, and outdated profile details are health-check flags (3nity practice note).
- Recommended frequency varies widely between sources, from one or two posts a week for a small team [14] to daily posting on some platforms [19]. Do not score against a fixed number; score against the rhythm the organization set for itself and its staff hours (3nity practice note).
- Staff time, not software, drives the ongoing cost of social media: making content, posting, answering comments and reviewing results [20] (dated, 2016). Ask who does this work and how many hours it takes.

**Account control**
- Keep at least two administrators on every account so the channel does not depend on one person, which matters most in volunteer-run groups [19].
- When someone leaves, remove them from each platform, from design tools and from shared content storage; change any shared passwords; assign new admins; and update bios, auto-replies and contact emails that still point to that person [14]. Account security is covered in `technology-and-security.md` §6.
- If staff are asked to share organization posts, a short policy should state its purpose, who it covers, how personal and work accounts differ, and what stays confidential [14].
- Supporter content: reshare only posts that are public, and credit or ask permission; private posts should not be reused [14].

**Engagement versus reach**
- On-platform goals (impressions, engagement, followers) help awareness, but off-platform goals (sign-ups, donations, volunteers measured on your site) are closer to real impact [6].
- Platforms decide how many followers see each post, so organic reach has fallen over time and interaction carries more weight [6].
- Follower count alone is a vanity measure (3nity practice note). Assess comments, shares, saves, replies to messages, and clicks to the site.
- Use the platform's terms consistently in a report: reach (people who saw at least one post), reactions (people who interacted in any way) and followers (people who chose to follow) [19]. Native insights on business accounts are free on the major platforms [14].
- Set goals per quarter, tied to off-platform results where possible, such as click-throughs to the site [20] (dated, 2016).

**Listening and community care**
- Monitor what people say about your cause and your organization, not only your own posts [3][7].
- Respond to messages that are not spam, and keep a written moderation policy that explains when comments are removed [6]. Common grounds for removal named in one toolkit: hateful or obscene content, personal attacks, threats, posts that expose someone's private information, unrelated or partisan content, and claims shown to be false [19]. Check that the rules are published where commenters can see them.
- Listening that works has a stated purpose, chosen tools, defined search terms (organization name, leaders' names, program names, place, platforms and time period), a habit of checking other research, and regular review of the terms as conversations shift [16]. Ask whether anyone receives alerts for the organization's name and its leaders (3nity practice note).
- Equal access: caption videos, add image descriptions, and avoid putting key information only inside images (3nity practice note; see `website-and-search.md` §6).

**Crisis readiness on digital channels**
- A 2026 crisis communications deck for nonprofits lists what a plan should hold: a guide to judging the type and severity of a crisis, roles for each team, an internal update method, current contacts for key staff, an approval path for messages, pre-approved wording, and the social media policy [21]. It also recommends practice simulations and escalation rules based on the volume of negative mentions [21]. Name these as that consultancy's approach; do not apply its thresholds as norms.
- The same deck advises pausing scheduled promotional posts when a local tragedy happens [21]. Check whether someone can stop scheduled posts and email sends quickly (3nity practice note).
- A 2025 nonprofit crisis toolkit stresses watching for early negative sentiment or false information, and giving updates through several channels at once so they stay consistent [22].
- Continuity guides add that the organization needs working log-ins to its website and social accounts, plus a ready message template, to post during a disaster [23].

**Social health questions** (3nity practice note): Which platforms, and why each? Posting rhythm over the last 90 days? Who answers messages, and how fast? Which posts drove site visits or sign-ups? Is there a moderation and crisis plan? Are logins held by the organization, with more than one admin?

## 7. Tracking and attribution

**Analytics basics** (3nity practice note unless cited)
- Analytics (for most nonprofits, Google Analytics 4) should be installed on every page, including donation, registration and thank-you pages. If those pages sit on a third-party platform, check whether the platform supports the same analytics property or cross-domain tracking; otherwise gifts appear to come from nowhere.
- Set up events for the actions that matter, and mark the important ones as key events (GA4's current term for conversions). Typical key events: completed donation, recurring sign-up, email sign-up, volunteer or event registration, service inquiry. Setting up conversion goals in analytics is recommended across the sources [4][6].
- Send gift value with donation events where the platform allows it, so revenue by source can be compared.
- Test every key event after any site or form change.

**UTM discipline** (3nity practice note)
- Tag every link you control that points to your site from email, social, ads, partners and QR codes, using source, medium and campaign at minimum.
- Keep a shared naming sheet: lowercase only, one separator style, a fixed list of source and medium values. Mixed spelling splits one campaign into several rows.
- Never tag internal links on your own site; it overwrites the real source.
- Watch for "(not set)" or unexpected "direct" traffic: often a sign of missing tags or redirects stripping them.
- Make sure campaign names match across the ad platform, analytics and the CRM so totals can be reconciled.

**Attribution models**
- When analytics gives all credit to the last click, earlier touches look worthless. One guide gives the example of a visitor who first arrives from a social post and returns later through search to sign up; search gets the credit unless you look at assisted conversions [6].
- Common models to name in an audit: last click, first click, linear, time decay, position-based, and data-driven. Google Analytics 4 has narrowed the models it offers over time, so check current Google documentation before recommending one (3nity practice note).
- Ad platforms count conversions their own way and usually report more than analytics does. Expect differences; explain them rather than adding them up (3nity practice note).
- For a small organization, a consistent simple view (source and medium of the converting session, plus first source stored in the CRM) beats a complex model nobody trusts (3nity practice note).

**Consent, cookies and pixels**
- Tracking tools such as cookies, pixels and session replay can trigger privacy claims under older laws; a 2023 law-firm briefing flagged video-privacy and wiretapping suits tied to these tools and advised reviewing website disclosures [12]. Nonprofits are exempt from some state privacy laws but not others [12]. Specific laws and consent rules are in `reference/digital-compliance.md`; state law varies.
- Many organizations rely on general privacy statements rather than active opt-in; NTEN's 2025 survey found 78% use general statements to get consent and 15% give people no way to opt out [9].
- Audit questions (3nity practice note): Which tags and pixels are on the site, and who added them? Do they load on pages with sensitive information (health, immigration, counseling, children's programs)? Does the privacy notice describe them? Is there a consent banner where required, and does it actually block tags until consent? Are ad pixels kept off donation and intake forms that collect sensitive data?

## 8. Benchmarks

- The corpus has no current published email, social or online fundraising benchmark figures with dates. It references M+R Benchmarks as a source of nonprofit online metrics but does not include its figures [5]. Skills must not quote industry rates unless the user supplies a dated, cited figure; add any such figure to `shared/benchmarks.yaml` under `sourced:` with source and year.
- Default practice: compare the organization with its own prior periods first [6]. Where a threshold is needed, label it "3nity default heuristic".
- Set targets before a campaign starts, segment results by audience, and test along the way [24]. A health check should ask whether targets existed in advance or were written after the results came in (3nity practice note).
- Peer comparison: one foundation toolkit suggests tracking four or five benchmark organizations (field leaders, groups with similar goals, and ones whose approach you admire) for platforms used and how they engage people [20] (dated, 2016). Use peers for qualitative comparison, not as numeric norms.
- Budget context: a Canadian consultant's webinar suggested putting about 9 to 12 percent of the annual budget toward marketing and communications [25] (dated, c. 2015). This is one practitioner's recommendation, not a measured sector average; do not use it as a pass/fail line.

## 9. Church and ministry notes

- The 2020 Faith Communities Today national survey found congregations with online giving rose from 31% to 58% over about five years, yet only 30% strongly encouraged its use [13]. It also found that having online giving was associated with about $300 more in annual giving per regular participant [13] (an association, not proof of cause).
- The same survey found 92% of congregations had a Facebook page but only about half were active users, and 53% had streaming while 32% used it seriously [13]. In a church health check, separate "has the tool" from "uses it well" (3nity practice note).
- Church funnels often run visit → connect (group or serving) → give, with online giving, event sign-ups and plan-a-visit forms as the key tracked actions (3nity practice note; page guidance in `website-and-search.md` §2).
- Prayer requests, pastoral care forms and children's check-in data are sensitive. Keep ad pixels and session replay off those pages (3nity practice note). See `technology-and-security.md` §9.

## 10. Known gaps and dated material

- The corpus has no current guidance on GA4 setup, consent mode, UTM conventions or attribution models beyond the assisted-conversion idea; §7 relies on 3nity practice notes and should be checked against current Google documentation.
- No dated benchmark figures for email, social or online giving were found.
- Several social media sources describe platform features from 2013 to 2018 [6][7]; use them for principles, not platform specifics.
- Kivi Leroux Miller's book [3] is from 2010 and copyrighted; it is cited for principles only.
- Email deliverability (authentication, complaint thresholds, bulk-sender rules) is not covered in the corpus; see `reference/digital-compliance.md`.
- Posting-frequency advice conflicts across sources [14][19]; §6 treats frequency as relative to capacity.
- Crisis material [21][22] is general; the escalation thresholds in [21] are a consultancy's own and are not reproduced.

---

## Sources

1. *Tech and Impact: Nonprofit Digital Transformation Research Report.* ThoughtLab for ServiceNow, 2024. https://thoughtlabgroup.com/wp-content/uploads/2024/12/nonprofit-digital-transformation-report-2024.pdf
2. *Nonprofits on the Road to Digital Transformation* (white paper). Unit4, 2023. https://info.unit4.com/rs/400-HYB-295/images/Unit4-wp-Nonprofits-on-the-road-to-digital-transformation-WP011123INT.pdf
3. Kivi Leroux Miller, *The Nonprofit Marketing Guide: High-Impact, Low-Cost Ways to Build Support for Your Good Cause.* Jossey-Bass (John Wiley & Sons), 2010. Copyrighted book; cited for principles only.
4. *Stories Worth Telling: A Guide to Strategic and Sustainable Nonprofit Storytelling.* Georgetown University Center for Social Impact Communication, 2016. https://csic.georgetown.edu/wp-content/uploads/2016/12/stories-worth-telling.pdf
5. *Communications Toolkit.* Cause Communications, 2019. https://causecommunications.net/PDF/CC_Communications_Toolkit.pdf
6. *Ultimate Nonprofit Social Media Guide* (also published as *The Nonprofit Organization's Guide to Social Media*). Whole Whale, undated (c. 2017). https://www.charities.org/wp-content/uploads/legacy/9.%20Ultimate%20Nonprofit%20Social%20Media%20Guide_%20Whole%20Whale.pdf and https://wholewhale.com/wp-content/uploads/The-Nonprofit-Organizations-Guide-to-Social-Media.pdf
7. *The Art of Listening: Social Media Toolkit for Nonprofits.* The Greenlining Institute, 2013. https://greenlining.org/wp-content/uploads/2013/09/The-Art-of-Listening-Social-Media-Toolkit-for-Nonprofits.pdf
8. *Social Media Toolkit for Nonprofit Organizations.* National Organization for Rare Disorders (NORD), undated. https://learn.rarediseases.org/wp-content/uploads/2021/12/Social-Media-Toolkit-for-Nonprofit-Organizations.pdf
9. Katya Abazajian, *2025 Data Empowerment Report.* NTEN, 2025. https://word.nten.org/wp-content/uploads/2025/07/2025-Data-Empowerment-Report.pdf
10. *What Is a Nonprofit CRM? An Introductory Guide.* CharityEngine, undated. https://21030860.fs1.hubspotusercontent-na1.net/hubfs/21030860/Introductory%20Guide%20to%20a%20Nonprofit%20CRM/CE-WhatIsANonprofitCRM.pdf
11. *Crisis Communications Toolkit for Philanthropy.* Center for Disaster Philanthropy, 2022. https://disasterphilanthropy.org/wp-content/uploads/2022/02/Crisis-Communications-Toolkit-for-Philanthropy.pdf
12. Kelly DeMarchis Bastide and John Banghart, *Nonprofit Organization Data Privacy and Security* (presentation). Venable LLP, March 16, 2023. https://www.venable.com/-/media/files/events/2023/03/nonprofit-organization-data-privacy-and-security-p.pdf
13. *Twenty Years of Congregational Change: The 2020 Faith Communities Today Overview.* Faith Communities Today, Hartford Institute for Religion Research, 2020. Publisher site: https://faithcommunitiestoday.org/ (exact PDF URL not recorded in the 3nity corpus index).
14. *Social Media Toolkit for Nonprofits.* La Crosse Area Community Foundation, 2025. https://www.lacrosseareafoundation.org/wp-content/uploads/2025/09/Social-Media-Toolkit-La-Crosse-Area-Community-Foundation.pdf
15. *Organizational Planning & Implementation Workbook*, 2nd edition. Kentucky Nonprofit Network, 2019. https://www.kynonprofits.org/sites/default/files/P&P%20workbook_final_0.pdf
16. *Crisis Communication Toolkit.* United Nations Office of Counter-Terrorism, Global Programme on Preventing and Countering Violent Extremism, 2023. https://www.un.org/counterterrorism/sites/default/files/final_crisis_communication_toolkit_20042023.pdf
17. *The NonProfit Communications Toolkit.* SERA Community Ventures, 2017. https://www.seracommunityventures.ca/wp-content/uploads/2017/08/SERA-NonprofitComToolkit.pdf
18. *Refugee Communications Toolkit.* Cultural Orientation Resource Exchange (CORE), 2019. https://www.coresourceexchange.org/wp-content/uploads/2019/09/Complete-Refugee-Communications-Toolkit-1.pdf
19. *Public Relations Toolkit.* The American Legion, Media & Communications Division, c. 2021. https://www.legion.org/getmedia/9a58297c-b1f1-48fc-9c99-ad1dade6ce26/09pr0621-pr-toolkit-0.pdf
20. *Getting Started with Social Media: A Strategy Toolkit for Nonprofits.* Rita Allen Foundation, 2016. https://ritaallen.org/app/uploads/2016/08/RAF-Social-Media-Toolkit-compressed.pdf
21. *Meet the Moment: Crisis Communications for Nonprofits* (presentation). Epic Marketing Consultants, published by the Delaware Community Foundation, 2026. https://delcf.org/wp-content/uploads/2026/02/Meet-the-Moment-NonProfit-Crisis-Comms-2026.pdf
22. *Crisis Response Toolkit for Nonprofits.* Nonprofit Alliance (Bermuda), 2025. https://nonprofitalliance.bm/wp-content/uploads/2025/01/Crisis-Response-Toolkit-for-Nonprofit-Organizations-1.pdf
23. Nancy Bacon and Margaret Meps Schulte, *Disaster Planning for Nonprofits: An Action-Oriented Guide with Tools You Can Use*, 2020. https://www.wafarmersmarkettoolkit.org/wp-content/uploads/2021/02/Nonprofit-Disaster-Plan-Guide-v1.pdf
24. *Marketing, Communications and Branding Strategies: A Toolkit for Mission Success.* Mission Spark, 2018. https://missionspark.org/wp-content/uploads/2018/12/Mission-Spark-Marketing-Communications-and-Branding-Toolkit-FINAL.pdf
25. Kim Fuller, *Creating a Communications Plan That Works!* (webinar slides). Philanthropic Communications for CanadaHelps, undated (c. 2015). https://www.canadahelps.org/media/C-Helps-webinar_CommsPlan_KF_ENG_Feb10.pdf
