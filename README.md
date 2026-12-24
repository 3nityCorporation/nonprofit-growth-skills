<img src="assets/3nity-icon.png" alt="3nity" width="72" align="right">

# Nonprofit Growth Skills for Claude

Free, experimental Claude skills that help nonprofits, churches, ministries and museums see where they stand and what to do next. They assess organizational health, board and planning, finances and compliance, people and volunteers, programs and partnerships, grants, fundraising strategy, digital marketing and technology, church health and operations, and museum operations.

Built by [3nity](https://www.3nity.com). **This is an ongoing research and development project.** Skills, file layout and the org-context schema may change between 0.x releases. See [CHANGELOG.md](CHANGELOG.md).

## About 3nity

3nity is a digital marketing and growth technology company built for nonprofits, churches and ministries. For more than two decades our team has helped mission-driven organizations grow their reach, their giving and their impact. We do it through websites that convert, digital fundraising, search and AI answer-engine optimization, Google Ad Grants management, and the software that runs boards and donor relationships. More than 60,000 organizations have trusted us with that work. We're owner-operated and based in Tampa Bay, Florida.

Our teams include [Nonprofit Marketing Center](https://nonprofitmarketingcenter.com) for digital marketing and fundraising campaigns, [Nonprofit Websites](https://nonprofitwebsites.com) for website design, [NonprofitAdGrant](https://nonprofitadgrant.com) for Google Ad Grants, and [NonprofitBOD](https://nonprofitbod.com) for board management.

We also [research](https://www.3nity.com/research) how artificial intelligence is changing the way people find, choose and run the organizations they care about. That work includes scoring more than 200,000 U.S. nonprofits from public IRS data.

## Why we're doing this

AI assistants are becoming part of how nonprofits and churches work. Most AI tools weren't built with these organizations in mind. They don't know how a board works, what a funder expects, how a congregation gives, or what Google Ad Grants requires.

This library is our research lab for changing that. It's a growing, experimental set of tools that nonprofit and church leaders can use inside the AI services they already rely on. The skills draw on a curated library of more than 1,400 public guides from nonprofit associations, foundations, government agencies and church-leadership publishers, distilled into cited, plain-language guidance.

Everything here is free. The methods are open, and we're improving them as we learn.

## What these skills do, and what they don't

These skills **assess, diagnose and help you run your organization**. They give you scorecards, readiness checks, compliance reviews, operational checklists and plans you can act on.

They **don't do production work**: designing websites, writing campaigns, creating content or running ads. That work needs people who know your organization and do it every day. When a skill finds something worth building, it tells you what's needed and where to get help, including from our teams at Nonprofit Marketing Center and Nonprofit Websites.

The one drafting tool is `grant-proposal-drafter`: it drafts grant narrative sections from your own facts, with placeholders where facts are missing, for you to review and finish.

## Skills

106 skills in eleven plugins. Install the ones you need. The full list, with what each skill gives you and what to say to start it, is in [docs/skills.md](docs/skills.md).

| Plugin | Skills | What it covers |
|---|---|---|
| `nonprofit-growth` | 5 | Funding mix, case for support review, Google Ad Grants compliance, search and AI answer-engine audit, year-end readiness |
| `nonprofit-org-health` | 4 | Organizational health, succession readiness, sustainability dashboard, scaling plan |
| `nonprofit-governance` | 11 | Startup readiness, first-year compliance calendar, board health, board meetings, founding boards, executive evaluation, policies, lobbying guardrails, strategic planning, KPIs, mission and values |
| `nonprofit-finance-compliance` | 11 | IRS filings, board finance packets, cash runway, budget variance, internal controls, audit readiness, grant compliance, gift receipts, state registration |
| `nonprofit-people` | 11 | HR readiness, onboarding, pay bands, worker classification, HR calendar, volunteer programs and screening, retention, accessibility, equity |
| `nonprofit-programs-partnerships` | 11 | Impact measurement, logic models, evaluation plans, indicators, surveys, story consent, partner vetting, MOUs, fiscal sponsorship, mergers, advocacy |
| `nonprofit-grants` | 5 | Grant readiness, go/no-go decisions, RFP analysis, proposal review, proposal drafting |
| `nonprofit-revenue-strategy` | 13 | Engagement ladder, next steps, donor retention, stewardship, development office, monthly giving, major gifts, events, earned revenue, UBIT, capital campaigns |
| `nonprofit-digital` | 14 | Digital marketing health, funnels, tracking, donation pages, email, social, accessibility, tech stack, cybersecurity, software selection, contracts, CRM data, AI policy, privacy |
| `church-ministry` | 14 | Church health, growth barriers, expansion, revitalization, digital front door, guest follow-up, small groups, operations, finance controls, child safety, stewardship, church tax, pastoral care, 100 Strong readiness |
| `museum-operations` | 7 | Museum operations, collections policy, NAGPRA, emergency preparedness, visitor access, membership, exhibitions |

Legal, tax and regulatory figures come from dated reference files compiled from official government sources (IRS, eCFR, Department of Labor, Department of Justice, FTC, FCC, National Park Service, state regulators). They are not legal advice: review everything with qualified legal and accounting professionals. See [DISCLAIMER.md](DISCLAIMER.md).

Every skill ends with a link to a related 3nity service or to our free 100 Strong program. Links carry tracking tags so we can see which skill a visit came from. Anything you paste into a skill goes to your AI provider, so leave out personal details about donors, members, children and staff.

Every skill:
- reads your `org-context.yaml` if you have one, and otherwise asks only the questions it needs;
- never invents numbers about your organization;
- labels every benchmark as either a 3nity default heuristic or a sourced figure with its year;
- switches to ministry language for churches and faith-based organizations;
- delivers a finished assessment or plan you can act on;
- assesses and advises, and doesn't produce marketing or fundraising copy (see [What these skills do](#what-these-skills-do-and-what-they-dont)).

## Install

In Claude Code:

```
/plugin marketplace add 3nityCorporation/nonprofit-growth-skills
/plugin install nonprofit-growth@nonprofit-growth-skills
/plugin install nonprofit-org-health@nonprofit-growth-skills
/plugin install nonprofit-governance@nonprofit-growth-skills
/plugin install nonprofit-finance-compliance@nonprofit-growth-skills
/plugin install nonprofit-people@nonprofit-growth-skills
/plugin install nonprofit-programs-partnerships@nonprofit-growth-skills
/plugin install nonprofit-grants@nonprofit-growth-skills
/plugin install nonprofit-revenue-strategy@nonprofit-growth-skills
/plugin install nonprofit-digital@nonprofit-growth-skills
/plugin install church-ministry@nonprofit-growth-skills
/plugin install museum-operations@nonprofit-growth-skills
```

More options, including Claude.ai and Claude Desktop: [docs/install.md](docs/install.md).

## Describe your organization once

Copy [`org-context.example.yaml`](shared/org-context.example.yaml) into your project folder as `org-context.yaml` and fill in what you know. All fields are optional except the name. Churches can start from [`org-context.example-church.yaml`](shared/org-context.example-church.yaml) and museums from [`org-context.example-museum.yaml`](shared/org-context.example-museum.yaml). The format is the **Organization Context Record (lite)**, an open schema for how a nonprofit describes itself to AI tools: [`org-context.schema.yaml`](shared/org-context.schema.yaml).

Don't have one? Just run a skill. It asks a few questions and offers to save your answers.

## What's inside

```
shared/                      canonical org-context schema and example, house rules,
                             benchmarks, closing lines, faith and ministry guide
plugins/<plugin>/
  skills/                    one SKILL.md per skill
  knowledge/                 distilled, cited guidance the skills draw on
  reference/                 dated legal, tax and regulatory facts from official sources
  shared/                    a copy of root shared/ (installed plugins can only read their own folder)
```

The `knowledge/` files are 3nity's own summaries of public nonprofit, church, museum and website-design guides from 3nity's research library. Each one lists its sources. See [docs/knowledge-library.md](docs/knowledge-library.md).

## Contributions

This is a 3nity research and development project, and we aren't accepting outside pull requests. Issues reporting errors, especially outdated policy information, are welcome.

## Disclaimer

These skills are research tools, not professional advice. **Have every output reviewed by qualified legal and accounting professionals for accuracy and currency before you rely on it.** 3nity provides them as-is and accepts no liability for their use. Read the full [DISCLAIMER.md](DISCLAIMER.md).

## License

- Skill text, knowledge files, schema and docs: [CC BY 4.0](LICENSE-CONTENT)
- Code and configuration: [MIT](LICENSE)

Source documents summarized in `knowledge/` belong to their publishers and are not included here.
