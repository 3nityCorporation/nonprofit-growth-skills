# Install

## Claude Code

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

Install only the plugins you need. They share the same `org-context.yaml`.

To update later:

```
/plugin marketplace update nonprofit-growth-skills
```

## Claude.ai and Claude Desktop

Skills can be uploaded one at a time: zip a skill's folder (for example `plugins/nonprofit-growth/skills/funding-mix-check/`) and upload it under **Settings → Capabilities → Skills**. Skills that use the shared files (`shared/`, `knowledge/` and `reference/`) work best through Claude Code, because a single uploaded skill doesn't include them. *(Research note: we're testing a self-contained build for upload.)*

## Your organization's context

Put `org-context.yaml` in the folder you open Claude Code in. Start from `shared/org-context.example.yaml` (or `org-context.example-church.yaml` / `org-context.example-museum.yaml`). Keep it out of public repositories if it contains anything you don't want published.

## Check it works

Ask Claude: "Run a funding mix check for us." It should read your `org-context.yaml` (or ask five short questions) and return a one-page diagnostic.
