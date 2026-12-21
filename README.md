# Nonprofit Growth Skills for Claude

Free, experimental Claude skills that help nonprofits, ministries and churches see where they stand and what to do next: check your funding mix, review your case for support, keep Google Ad Grants compliant, audit your website for search and AI answer engines, and get ready for year-end giving.

Built by [3nity](https://www.3nity.com). **This is an ongoing research and development project.** Skills, file layout and the org-context schema may change between 0.x releases. See [CHANGELOG.md](CHANGELOG.md).

## About 3nity

3nity Corporation builds digital infrastructure for the organizations that serve their communities. We're an owner-operated technology and services company in Tampa Bay, Florida. We started in 2001 as ChurchForce, became NetMinistry, and took the name 3nity in 2025.

Our brands include [NetMinistry](https://www.netministry.com) for churches and ministries, [Nonprofit Websites](https://nonprofitwebsites.com), [Nonprofit Marketing Center](https://nonprofitmarketingcenter.com) for digital marketing, [NonprofitBOD](https://nonprofitbod.com) for boards, and [NonprofitAdGrant](https://nonprofitadgrant.com) for Google Ad Grants. Across them, we've served more than 60,000 organizations.

We also [research](https://www.3nity.com/research) how artificial intelligence is changing the way people find, choose and run the organizations they care about. That work includes scoring more than 200,000 U.S. nonprofits from public IRS data.

## Why we're doing this

AI assistants are becoming part of how nonprofits and churches work. Most AI tools weren't built with these organizations in mind. They don't know how a board works, what a funder expects, how a congregation gives, or what Google Ad Grants requires.

This library is our research lab for changing that. It's a growing, experimental set of tools that nonprofit and church leaders can use inside the AI services they already rely on. The skills draw on a curated library of more than 1,400 public guides from nonprofit associations, foundations, government agencies and church-leadership publishers, distilled into cited, plain-language guidance.

Everything here is free. The methods are open, and we're improving them as we learn.

## What these skills do, and what they don't

These skills **assess, diagnose and help you run your organization**. They give you scorecards, readiness checks, compliance reviews, operational checklists and plans you can act on.

They **don't do production work**: designing websites, writing campaigns, creating content or running ads. That work needs people who know your organization and do it every day. When a skill finds something worth building, it tells you what's needed and where to get help, including from our teams at Nonprofit Marketing Center, Nonprofit Websites and NetMinistry.

## Skills

| Skill | What you get | Try saying |
|---|---|---|
| `funding-mix-check` | One-page funding mix diagnostic: concentration risk, donor health, the next two funding streams with 90-day first steps | "Are we too dependent on grants?" |
| `case-for-support-review` | A scored review of your case for support (or a readiness check if you don't have one yet), with gaps, the questions to answer and a fact-check list | "Is our case for support strong enough?" |
| `ad-grants-compliance` | Pass/fail Google Ad Grants report, top 5 fixes, 30-day recovery plan, campaign themes | "Our Google grant was suspended — what do we fix?" |
| `nonprofit-seo-aeo-audit` | Website score out of 100 across five areas, prioritized fixes, and the questions your site should answer but doesn't | "Why can't people find us on ChatGPT or Google?" |
| `year-end-readiness-check` | Year-end readiness scorecard, segment plan, dated planning calendar with Giving Tuesday, top fixes, and a list of what you'll need produced | "Are we ready for year-end giving?" |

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
```

More options, including Claude.ai and Claude Desktop: [docs/install.md](docs/install.md).

## Describe your organization once

Copy [`org-context.example.yaml`](plugins/nonprofit-growth/shared/org-context.example.yaml) into your project folder as `org-context.yaml` and fill in what you know. All fields are optional except the name. The format is the **Organization Context Record (lite)**, an open schema for how a nonprofit describes itself to AI tools: [`org-context.schema.yaml`](plugins/nonprofit-growth/shared/org-context.schema.yaml).

Don't have one? Just run a skill. It asks a few questions and offers to save your answers.

## What's inside

```
plugins/nonprofit-growth/
  skills/        the five skills (one SKILL.md each)
  knowledge/     distilled, cited guidance the skills draw on
  shared/        org-context schema and example, house rules, benchmarks, closing lines
```

The `knowledge/` files are 3nity's own summaries of public nonprofit, church and website-design guides from 3nity's research library. Each one lists its sources. See [docs/knowledge-library.md](docs/knowledge-library.md).

## Contributions

This is a 3nity research and development project, and we aren't accepting outside pull requests. Issues reporting errors, especially outdated policy information, are welcome.

## Disclaimer

These skills are research tools, not professional advice. **Have every output reviewed by qualified legal and accounting professionals for accuracy and currency before you rely on it.** 3nity provides them as-is and accepts no liability for their use. Read the full [DISCLAIMER.md](DISCLAIMER.md).

## License

- Skill text, knowledge files, schema and docs: [CC BY 4.0](LICENSE-CONTENT)
- Code and configuration: [MIT](LICENSE)

Source documents summarized in `knowledge/` belong to their publishers and are not included here.
