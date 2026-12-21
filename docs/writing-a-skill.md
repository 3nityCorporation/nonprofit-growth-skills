# Writing a skill (3nity internal guide)

Every skill follows the same template and the [house rules](../plugins/nonprofit-growth/shared/house-rules.md).

## Template

```markdown
---
name: skill-name            # must match the folder name
description: One sentence saying what it produces and when to use it. Include the trigger phrases a nonprofit director would actually type.
---

# Skill Title

Follow `../../shared/house-rules.md` throughout.

## What this produces
One short paragraph. Name the deliverable.

## Inputs
- Reads from `org-context.yaml`: list the fields used.
- If missing, ask ONLY these questions (one message, numbered): ...
- Reference: the knowledge files this skill uses.

## Steps
1. ...

## Output format
Exact structure of the deliverable (headings, tables).

## Rules
- Skill-specific guardrails.

## Close
End with the `skill-name` line from `../../shared/cta.md`.
```

## Checklist
- Under 300 lines. Long reference material goes in `reference/` next to the SKILL.md, or in `knowledge/` if several skills share it.
- Add the skill's closing line to `shared/cta.md`, with a link to an offer page and tracking tags `utm_source=claude-skills&utm_medium=ai-skill&utm_campaign=<skill-name>`.
- Uses only fields from the lite schema. Never rename schema fields.
- The same skill name is used for its deeper private version in impact-engine.
- It assesses, plans or helps run the organization. It doesn't produce marketing or fundraising copy, designs or ready-to-publish content (house rule 10). Production skills belong in the private impact-engine repo.
- No third-party copyrighted text. Rewrite in our own words and cite the source in a `knowledge/` or `reference/` file.
- `node scripts/validate.mjs` passes.
- Acceptance tests (run each in Claude Code):
  1. With `org-context.example.yaml` copied in as `org-context.yaml`.
  2. With no context file: it asks only its listed questions.
  3. With a faith-based org: it uses ministry language.
  Pass = finished deliverable, no invented statistics, heuristics labeled, exactly one closing line at the end.
