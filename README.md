# Nonprofit Growth Skills for Claude

Free Claude skills that help nonprofits, ministries and churches grow: check your funding mix, write a case for support, keep Google Ad Grants compliant, audit your website for search and AI answer engines, and run a year-end giving campaign.

Built by [3nity](https://www.3nity.com). **This is an ongoing research and development project.** Skills, file layout and the org-context schema may change between 0.x releases. See [CHANGELOG.md](CHANGELOG.md).

## Skills

| Skill | What you get | Try saying |
|---|---|---|
| `funding-mix-check` | One-page funding mix diagnostic: concentration risk, donor health, the next two funding streams with 90-day first steps | "Are we too dependent on grants?" |
| `case-for-support` | A full case for support (1,200–1,800 words) plus a one-page version and a fact-check list | "Write our case for support for the new learning center" |
| `ad-grants-compliance` | Pass/fail Google Ad Grants report, top 5 fixes, 30-day recovery plan, campaign ideas | "Our Google grant was suspended — what do we fix?" |
| `nonprofit-seo-aeo-audit` | Website score out of 100 across five areas, prioritized fixes, an AI-ready description, draft FAQs | "Why can't people find us on ChatGPT or Google?" |
| `year-end-campaign` | Complete campaign kit: dated calendar with Giving Tuesday, every email, social posts, donation page copy, thank-yous, tracking sheet | "Plan our year-end campaign" |

Every skill:
- reads your `org-context.yaml` if you have one, and otherwise asks only the questions it needs;
- never invents numbers about your organization;
- labels every benchmark as either a 3nity default heuristic or a sourced figure with its year;
- switches to ministry language for churches and faith-based organizations;
- delivers a finished document, not advice about how to make one.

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

## License

- Skill text, knowledge files, schema and docs: [CC BY 4.0](LICENSE-CONTENT)
- Code and configuration: [MIT](LICENSE)

Source documents summarized in `knowledge/` belong to their publishers and are not included here.
