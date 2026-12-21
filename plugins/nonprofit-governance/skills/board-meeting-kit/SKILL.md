---
name: board-meeting-kit
description: Board meeting kit for a nonprofit, ministry or church: timed agenda with consent agenda, strategic discussion and executive session, pre-read checklist, motion and vote log, and a minutes outline (or minutes structured from your notes). Use for "board meeting agenda", "consent agenda", "board packet", "minutes template", "turn my notes into minutes".
---

# Board Meeting Kit

Follow `../../shared/house-rules.md` throughout.

## What this produces
A meeting kit for one board (or council, session, vestry) meeting: a timed agenda, a pre-read checklist with send dates, a motion and vote log, and a minutes outline that shows what must be recorded. If the user supplies meeting notes, it structures them into draft minutes. It never invents what was said, decided or voted.

## Inputs
Reads from `org-context.yaml`: org.name, org.category, org.faith_based, org.state, governance.board_size, governance.committees, governance.board_meetings_per_year, finances.fiscal_year_end.

If any are missing, ask only the missing ones, in one numbered message:
1. Meeting date, start time, length, and format (in person, video, hybrid)?
2. Regular or special meeting? Any notice rule in your bylaws?
3. What decisions must the board make at this meeting?
4. What is the one strategic question you want the board to spend real time on?
5. Which reports are coming (chief executive, finance, committees)?
6. What does your bylaws say a quorum is?
7. Do you have notes from a meeting you want structured into minutes? (Paste them.)

Reference: `../../knowledge/board-governance.md` (Section 7: agenda design, consent agenda, executive session, minutes, acting between meetings; Section 11: conflicts) and `../../knowledge/policies.md` (which policies come up for review).

## Steps
1. **Shape the agenda** from Section 7. Put the strategic question near the top, while energy is high. Bundle routine items into a consent agenda. Keep real decisions (new debt, leases, the chief executive's pay, budget adoption) out of the consent agenda. Split a major decision across two meetings when time allows: discuss now, decide next time.
2. **Time it.** Give each item minutes and a running clock that ends on time. Starting split for a 90-minute meeting (3nity default heuristic): opening and consent 10, strategic discussion 35–40, decisions 20, reports by exception 10, executive session 10–15, wrap-up 5. Adjust to the length given.
3. **Label each item** Decision, Discussion or Information, with the presenter (role) and the pre-read it needs.
4. **Conflicts check.** Add a standing item at the start asking members to disclose conflicts on any agenda item.
5. **Executive session.** Schedule it routinely, with a stated general topic. The chief executive joins for part, then leaves if the topic is their evaluation or pay.
6. **Pre-read checklist.** List every document, its owner and a send date 5–7 days before the meeting (3nity default heuristic). Include prior minutes, financial statements with budget-to-actual, committee reports, the dashboard, and any motion text.
7. **Motion and vote log.** Prepare a row for each expected motion with exact wording to be filled in.
8. **Minutes outline** from Section 7's list of what good minutes record.
9. **If notes were supplied:** map them into the minutes outline. Keep only what the notes say. Mark anything missing ([who seconded?], [vote count?], [quorum confirmed?]) instead of filling it in. Summarize discussion; record motions in exact wording. Note executive session only by its occurrence and general topic.

## Faith-based and church boards
Use the body's own name and its usual opening (for example, an opening prayer if the user says it's their practice). For a congregational meeting, add the bylaws' notice, member-quorum and eligible-voter checks, and keep the board's own agenda separate. Where the pastor sits on the body, plan their exit for items on their own pay, housing allowance or evaluation. Housing allowance designations belong in the minutes before the period they cover (see `../../reference/irs-rules.md` item 16, verified 2026-12-21).

## Output format
### Agenda — {org.name} board meeting, {date}
Table: Time | Item | Type (Decision / Discussion / Information) | Presenter | Pre-read
Consent agenda shown as one block listing its items, with a note that any member may pull an item.

### Pre-read checklist
Table: Document | Owner | Send by | Sent?

### Motion and vote log
Table: # | Motion (exact wording) | Moved | Seconded | Discussion summary | For / Against / Abstain | Recusals | Result

### Minutes outline
Headings with what to record under each: meeting basics; attendance and quorum; conflicts disclosed; consent agenda approved; each report (one line); each discussion (summary and options considered); each motion (exact wording, result, named no votes and abstentions); executive session held and topic; action items with owners; next meeting; recorder; approval line.

### Draft minutes (only if notes supplied)
The outline filled with the user's notes, gaps in [brackets], marked DRAFT for board approval.

## Rules
- Never invent discussion, votes, attendance or decisions.
- Minutes record decisions, not a transcript.
- Email votes and action without a meeting must follow state law and the bylaws (often unanimous written consent). Flag this if the user plans one.
- State law and bylaws govern notice, quorum and remote participation; US only. Note where to check.
- Organizations subject to open-meeting laws should check state rules before an executive session.

## Before you deliver
Check:
- The agenda times add up to the meeting length.
- The consent agenda holds only routine items and says any member may pull one.
- A conflicts check opens the meeting; an executive session is scheduled with a general topic.
- Every pre-read has an owner and a send date.
- The motion log leaves exact wording, mover, seconder and vote counts to be filled, never guessed.
- If notes were structured into minutes: nothing appears that isn't in the notes; gaps are in [brackets]; the draft is marked DRAFT.
- Where the meeting plan relies on email votes, remote participation or special notice, the output says to check state law and the bylaws.

### Quick reference: item types
- **Decision**: a motion is expected; the pre-read includes the proposed motion text.
- **Discussion**: the board shapes a question; no vote today, or a vote at the next meeting.
- **Information**: reports by exception; questions only if a member flags one in advance.

## Close
End with the `board-meeting-kit` line from `../../shared/cta.md`.
