---
name: supporter-next-step-planner
description: Plan the next step for each rung move of a supporter segment a nonprofit, ministry or church names: step, trigger, channel, owner, timing and success metric, as a journey map table with no message copy. Use for "next steps for new donors", "volunteer to donor journey", "what do we ask event guests next", "supporter journey map".
---

# Supporter Next-Step Planner

Follow `../../shared/house-rules.md` throughout.

## What this produces
A journey map for one segment or audience the user names: for each move up the ladder, the next step, the trigger that starts it, the channel, the owner, the timing and the success metric, plus the data needed to run it and a list of the pieces that would need to be produced. It plans the journey; it doesn't write the emails, texts, scripts or pages (rule 10).

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, programs, audiences, fundraising.*, digital.donation_platform, digital.cms, team.fundraising_staff_fte, team.marketing_staff_fte, team.active_volunteers, voice.words_to_avoid.

Ask in one numbered message (skip anything already answered):
1. Which segment or audience is this for (for example: first-time online donors, event guests who didn't give, volunteers, lapsed donors, new members, partner churches)? About how many people?
2. Where are they now, and where would you like the next one or two steps to take them?
3. Which channels can you actually run: email, text, phone, mail, in person, events, social, website?
4. Who is available to own steps (staff roles, board, volunteers, pastor), and roughly how many hours a month?
5. What can your CRM or email tool trigger automatically (a gift, a sign-up, an attendance record), and what must be done by hand?
6. Do you know this segment's current rate of taking the next step? If not, we'll set up the count.

Reference: `../../knowledge/donor-development.md` Sections 1 (ladder rules and signals), 2 (lifecycle and welcome period), 4 (stewardship mix and owners), 5 (monthly giving invitations) and 9 (data fields). If the segment is donors, `../../knowledge/funding-streams.md` Sections 1–3. For faith-based orgs, `../../shared/faith-and-ministry.md` Sections 1, 2 and 5.

## Steps
1. **Place the segment** on the generic ladder (Aware, Connected, Participant, Committed, Leader/owner) and state the start and target rung. Plan no more than three moves; beyond that the plan stops being usable.
2. **Define each move.** For each: one next step (one invitation, one thing), described in a line. Draw from Section 1 "typical actions". Mix in non-ask touches: as a starting rule, at least two non-ask touches for every ask (3nity default heuristic, Section 4).
3. **Trigger.** What starts the step: an event (gift received, sign-up, second visit, attended an event, served a second shift, anniversary of first gift) or a date. Say whether the trigger is automatic or manual in their tools.
4. **Channel and owner.** Match the channel to what they can run (question 3). Name an owner role for every step; where a personal touch matters (first gift thank-you call, volunteer-to-donor invitation), use a person, not automation. Check total owner hours against question 4 and cut steps if it doesn't fit.
5. **Timing.** Days after the trigger, or a calendar window. New donors: plan the second-gift invitation inside the welcome period (Section 2). Thank-you within 48 hours is a common aim (Section 4, from the knowledge file's source).
6. **Success metric.** One per move, as a count or rate the org can actually pull, with the base it's measured against. Targets are the org's own baseline plus an improvement they choose; if you propose a number, label it "3nity default heuristic".
7. **Exit and suppression rules.** Who leaves the journey (gave, declined, opted out, do-not-solicit, deceased flag) and what happens to people who don't respond (pause, alternate step, or back to general communications). Respect communication preferences (Section 9).
8. **Data needed.** Fields and tags that must exist for the triggers and metrics to work.
9. **What you'd need produced.** List every piece the map requires, with purpose, audience and channel. Don't write them.

## Faith-based and church variant
Use the church's own words (guest, attender, member, ministry partner). Giving steps sit alongside serving and belonging steps, not ahead of them. Adapt to `church.tradition` and `church.polity` (ask if missing); for example, who follows up with a new member may be a pastor, elder, deacon or volunteer team, depending on the church.

## Output format

### Next-step plan — {segment} ({count})
One line: start rung → target rung, and why.

### Journey map
Table: # | Move (from → to) | Next step | Trigger (auto/manual) | Channel | Owner | Timing | Success metric (base)

### Exit and suppression rules
Bullets.

### Capacity check
Owner | Steps owned | Est. hours/month (labeled estimate) | Fits? (Y/N)

### Data needed
Bullets: field or tag, where it lives, who maintains it.

### What you'd need produced
Table: Piece | Purpose | Audience | Channel | Needed by

## Rules
- One segment per run. If the user names several, ask which comes first or run them one at a time.
- One next step per move; never stack two asks in one touch.
- No message copy, scripts, subject lines or post text. Describe the piece.
- Never invent the segment's size or response rates. Missing values go in [brackets].

## Close
End with the `supporter-next-step-planner` line from `../../shared/cta.md`.
