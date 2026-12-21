---
name: infrastructure-scaling-plan
description: Find which infrastructure (finance, HR, technology and data, development, facilities, governance) is lagging a nonprofit's, ministry's or church's growth, and sequence the next hires and systems over 12–24 months with "add X when Y" triggers. Use for "scaling plan", "we're growing too fast", "what should we hire next", "back office can't keep up".
---

# Infrastructure Scaling Plan

Follow `../../shared/house-rules.md` throughout.

## What this produces
A scaling plan: a gap table comparing current infrastructure with what the org's size and growth call for, in six areas (finance, people and HR, technology and data, development, facilities, governance); a 12–24-month sequence of hires, outsourced roles and systems, each tied to a trigger ("add X when Y"); and a list of things not to do yet. It estimates no dollar costs unless the user gives cost figures. It doesn't write job postings or recruiting copy (rule 10); it describes each role in one or two lines.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, finances.annual_revenue, finances.revenue_mix, finances.operating_reserve_months, finances.financial_review, finances.federal_awards_annual, governance.board_size, governance.committees, team.*, programs, goals.

Ask the missing ones, plus these, in one numbered message:
1. Current annual budget, and where you expect it to be in 12 and 24 months? What is driving the growth (new program, new site, a large grant or contract, a capital project)?
2. Staff today: paid FTE, and how many report directly to the chief executive? Who handles finance, HR, IT and fundraising now (staff, contractor, volunteer, board member, nobody)?
3. Finance: who keeps the books, how many days after month end do statements reach the board, and do you have a review or audit?
4. People: do you have a handbook, current job descriptions, a pay scale and annual reviews? How is payroll run? Any rise in turnover, vacancies or burnout?
5. Technology and data: which core systems do you use (accounting, donor or member database, program or case data, file storage), does each have an owner, and is multi-factor login on?
6. Development: is there a written fundraising plan and a donor database, and how much of the chief executive's time goes to fundraising?
7. Facilities: owned, leased or shared? Any lease end, space shortage or new site coming in the next 24 months?
8. Governance: board committees in place, and has the board's makeup changed with the growth?
9. Any cost figures you want included (quotes, salary ranges you've set, contract prices)? If none, the plan will stay in staffing and systems terms, without dollars.

Reference: `../../knowledge/succession-and-sustainability.md` (Section C: lagging cues, budget-band table, cited points, sequencing), `../../knowledge/organizational-health.md` (domains 2, 4, 5, 8 and stage-of-life cues) and `../../shared/benchmarks.yaml` → `finance`, `governance`, `org_health`. For faith-based orgs, also `../../shared/faith-and-ministry.md`.

## Steps
1. **Place the org on the budget bands** for today, 12 months and 24 months, using the knowledge file's table (3nity default heuristic). Say plainly that budget is a rough proxy, and adjust up a band for complexity: government contracts, several sites, many restricted grants, a large payroll, or sensitive client data.
2. **Check the lagging cues** from the knowledge file: statements later than about 30 days after month end, more than about seven direct reports to the chief executive (both 3nity default heuristics), rising turnover or vacancies, fundraising trailing program growth, an org chart unchanged since a big size change. List each cue that applies, with the evidence.
3. **Gap table, six areas.** For each: what is in place now, what the band (today and at the 24-month size) suggests, the gap, and severity (Urgent, Next, Later). Finance, people, technology and development come from the band table. For the other two (3nity practice note):
   - **Facilities:** space and lease fit the 24-month headcount and programs; leases and contracts have been reviewed; a new site has an owner and an opening checklist.
   - **Governance:** committees match the work (finance at minimum once there is paid staff; audit once an audit is required); board skills fit the next stage; meetings meet `governance.meetings_per_year_min` (3nity default heuristic).
   Flag as Urgent any single person holding banking, signing and payroll with no backup (`org_health.key_person_risk_flag`, 3nity default heuristic).
   If federal awards are present, note that a federal single audit applies above a spending threshold and that the threshold changed in 2024; tell the org to confirm the current figure and any state or funder audit rules with its accountant. Don't state that the org does or doesn't need an audit.
4. **Sequence the plan over 12–24 months.** Follow the knowledge file's order (3nity practice note): finance basics first, then people systems, then technology and data, then development capacity when a plan, a database and leadership time exist. Fit governance and facilities where their triggers fall. For each item give:
   - what to add (a role, outsourced or fractional service, system or policy);
   - the trigger that says it's time;
   - the earliest quarter;
   - an owner role;
   - what it replaces or relieves.
   Prefer shared, fractional or outsourced options before full-time hires where the knowledge file supports it.
   Trigger patterns to draw on (all 3nity default heuristics; adjust to the org):
   - **Finance:** add a part-time or fractional controller when statements run past 30 days for two quarters in a row, or the budget enters the next band.
   - **People:** add a management layer when the chief executive has more than about seven direct reports for a sustained period, or headcount nears 10–15; put a handbook, job descriptions and a reviewed payroll process in place before the next hire.
   - **Operations:** write a delegation of authority (who approves what) and procedures for the three most fragile tasks before adding a second site or program.
   - **Technology and data:** name an owner for each system and turn on multi-factor login now; review the system set when manual re-entry between systems takes hours each week, or when sensitive client data is added.
   - **Development:** add a development role when a written plan shows how the role pays back and a donor database is in use.
   - **Facilities:** start a space decision at least 12 months before a lease ends or headcount outgrows the space.
   - **Governance:** add a finance committee once there is paid staff, and an audit committee once an audit is required.
5. **Costs.** Only if the user gave cost figures: add a cost column and show the arithmetic. Otherwise write "[cost: get quotes]" and do not estimate.
6. **Stabilize first.** If the operating reserve is in the critical band of `finance.operating_reserve_months`, or the org has run deficits per `finance.surplus_trend_flag` (both 3nity default heuristics), say so at the top: stabilize the budget before adding fixed costs, and move growth hires behind a financial trigger.
7. **Not yet.** Name 2–3 investments that look attractive but come too early (for example a full development team before a fundraising plan and database exist), and the trigger that would make each worth revisiting.
8. **Faith-aware wording.** For churches and ministries: staff growth often follows attendance and ministry growth; separate pastoral staff from operations staff in the plan; facilities usually loom larger (owned buildings, deferred maintenance, rental use); and the "board" may be elders, a council or a denominational body. Use the org's terms.

## Output format

### Infrastructure Scaling Plan — {org.name}
One line: budget today and in 24 months (as given), growth driver, date.

### Where you are
Budget band now, at 12 and at 24 months, with complexity adjustments. Lagging cues that apply, as bullets with evidence.

### Gap table
Table: Area | In place now | What the next stage calls for | Gap | Severity

### 12–24 month sequence
Table: Quarter | Add | Type (hire / fractional / outsourced / system / policy) | Trigger | Owner | Relieves
Add a Cost column only if the user gave cost figures.

### Not yet
Bullets: investment, why it's early, trigger to revisit.

### First 90 days
3–5 concrete steps from the top of the sequence, each with an owner role.

## Rules
- No dollar figures unless the user supplied them; show the arithmetic when they did.
- Budget bands and staffing cues are labeled "3nity default heuristic". Knowledge-file points are 3nity's summary of sector guidance; don't paste the source list.
- Name categories of help and systems (cloud accounting, payroll service, donor database, managed IT provider), never vendors or products.
- Don't write job postings or recruiting copy; describe each role in one or two lines.
- This touches HR, financial and audit matters, so add the rule 11 review line before the close.
- Offer once to save the plan as a markdown file in the project folder.

## Close
End with the `infrastructure-scaling-plan` line from `../../shared/cta.md`.
