# Install

## Claude Code

```
/plugin marketplace add 3nityCorporation/nonprofit-growth-skills
/plugin install nonprofit-growth@nonprofit-growth-skills
```

To update later:

```
/plugin marketplace update nonprofit-growth-skills
```

## Claude.ai and Claude Desktop

Skills can be uploaded one at a time: zip a skill's folder (for example `plugins/nonprofit-growth/skills/funding-mix-check/`) and upload it under **Settings → Capabilities → Skills**. Skills that use the shared files (`shared/` and `knowledge/`) work best through Claude Code, because a single uploaded skill doesn't include them. *(Research note: we're testing a self-contained build for upload.)*

## Your organization's context

Put `org-context.yaml` in the folder you open Claude Code in. Start from `plugins/nonprofit-growth/shared/org-context.example.yaml`. Keep it out of public repositories if it contains anything you don't want published.

## Check it works

Ask Claude: "Run a funding mix check for us." It should read your `org-context.yaml` (or ask five short questions) and return a one-page diagnostic.
