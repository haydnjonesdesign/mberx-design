# Tipping — Design Review

> File: https://www.figma.com/design/6QIQq5aKopko0N8xl9DO2i/Tipping?node-id=2-4
> Reviewed: 30 Nov 2026
> Scope: page `03 Mobile` (30 screen frames + 2 share images) against `docs/briefs/tipping.md`
> Screens: 30 · Reviewed: 25 · Flows: 1 core loop, 7 states · Stage: near-final / pre-build (assumed — the brief is a pre-build brief)
> Goals: stated (taken from the brief, not inferred)
> Evidence: [O] observed · [I] inferred · [?] unknown
> Not assessed: behaviour over a network, real data volume, screen-reader semantics, contrast ratios

## 1. Verdict

The weekly loop is recognisable and the fixture card is genuinely good: one card carries kickoff,
venue, both teams, ladder position and match state, and Game Center opens over the picks without
blocking them. It does not yet pass the brief. The margin mechanic is built for the wrong rounds —
it appears on a mid-season round's first and last match, pre-filled with `0`, and is absent from the
grand final where it is required. The screens are also wrapped in betting-market framing
("Favourite", "Fav", "Odds against", pre-lockout percentage splits) that the brief and `AGENTS.md`
forbid. Named states are missing (void, postponed, locked-without-tip, submit failure, Game Center
partial/error) and there is no web design at all.

**Scorecard**

| Dimension | Rating | Met / Partial / Not met | Note |
|---|---|---|---|
| Goal fit | At risk | 0 / 2 / 2 | Margin rule wrong where it matters most; the "one card, every comp" promise is never stated |
| Flow completeness | At risk | 0 / 1 / 0 (+1 not testable) | No prototype wiring; the leave guard discards picks instead of submitting them |
| State coverage | At risk | 0 / 2 / 2 | No void/postponed/locked-unpicked/submit-error/GC-partial states |
| Comprehension and hierarchy | Adequate | 0 / 2 / 1 | Card hierarchy works; progress counters contradict each other and the picks |
| Consistency and system health | At risk | 0 / 2 / 1 | Strong library use (0 detached, 82% fills bound) undermined by duplicate screens and off-spec content |
| Content and messaging | At risk | 1 / 1 / 1 | Market language, wrong rules in explainer copy, irreconcilable score data |
| Accessibility (approximate) | At risk | 0 / 1 / 2 | 9–10px supporting text; selection conveyed by colour only; 12px tap text |
| Build-readiness | At risk | 0 / 1 / 2 | No web page, no wiring, no failure states, two competing versions of the main screens |

## 2. Goals

**Product goals** — all `[stated]` in `docs/briefs/tipping.md`

- **P1** — Make the weekly tipping task quick and clear, because weekly tipping is the core MberX loop (§1, §3).
- **P2** — One master tipping card per code serves every comp the player is in (§1, §4).
- **P3** — Make the weekly rhythm legible: open → locked → live → results, with comp sentiment only after lockout (§1, §6).
- **P4** — Keep MberX non-betting: no odds, market language or favouritism framing (§8, §10; `AGENTS.md` §5–6).
- **P5** — Game Center gives pre-tip context without slowing tipping down (§1, §3, §6).

**User goals** — all `[stated]` in §2–§4

- **U1** — Tip an open round fast, one-handed, ideally under 60 seconds.
- **U2** — Know which fixtures are open, locked, selected, live or resulted, and what I can do next.
- **U3** — Know whether I have fully or partly tipped before I submit.
- **U4** — In first and last rounds, give a winner and a margin without being handed a guessed number.
- **U5** — Understand that one set of tips covers all my comps.
- **U6** — Read results and points, including voids, byes and draws.
- **U7** — Get context on a match from Game Center and return to the same round with picks intact.
- **U8** — Switch code or leave without losing picks.

**Where product and user goals conflict:** P4 (non-betting positioning) and the engagement instinct
behind "Favourite" / "Odds against" / pre-lockout percentages are in direct conflict. The design has
resolved that conflict in favour of engagement, against the stated product constraint. That is the
single most consequential judgement in this review.

## 3. Evaluation plan

| ID | Goal | Criterion (falsifiable) | Evidence | Verdict | Confidence |
|---|---|---|---|---|---|
| C1 | U1 / P1 | Submit is reachable without scrolling past the fixture list, and the action states what it submits | `336:30828` submit at y=2125 of 2293; label "Submit" | Partial | high |
| C2 | U2 / P3 | Every fixture state (open, selected, locked, live, resulted) is distinguishable and labelled | `336:30828`, `107:50128`, `428:46233`, `107:50130` | Partial | high |
| C3 | U3 | A single, consistent count shows picked vs remaining, and matches the visible picks | `336:30828` (1/8, 4/8, 3/9); `107:50128` shows 3 picked vs "1/8" | Not met | high |
| C4 | U4 / P2 | Margin appears only in first/last rounds, for every selected fixture, empty by default | `336:30828`, `107:50128` (Round 13, fixtures 1 & 8, "0"); `447:19681` (GF, none) | Not met | high |
| C5 | U5 / P2 | Copy states that one set of tips covers every comp, at or before submission | no such copy on `77:27526` or anywhere in the page text | Not met | high |
| C6 | P1 / U1 | Desktop designs exist and carry the same fixture and status information | page `04 Webapp` (`2:3`) has zero nodes | Not met | high |
| C7 | U7 / P5 | Game Center is reachable per fixture and shows both teams' win/loss, injuries and ladder position | `336:63070` shows position + record + "Changes"; no injury status | Partial | high |
| C8 | P5 | Game Center opens over the picks and returns to the same round | `336:63070` bottom sheet over `Enter Tip Screen` | Not testable | medium |
| C9 | U8 | Switching codes or leaving with unsaved picks blocks, offers submit, and preserves the other code's round | `76:22468`; `286:15060` | Partial | high |
| C10 | P4 | No odds, wager, favouritism or market framing anywhere in the flow | "Favourite", "Fav", "Odds against", `42%/54%` in `336:63070`, `502:25185`, `391:23894` | Not met | high |
| C11 | U1 / P3 | Submitting shows progress, blocks duplicate submission, and offers a retry on failure | `107:50129` identical to `107:50128`; only "Tips saved" on `428:46233` | Partial | high |
| C12 | U6 | A bye names the team and is visually distinct from a missing fixture | `336:30828` "Byes" + two unnamed crests; `530:25959` one-team row under "Favourite" | Partial | high |
| C13 | U6 | Void, postponed and abandoned fixtures state the reason and that nobody scores | no such copy in the page text | Not met | high |
| C14 | P1 | Fixture labels use the brief's short codes (ADEL, BL, CARL…) | `336:30828` uses "Adelaide / Crows", "Brisbane / Lions" | Not met | high |
| C15 | P1 | Dark theme, Sydney time, `14 Nov 2026` date format | dark throughout; "Thursday 14th Nov", "Thu 7:30 pm", no AEST/AEDT | Partial | high |
| C16 | P1 | Library instances, semantic tokens, Auto Layout, one H1 per screen | 148 instances / 0 detached; 244/297 fill nodes bound; 215/287 frames auto-layout; 87/117 text nodes styled | Partial | high |

## 4. Scope and inventory

The link resolves to the page `03 Mobile` (`2:4`), not to a single frame. The page was inventoried in
full; the numbered `Tip / 01 … 10` row is treated as the canonical flow, and the later `11` / `12`
frames as a competing revision (see F28).

| # | Name | nodeId | Size | Role | Reviewed |
|---:|---|---|---|---|---|
| 1 | Tip / 01 Index / AFL | `502:25185` | 375×1976 | Tipping home: code, round, progress, two featured fixtures, comps | Full |
| 2 | Tip / 02 tipping open | `336:30828` | 375×2293 | Open round, full-page comp | Full |
| 3 | Tip / 02 tipping open | `495:24829` | 375×812 | Same screen with "How to tip" modal | Full |
| 4 | Tip / 03 Auto tip | `391:23894` | 375×812 | Auto Tip bottom sheet | Full |
| 5 | Tip / 04 standings | `336:50505` | 375×812 | "Ladder" sheet (league ladder) | Full |
| 6 | Tip / 04 game center | `336:63070` | 375×812 | Game Center bottom sheet | Full |
| 7 | Tip / 05 partial tips | `107:50128` | 375×2293 | Partly tipped, 3 selected | Full |
| 8 | Tip / 06 exit | `76:22468` | 375×812 | Unsubmitted exit modal | Full |
| 9 | Tip / 07 submit | `107:50129` | 375×2293 | "Submit" state (visually identical to #7) | Full |
| 10 | Tip / 08 submitted | `77:27526` | 375×963 | Submission confirmation | Full |
| 11 | Tip / 09 live match | `428:46233` | 375×2409 | Live round with scores and "Tips saved" | Full |
| 12 | Tip / 10 results | `107:50130` | 375×2387 | Results, correct/incorrect, draw, no margin | Full |
| 13 | 11. Tipping Home Screen (Round 13) | `530:22322` | 375×900 | Alternate home with Score/Tip columns | Full |
| 14 | 12. Viewing Round 14 | `530:25959` | 375×812 | Alternate future round with a bye | Full |
| 15 | 1. Team picked, no margin | `252:8221` | 375×812 | Margin state — mid-season | Text |
| 16 | 2. Typing margin | `252:8861` | 375×812 | Margin state | Not reviewed |
| 17 | 3. Margin saved | `252:9386` | 375×812 | Margin state | Not reviewed |
| 18 | 4. Missing margin on submit | `252:9935` | 375×812 | Validation error | Text |
| 19 | 5. Leaving with margin missing | `255:10314` | 375×812 | Leave guard | Text |
| 20 | 6. Game locked, margin entered | `255:11564` | 375×812 | Locked state | Not reviewed |
| 21 | 7. Game locked, no margin | `255:12394` | 375×812 | Locked, margin missing | Text |
| 22 | 1. Before the season starts | `512:45647` | 375×1592 | Pre-season | Text |
| 23 | 2. Round 1 | `512:51490` | 375×1976 | Round 1 home | Text |
| 24 | 3. Round 1 standings | `336:55425`, `593:28034` | 375×812 | Duplicate pair | Not reviewed |
| 25 | 1. Round 28 home | `512:35729` | 375×1786 | Grand-final week home | Text |
| 26 | 3. Round 28 grand final | `447:19681` | 375×791 | Last-round tipping list | Text |
| 27 | 4. After the grand final | `512:40274` | 375×1480 | Season summary | Text |
| 28 | 1. Loading NRL | `286:15060` | 375×1172 | Code-switch loading | Text |
| 29 | 2. NRL before the season starts | `512:55415` | 375×1488 | NRL pre-season | Text |
| — | Social media share / tips, results | `107:49802`, `122:15570` | 1080×1350 | Share artefacts | Not reviewed |

**Excluded and why**

- `04 Webapp` (`2:3`) is empty — not excluded, absent (F08).
- `01 Research` and `10 Scrap` are research and scratch, not shipping intent.
- `02 Components` was used only to confirm instance/main-component names; not reviewed as a library.
- Share artwork is out of the tipping brief's scope and was not reviewed.

## 5. Flow review

**Prototype wiring: none.** The page has 0 flow starting points and 0 reactions whose destination is
another screen (257 reactions, 9 destinations, all inside components). Every sequence below is
inferred from layout position and frame numbering, tagged `[I]`.

### Open round → tipped → submitted

```
Home (01) ─▶ Round open (02) ─▶ partial (05) ─▶ submit (07) ─▶ submitted (08)
                    │                                  ⤷ no saving, no error, no retry
                    ├─▶ Game Center (04) [I] ─▶ return to picks [not designable]
                    ├─▶ "How to tip" (03 modal)
                    ├─▶ Auto tip sheet (03)
                    └─▶ leave guard (06) ─▶ "Leave without saving" ⤷ picks lost
```

- Entry points: app tab bar (`Home, Games, Tipping, The Hub, Rewards`); the round screen is also the
  landing tab. Deep link / notification landing is not designed `[?]`.
- Steps: 1 choose round (pre-filled) → 2 pick team per fixture → 3 pick margin where shown →
  4 scroll ≈1,300px → 5 Submit → 6 confirmation.
- Decisions: which team; whether to view Game Center; whether to finish a partial round.
- Success signal: "TIPS SUBMITTED! You're all set for the next bounce." plus round identity (good);
  a second, different signal exists on live ("✓ Tips saved", `428:46233`).
- Failure paths: none designed. No "submitting", no network failure, no retry, no duplicate guard.
- Exit: "Back to tipping" from confirmation; "Leave without saving" from the guard.

**Verdict:** the happy path is one screen and one action, which is right. It leaks at the three
places users actually get stuck — scroll distance (F11), leaving with unsaved picks (F05), and a
submit that can fail (F12).

### Code switch

```
AFL round ─▶ [NRL tapped] ─▶ "1. Loading NRL" (blank) ─▶ NRL pre-season ─▶ NRL round
```

`286:15060` is labelled as loading but contains no skeleton, spinner, retained picks or code context
(F24). No frame shows the unsubmitted-picks guard being applied to a *switch* rather than an exit,
although the brief requires both (F05). Round 1 home (`512:51490`) suggests each code lands on its
own current round, which matches the brief, but nothing on-canvas proves pick preservation.

### Live → results

```
Round lock ─▶ live (09) ─▶ results (10) ─▶ next round (12)
```

States are designed in place on the fixture list, as the brief asks. Two gaps: a fixture that locked
without a tip looks identical to a fixture the player never saw (F14), and the drawn fixture asserts a
scoring rule that is still open (F07).

## 6. Screen review

### Tip / 01 Index / AFL — tipping home (`502:25185`)

**Job:** choose a code and round, see where the round stands, and get into tipping.
**Serves:** U1, U2, P1.

What works: the two "this round" fixture cards act as a trailer for the round; "Enter tips" is a full
width primary; the code toggle and round strip are in the top third where a thumb reaches.

Findings: F01, F02 (percentages and "Fav"), F09 (3/9, 4/8, 1/8), F19 (all caps), F29 (comps list
inside Tipping), F27 (round dots). States present: pre-round, mid-round. Absent: no round, season over.

### Tip / 02 tipping open (`336:30828`, plus `495:24829` with the explainer)

**Job:** pick a winner for each open fixture and submit.
**Serves:** U1–U4, P1–P3.

What works: this is the strongest screen in the file. Each card reads
`ladder positions → fixture identity → kickoff · venue → teams/crests → Game Center`, which is the
right order for a decision. Kickoff, venue and ladder position are all present without competing with
the team choice. The "How to tip" explainer is dismissible and does not block the list.

Findings: F01/F02 (percentages pre-lockout), F03 (margin on a mid-season round, pre-filled 0),
F09 (counts), F10 (colour-only pick), F11 (submit at y=2125), F18 (full names), F20 (byes unnamed),
F31 (9–10px supporting text). See the screen at `screens/02-open.png`.

### Tip / 05 partial tips (`107:50128`)

**Job:** show what is picked so far and let the player finish or submit.

Findings: F09 is most visible here — three teams are visibly selected while the header says
"This round 1/8" and "Tips entered 4/8". F10: the green fill is the only selection cue, and because
it sits behind the same row as the `42%` bar it can read as a probability rather than a pick. The
margin field sits between the two teams with a generic label, so which team the margin belongs to is
inferred from the fill (F03).

### Tip / 06 exit (`76:22468`)

**Job:** stop an unsubmitted round from being lost.

The guard fires at the right moment and the copy is specific ("You've picked 4 out of 9 tips. If you
leave now, your picks won't be saved."). But the actions invert the brief: primary is "Keep tipping",
secondary is "Leave without saving", and there is no "Submit tips" action at all (F05). The X button
and the secondary action both discard.

### Tip / 07 submit (`107:50129`)

**Job:** show submission in progress and its result.

It is pixel-identical to `107:50128`. No loading, no disabled state, no error, no success — the
"submit" state exists as a filename only (F12).

### Tip / 08 submitted (`77:27526`)

**Job:** confirm the round is in and set up what happens next.

Good: warm, on-voice confirmation ("TIPS SUBMITTED! You're all set for the next bounce."), round
identity, the submitted fixtures retained, "Share", and a clear "Back to tipping" exit.

Missing: any statement that every comp now has these tips (F04/C5), the pick indication is a small
outline check that sits on the outside edge of the row and therefore reads ambiguously at rows where
the pick is the right-hand team, and margins are absent from the summary (correct for round 13, but
there is no first/last-round equivalent to check).

### Tip / 09 live match (`428:46233`)

**Job:** show picks and scores while games run.

Good: state is carried by text as well as colour — "Live · Q3 12:34", "Live – 3Q 13:44", "Game
starts in 25m", "Game delayed", "Tips saved". That is exactly the brief's "state at a glance".

Findings: F23 (Q3 vs 3Q vs "EXTRA TIME" for AFL/NRL), F09 (counts still 1/8), F14 (a locked fixture
with no tip is not labelled), F32 ("Tips saved" replaces Submit, leaving no re-save affordance).

### Tip / 10 results (`107:50130`)

**Job:** show what each pick was worth.

Good: final score, "won by X", "Your margin / Difference" on the margin fixture, and correct /
incorrect / draw / no-margin rows all in one card.

Findings: F07 (a drawn match is asserted as "Draw, no points this game"), F21 (score and margin copy
do not reconcile), F14 (no void or postponed row), F32. The result badge covers the club crest, so the
team is no longer identifiable at a glance on resulted rows.

### Tip / 04 game center (`336:63070`)

**Job:** let a player weigh up a fixture without leaving the round.

Good: presented as a bottom sheet over the unchanged picks, with drag handle, both teams, fixture
identity, venue and kickoff. Returning to the same round is structurally supported (C8), though
unprovable without wiring.

Findings: F01 ("Favourite" 42% / 54% — a market split, and it sums to 96), F15 (injuries appear only
as "Changes", with arrows and no status, team attribution or "none listed"), F13 (no loading,
partial-data, error or bye/void variant), F22 ("Position" without saying which ladder). The
`get_comments` thread on this area is already debating the draw state — reference it, don't restate it.

### Tip / 04 standings (`336:50505`)

**Job:** let a player see where clubs sit.

This is the AFL league ladder (`Pos, Club, Played, Pts, %`), not a comp ladder. In a tipping product
"Ladder" is the comp's word, so the label needs disambiguating (F22). It is also outside the brief's
screen inventory, which routes standings through the player's comps.

### 11 / 12 — alternate home and round (`530:22322`, `530:25959`)

These repeat `01` and `02` with a different data treatment (`Score` / `Tip` columns, `14.12 (96)`)
and one genuinely new state: a bye shown as a one-team row (`12`). They conflict with the numbered
flow and are clipped by the bottom nav (900 and 812 tall with content running under it). Treat as a
revision, not additional states (F28).

### Pre-season, finals, code switch (`512:45647`, `512:51490`, `512:35729`, `447:19681`, `512:40274`, `286:15060`, `512:55415`)

Good instinct throughout: a season opener card with "Remind me when tips open" (an allowed reminder
entry point), a season summary with "2026 premiers" and "Your season", and a distinct grand-final
week. Three failures matter: the pre-season matchup cards contain no team names at all (F16), the
grand final tipping list has no margin input (F04), and "1. Loading NRL" is an empty screen with no
loading structure (F24).

## 7. Findings

| ID | Sev | Type | Screen | Finding | Recommendation |
|---|---|---|---|---|---|
| F01 | Blocker | content | 01, 02, GC, Auto Tip | Betting-market language: "Favourite", "Fav", "Odds against", 42/54 split | Remove; see expanded entry |
| F02 | Blocker | content | 02, 05, 07, 01 | Comp tip percentages shown before lockout | Hide % until the round locks; relabel "Comp tips" |
| F03 | Blocker | inconsistency | 02, 05, margin set | Margin on Round 13, first and last match, pre-filled `0` | Margin only in first/last rounds, all fixtures, empty default |
| F04 | Blocker | missing_state | Grand final | Last round's tipping list has no margin input | Add margin to every selected GF fixture |
| F05 | Blocker | flow_break | Exit | "Leave without saving" is the only leave action; no submit | Actions: "Submit tips" / "Keep tipping" |
| F06 | Blocker | inconsistency | Auto Tip | Invents random/favourites/underdogs; player-level auto-tip | Reduce to the decided rule (no tip, or away team) at comp level |
| F07 | Blocker | unclear | Results | Drawn fixture asserts "Draw, no points" while the rule is open | Remove the assertion until product decides |
| F08 | Blocker | missing_screen | Webapp | Page `04 Webapp` is empty — no desktop design | Design web or restate scope |
| F09 | High | inconsistency | 01, 02, 05, 07, 09, 10 | 3/9, 4/8, 1/8 and 3 visible picks disagree; 9-fixture rounds | One count, 8 fixtures, driven by the same state |
| F10 | High | a11y | 05, 07 | Selection is a green fill only, competing with the % bar | Add check/selected label; separate from sentiment |
| F11 | High | clarity | 02, 05, 07 | Submit sits at y=2125 in a 2293px comp; label gives no count | Sticky action bar with "Submit 5 tips" |
| F12 | High | missing_state | Submit | No submitting, failure, retry or duplicate-tap state | Design saving, error+retry, single-record guard |
| F13 | High | missing_state | GC | No injuries list, no loading/partial/error/bye variant | Add the four states from brief §6 |
| F14 | High | missing_state | Live, results | No void/postponed/abandoned; locked-without-tip unlabelled | Add "Locked — no tip recorded" and void rows |
| F15 | High | flow_break | Page | 0 screen links; duplicate frames with identical names | Wire the flow; dedupe and name per brief §11 |
| F16 | High | missing_message | Pre-season | "Season opener" card shows `VS` and no teams | Populate both teams, or show the fixture identity |
| F17 | High | content | How to tip | Teaches margin for "first and last matches per round"; typo | Correct to first/last rounds; "Lock your tips in" |
| F18 | Medium | consistency | All lists | Full club names instead of ADEL/BL/CARL… | Use §8 short codes in fixture labels |
| F19 | Medium | consistency | All | "YOUR TIPS", "TIPPING", "TIPS SUBMITTED!" in caps | Sentence case per brand rules |
| F20 | Medium | content | 02, 12 | Byes shown as unnamed crests | Name the team on the bye row |
| F21 | Medium | content | Results | "14 10 96" ≠ 14.10 (94); "won by 32" ≠ 96−69 | Recompute sample scores and margins |
| F22 | Medium | clarity | Ladder, GC | "Ladder" is the league ladder; "Position" unspecified | Label the ladder in use |
| F23 | Medium | content | Live | "Q3", "3Q", "EXTRA TIME" mixed; extra time not a league concept | Use code-appropriate period labels |
| F24 | Medium | missing_state | Loading NRL | "Loading" frame has no skeleton or progress | Add the loading structure |
| F25 | Medium | content | All | "Thursday 14th Nov", "7:30 pm", no year, no AEST/AEDT | `14 Nov 2026`, Sydney time |
| F26 | Medium | inconsistency | Pre-season, finals, loading | Bottom nav loses the Tipping tab | Keep the tab set consistent |
| F27 | Medium | clarity | Round strip | Two dots, no label for current vs viewed | One marker plus a label |
| F28 | Medium | unclear | 01/11, 02/12 | Two competing versions of home and round | Nominate one canonical set |
| F29 | Medium | unclear | 01 | Comps list and invite banner inside Tipping | Confirm ownership vs My Comps |
| F30 | Medium | inconsistency | All | 30 raw fills, two type families, 72 non-auto-layout frames | Finish token/type migration |
| F31 | Medium | a11y | 02, 05, GC | 9–10px venue, kickoff, "GAME CENTER" | Raise to ≥12px |
| F32 | Medium | clarity | Live | "Tips saved" replaces the submit affordance | Keep a save/edit path |
| F33 | Polish | clarity | 02 | "GAME CENTER" caps plus an external-link icon | In-app chevron/info icon, sentence case |
| F34 | Polish | consistency | 01, 12 | `2,725` vs `57684` vs `247/865` | One number format |
| F35 | Polish | a11y | Margin | Required marker is a red asterisk only | Add "Required" text |
| F36 | Polish | content | GC | "Lachlie Neale" | Lachie Neale |

### F01 — Market and favouritism framing · Blocker · content

**Where:** `502:25185`, `336:30828`, `336:63070`, `391:23894`
([node 336:63070](https://www.figma.com/design/6QIQq5aKopko0N8xl9DO2i/Tipping?node-id=336-63070))
**Goal:** P4 · **Criterion:** C10
**Observed:** Game Center labels a 42% / 54% split "Favourite" and renders it as a slider bar; the home
screen labels its two featured fixtures "Favourite" and "Toughest pick" with a `Fav` column of
percentages; the Auto Tip sheet offers "Play it safe — Favourites" and "Underdogs — Odds against". The
Game Center split does not sum to 100. [O]
**Why it matters:** `AGENTS.md` §5 says MberX is not a betting product; §6 lists the forbidden framing;
the brief's §8 "words to avoid" names odds, price and market language, and §10 forbids market-style
presentation. A percentage split labelled "Favourite" is a price in everything but name, and it is the
first thing a regulator or an app reviewer would point at.
**Recommendation:** Delete "Favourite", "Fav" and "Odds against". If the player needs the comp's view,
say "Comp tips" and show it only after lockout (F02). Keep Game Center to record, position and
availability.
**Confidence:** high · **Owner:** product + content

### F02 — Comp percentages before lockout · Blocker · content

**Where:** `336:30828`, `107:50128`, `107:50129`, `502:25185`
([node 336:30828](https://www.figma.com/design/6QIQq5aKopko0N8xl9DO2i/Tipping?node-id=336-30828))
**Goal:** P3 · **Criterion:** C10
**Observed:** Every open fixture carries a two-sided percentage (`42%` / `58%`) with a coloured split
bar, before any selection and before kickoff. [O]
**Why it matters:** `AGENTS.md` §5 and brief §6/§10 both require comp tipping percentages to be shown
only after the round has locked. Showing them while tips are open also does the work of a tipster's
consensus, which is the engagement behaviour P4 exists to avoid.
**Recommendation:** Hide the split until the fixture (or round) locks; after lockout show it as
"Comp tips 42/58" without a favourite label.
**Confidence:** high · **Owner:** product + design

### F03 — Margin built for the wrong rounds, pre-filled with 0 · Blocker · inconsistency

**Where:** `336:30828`, `107:50128`, `252:8221`, `252:9935`
([node 336:30828](https://www.figma.com/design/6QIQq5aKopko0N8xl9DO2i/Tipping?node-id=336-30828))
**Goal:** P2 / U4 · **Criterion:** C4
**Observed:** On Round 13 — a mid-season round — the first and last fixture of the eight carry
"By what margin *" with a stepper showing `0` and a clear (`✕`) control. No other fixture does. The
explainer in the same file says "For first and last matches per round…", which explains the mistake.
[O]
**Why it matters:** The rule is first and last *round of the season*, not first and last match of every
round. Mid-season users would be asked for a tie-breaker every week; the tie-breaker total that ranks
the ladder would be wrong for everyone; and `0` is exactly the "guessed or hidden default margin" the
brief forbids. The "4. Missing margin on submit" frame shows the field still displaying `0` while the
error says "Enter a margin", which is self-contradictory.
**Recommendation:** Show the margin only in the season's first and last rounds, for every fixture the
player has picked; start empty with a visible unit ("points"); validate on submit with a per-fixture
error. Delete `0` and the `✕`-to-clear affordance.
**Confidence:** high · **Owner:** design + content

### F04 — Grand final has no margin input · Blocker · missing_state

**Where:** `447:19681` ([node](https://www.figma.com/design/6QIQq5aKopko0N8xl9DO2i/Tipping?node-id=447-19681))
**Goal:** U4 / P2 · **Criterion:** C4
**Observed:** The Round 28 grand-final list has one fixture, `Submit`, and no margin field. Round 1
(`512:51490`) is a home screen with no tipping list at all. [O]
**Why it matters:** The last round is one of the two rounds where the margin is mandatory. The
tie-breaker and the ladder ranking cannot be produced for the deciding round of the season.
**Recommendation:** Design the first-round and last-round tipping lists explicitly, with margin on
every picked fixture; do not derive them from the mid-season list.
**Confidence:** high · **Owner:** design

### F05 — Leave guard discards picks instead of submitting them · Blocker · flow_break

**Where:** `76:22468` ([node](https://www.figma.com/design/6QIQq5aKopko0N8xl9DO2i/Tipping?node-id=76-22468))
**Goal:** U8 · **Criterion:** C9
**Observed:** Sheet title "You have unsubmitted tips"; body "You've picked 4 out of 9 tips. If you
leave now, your picks won't be saved."; actions "Keep tipping" (primary) and "Leave without saving"
(danger). No submit action in the sheet. [O]
**Why it matters:** Brief §4 and §6 require submission before leaving or switching, and the state
table is explicit: "Block the transition; offer 'Submit tips' or 'Keep tipping'. Do not discard picks."
A player who is 4 tips in and taps the wrong tab is asked to throw the work away and start again, and
must re-find the screen to do it.
**Recommendation:** Make the primary "Submit 4 tips" (submitting the partial round exactly as the
flow allows), keep "Keep tipping" secondary, and use the same sheet for an AFL↔NRL switch with the
destination code named.
**Confidence:** high · **Owner:** design

### F06 — Auto Tip invents mechanics that contradict the decided rule · Blocker · inconsistency

**Where:** `391:23894` ([node](https://www.figma.com/design/6QIQq5aKopko0N8xl9DO2i/Tipping?node-id=391-23894))
**Goal:** P2 · **Criterion:** C10
**Observed:** A bottom sheet titled "Auto Tip" — "Auto Tip makes your team picks for each round" — with
five options: Disable, "Visitors rule — Away teams", "Roll the dice — Random", "Play it safe —
Favourites", "Underdogs — Odds against". It is presented as a player-level switch on the tipping
screen ("Auto tip" toggle, on in every open/partial/submit frame). [O]
**Why it matters:** The decided rule (`AGENTS.md` §5) is per-comp and binary: zero points or the away
team's result, set by the captain, applied when a match starts. Random, favourites and underdogs are
new product surface with no source, and "Odds against" is forbidden language. A player-level control
also breaks the one-master-card model: a player in six comps cannot have six different auto-tip rules
from one switch.
**Recommendation:** Remove the sheet from tipping. If auto-tip needs surfacing here, show the comp's
rule as read-only text ("No tip scores 0 — set by the captain") and link to comp settings.
**Confidence:** high · **Owner:** product

### F07 — Drawn match asserts a scoring rule that is still open · Blocker · unclear

**Where:** `107:50130`
([node](https://www.figma.com/design/6QIQq5aKopko0N8xl9DO2i/Tipping?node-id=107-50130))
**Goal:** U6 / P3 · **Criterion:** C2
**Observed:** Essendon 12.10 (82) v Fremantle 11.16 (82) renders "Draw, no points this game" with no
correct/incorrect badge on either side. [O] The unresolved comment thread on this frame (30 Nov 2026)
states the opposite: a player who tipped and got a draw "will get a point (and a green tick)", and an
untipped draw shows the red cross. [O]
**Why it matters:** The brief lists drawn-match scoring as an open question and asks the design not to
design around an assumed answer (§10, §11). Two different answers now exist in the same file, and the
one drawn into the UI is not the one the team is discussing.
**Recommendation:** Remove the scoring assertion until product decides; then show the decided outcome
with the same correct/incorrect vocabulary as every other fixture.
**Confidence:** high · **Owner:** product

### F08 — No desktop design · Blocker · missing_screen

**Where:** page `04 Webapp` (`2:3`) — zero nodes
**Goal:** P1 · **Criterion:** C6
**Observed:** The page exists and is empty. [O]
**Why it matters:** The brief's scope is "mobile app and web", success criterion 6 is desktop/mobile
equivalence, §11 requires a `03 Web` page, and the review checklist has a line for it. Everything
about the wider layout — fixture grid, sticky submit, Game Center on a wide viewport — is undecided.
**Recommendation:** Design the web set from the same fixture component, or explicitly descope web
from this milestone and update the brief.
**Confidence:** high · **Owner:** product + design

### F09 — Progress counters disagree with each other and with the picks · High · inconsistency

**Where:** `336:30828`, `107:50128`, `428:46233`, `107:50130`, `502:25185`
**Goal:** U3 · **Criterion:** C3
**Observed:** One row of three counters reads `Last week 3/9`, `Tips entered 4/8`, `This round 1/8`.
The partial frame shows three selected teams against "1/8". The results frame still reads "1/8" with
five correct tips visible. "3/9" and the season summary's "9/9 best round" both assume nine fixtures,
against the brief's eight. [O]
**Why it matters:** This row is the player's only answer to "am I done?" before submitting. If it is
wrong, the partial-submit warning is meaningless. Three numbers with no visible distinction between
them is also a comprehension problem independent of the data.
**Recommendation:** One count — "3 of 8 picked" — bound to the same state as the fixture rows, plus
"locked" and "remaining" only where they change the action. Remove the other two counters or label
what period they cover.
**Confidence:** high · **Owner:** design + engineering

### F10 — Selection is colour-only and collides with sentiment · High · a11y

**Where:** `107:50128`, `107:50129`
**Goal:** U2 · **Criterion:** C2
**Observed:** A picked team is shown by a green fill behind its name and percentage; no check, border,
label or other non-colour cue. The same row still shows `42%` and a coloured split bar. [O]
**Why it matters:** `DESIGN.md` says not to use colour alone to communicate state. More practically,
green behind "Adelaide Crows 42%" reads as a result or a probability, not "you picked this". The
results screen solves the same problem correctly with a check/x badge; the picking screen should reuse
that vocabulary.
**Recommendation:** Give the picked team a check or "Your tip" label, drop the percentage from the
pick row until lockout, and keep one colour meaning per screen.
**Confidence:** high · **Owner:** design

### F11 — Submit is below the fold and vague · High · clarity

**Where:** `336:30828`
**Goal:** U1 · **Criterion:** C1
**Observed:** The frame is 2,293px tall; `Submit` starts at y=2125, after eight fixture cards and a
byes block. The 375×812 variants are crops of the same component, so no pinned action bar is drawn.
The label is "Submit" with no count or round. [O]
**Why it matters:** The brief's first success criterion is a full round in under 60 seconds; on a
375×812 device the action is roughly three screens away, and the player cannot see their progress
while acting on it.
**Recommendation:** Pin a bottom action bar showing "Submit 5 of 8" (and, after saving, the save
state); keep it above the tab bar.
**Confidence:** high (position) / medium (implementation) · **Owner:** design

### F12 — No submitting, failure or duplicate-tap state · High · missing_state

**Where:** `107:50129` (identical to `107:50128`)
**Goal:** U1 · **Criterion:** C11
**Observed:** The "submit" frame shows no progress, no disabled state, no error and no retry; the only
save feedback in the file is a "✓ Tips saved" bar on the live frame (`428:46233`). [O]
**Why it matters:** Brief §6 requires saving progress, a preserved-picks retry on network failure, and
a single recorded submission. Mobile networks fail; a silent failure here means a round the player
believes is in.
**Recommendation:** Design three states — submitting (button busy, picks locked), failure (inline
alert near round context, "Try again", picks intact), success (count + round). Do not use a blocking
modal for success, per the brief.
**Confidence:** high · **Owner:** design

### F13 — Game Center has no injuries list and no data states · High · missing_state

**Where:** `336:63070`
**Goal:** P5 / U7 · **Criterion:** C7
**Observed:** Sections are Position, Win-loss-draw, Favourite, Last 5, Head to head and "Changes".
"Changes" lists six player names with in/out arrows, no status, no team column, no "as at" date and no
"None listed" state. There is no loading, partial-data, error or bye/void variant of the sheet. [O]
**Why it matters:** Brief §6 lists five Game Center states and §7 asks for name, team and status per
player, with "None listed" distinct from a loading failure. An unavailable data source must never
block the tip; that path does not exist.
**Recommendation:** Rename to "Injuries and changes", add status and team per player, add an "as at"
line, and design loading / no injuries / partial / unavailable as four variants of the same sheet.
**Confidence:** high · **Owner:** design + product (data fields)

### F14 — No void, postponed or locked-without-tip state · High · missing_state

**Where:** `428:46233`, `107:50130`
**Goal:** U6 · **Criterion:** C13
**Observed:** A page-wide text search finds no "void", "postponed" or "abandoned" copy; the only
exception state is "Game delayed". A fixture that locks with no tip shows nothing — `107:50130`'s
last row shows "No margin entered" for a tip that exists, but no row shows "no tip recorded". [O]
**Why it matters:** These are named states in brief §6, and `AGENTS.md` requires a defined rule for
each before shipping. A locked fixture with no tip currently looks the same as one the player chose
not to see.
**Recommendation:** Add "Locked — no tip recorded" to the fixture row, and a void/postponed row with
the reason and "scores nobody". Reuse the row-level status pattern already working on live.
**Confidence:** high · **Owner:** design + product

### F15 — No prototype wiring; duplicate screens · High · flow_break

**Where:** page `03 Mobile`
**Goal:** P1 · **Criterion:** C9
**Observed:** 0 flow starting points, 257 reactions across 9 destinations, none of which leaves its
own screen. Two frames are both named "Tip / 02 tipping open" (one 2,293px, one 812px). Two more
(`512:…`) are also named "3. Round 1 standings". [O]
**Why it matters:** None of the brief's transition rules — return from Game Center with picks intact,
blocked switch, confirmation — can be tested or demoed, and the duplicated names make the file
ambiguous to build from. The brief names frames `TIP / 01 Open / AFL`; that convention is not used.
**Recommendation:** Wire the five transitions (open→partial, partial→submit, submit→submitted,
fixture→GC→back, leave/switch guard), delete the duplicate names, and rename frames to the brief's
`[flow] / [order] [view] / [state]` convention.
**Confidence:** high · **Owner:** design

### F16 — Pre-season cards contain no teams · High · missing_message

**Where:** `512:45647`, `512:55415`
**Goal:** U1 · **Criterion:** C2
**Observed:** "Season opener" card with the date, venue and a `VS`, and no team names or crests on
either side of the VS. The NRL version is the same. [O]
**Why it matters:** The one piece of information a pre-season screen exists to carry is who is
playing. The reminder CTA is good; the fixture identity is missing.
**Recommendation:** Populate the opener fixture, or replace the card with a date-only "Season starts
14 Mar" if the fixture is not known yet.
**Confidence:** high · **Owner:** design

### F17 — Explainer teaches the wrong margin rule · High · content

**Where:** `495:24829` ("How to tip")
**Goal:** U4 · **Criterion:** C4
**Observed:** "For first and last matches per round, you'll also need to enter the winning margin
(how many points or goals your chosen team will win by). Lock you tips in by submitting them." [O]
**Why it matters:** It states the rule incorrectly (first and last *rounds*), introduces the missing
half of the unit (goals vs points — margin is in points), and contains a typo ("Lock you tips"). This
is the copy that created the F03 mistake and will keep re-creating it.
**Recommendation:** "In the first and last rounds, pick the winning margin in points too. It only
breaks ties — it doesn't add points." Fix the typo.
**Confidence:** high · **Owner:** content

## 8. Gap analysis

**Missing screens**

- Web tipping entirely (`04 Webapp` empty). Checked: the page, plus `02 Components` for a desktop
  fixture pattern — none.
- First-round and last-round *tipping lists*. Round 1 has only a home screen (`512:51490`); Round 28's
  list has no margin. Checked the `Pre-season and first round` and `Finals` sections.
- Game Center as a screen is only a sheet instance; no variant for a bye/void fixture, which §6
  requires.

**Missing states**

- Fixture: locked-without-tip, void, postponed, abandoned, abandoned-after-lock.
- Submit: submitting, failure, retry, duplicate-tap, server-rejected (e.g. lockout raced the submit).
- Game Center: loading, partial data, no injuries, unavailable, one team on bye.
- Code switch: blocked-with-unsubmitted-picks (the exit sheet is not reused), loading with retained
  content.
- Season: pre-season exists but with no fixture identity; season-finished exists (`512:40274`).
- Round: loading is a filename, not a state (`286:15060`).

**Missing components**

- An "auto tip rule" read-only pattern (comp-level), since F06 removes the invented picker.
- A locked/no-tip fixture row — the row pattern exists and only needs a state.
- A "comp tips" post-lockout block — no pattern exists, and it must not look like the current
  favourite split.
- Checked `search_design_system`/library list: HeroUI v3.0.5, XUI and Lucide are attached; `Button`,
  `Modal`, `Alert`-class primitives are available and reused. The gaps are product patterns, not
  library primitives.

**Missing messaging**

- "One set of tips. Every comp you're in gets them." — the brief's own example, absent from the
  confirmation and the tipping screen.
- Partial-submit consequence ("3 of 8 will be submitted; the rest stay open").
- Locked / no tip / void / postponed reasons.
- Submit failure and retry.
- "None listed" for injuries; "as at" date.
- Round identity on the live and results states ("Round 13 · Results").

**Unclear intent** (questions, not defects)

- Two competing home/round designs (`11`/`12` vs `01`/`02`) — which ships?
- Auto tip as player setting vs comp rule (F06) — the sheet's existence implies a product decision
  nobody has recorded.
- Comps inside Tipping (`01`) vs the separate My Comps screen.
- The `Ladder` button inside tipping — league ladder or comp ladder?

## 9. What works

- **The fixture card is the right unit.** Ladder positions, kickoff, venue, crests, two-way choice and
  a Game Center link in one card; the reading order matches the decision. It survives the emptiest
  dataset (eight identical cards) and the longest label ("North Melbourne / Kangaroos").
- **State is expressed with words, not just colour, on the live list.** "Live · Q3 12:34", "Game
  starts in 25m", "Game delayed", "won by 32 points" all read correctly at a glance.
- **Game Center as a bottom sheet over unchanged picks** is the right structural answer to "doesn't
  slow tipping down" — the picks stay on screen and dismissal returns to the same list.
- **The guards fire at the right moments.** The unsubmitted-tips sheet and the margin-missing sheet
  both interrupt at the moment of consequence, and the margin one explains *why* ("It's used to split
  ties on the ladder"). The intent is right; the actions and counts need fixing.
- **Submission confirmation is on-voice and specific** — "TIPS SUBMITTED! You're all set for the next
  bounce." with the round named and the tips retained. This is the brand working.
- **Two-way tips only, no draw pick**, throughout — a decided rule respected in every fixture row.
- **Design-system discipline is above average for a WIP file:** 0 detached instances, 82% of fill
  nodes bound to variables, one Heading 1 per screen, HeroUI v3.0.5 + XUI + Lucide attached, and a
  reminder entry point in pre-season that matches the brief's allowed scope.

## 10. Next actions

1. **Fix the margin mechanic end to end** — first/last rounds only, every picked fixture, empty
   default, GF list added, validation per fixture, explainer copy corrected. (F03, F04, F17) ·
   design + content · 1–2 days.
2. **Remove market framing and pre-lockout sentiment** — delete "Favourite"/"Fav"/"Odds against",
   move percentages after lockout as "Comp tips", relabel the split. (F01, F02) · product + design ·
   hours.
3. **Get a product ruling on draws, voids and postponements, then design those rows**, including
   locked-without-tip. Do not ship the current "Draw, no points" copy before the ruling. (F07, F14) ·
   product → design · 1 day after the decision.
4. **Rebuild the leave/switch guard around "Submit N tips"**, and add submit saving/failure/retry
   states. (F05, F12) · design · 1 day.
5. **Replace the progress row with one live count**, and kill the nine-fixture data. (F09) · design +
   engineering · hours.
6. **Add the missing Game Center variants and injuries fields**, then design the web set from the same
   fixture component. (F13, F08) · design + product (data) · 3–5 days.
7. **Clean the file for build:** wire the five transitions, delete duplicates, rename to brief §11
   convention, use short codes, sentence case, 12px minimum supporting text. (F15, F18, F19, F31) ·
   design · half a day.

## 11. Open questions

1. **Which home/round pair is canonical — `01`/`02` or `11`/`12`?** They differ in data treatment and
   `11`/`12` add the bye row. The answer changes F16, F28 and the inventory.
2. **Is drawn-match scoring decided?** The comment thread says one point for a tipped draw; the frame
   says no points. This changes the results screen and the ladder explanation.
3. **Is auto tip a player preference or the captain's per-comp rule?** If the captain owns it, the
   toggle and 03 sheet are out of scope; if the player owns it, `AGENTS.md` §5 needs amending.
4. **Which ladder do "Ladder" and Game Center "Position" mean — league or comp?** It changes two
   labels and one screen's purpose.
5. **Were pre-lockout percentages a deliberate product change?** If so, the brief and `AGENTS.md`
   need updating and the compliance position needs review; until then it is a blocker.
6. **Is web in this milestone?** If not, C6 and F08 come off the review and the brief should say so.
7. **Does the Tipping tab own the comps list?** If My Comps owns it, `01` is carrying duplicate
   product surface.

## 12. Evidence log

- **Date:** 30 Nov 2026. **File key:** `6QIQq5aKopko0N8xl9DO2i`. No branch — read from the main file.
- **Pages read:** `03 Mobile` (`2:4`) inventoried in full (20 top-level nodes: 14 main frames, 5
  sections holding 18 child frames, 1 stray `chart-bar` instance; 30 screen frames in total, plus 2
  share images); `04 Webapp` (`2:3`) confirmed empty; page list from `get_metadata` with no nodeId.
- **Tools used:** `create_session`, `get_metadata`, `get_screenshot` (13 frames), `use_figma`
  read-only (text extraction on 20 frames, prototype/reaction audit, token and text-style audit of
  `336:30828`, geometry checks on `336:63070` and submit position), `get_libraries`, `get_comments`
  (4 comments, all unresolved), `search` for the Figma tool surface.
- **Deep-dived (screenshot + text):** `502:25185`, `336:30828`, `495:24829`, `391:23894`, `336:50505`,
  `336:63070`, `107:50128`, `76:22468`, `107:50129`, `77:27526`, `428:46233`, `107:50130`, `530:22322`,
  `530:25959`.
- **Text-inspected only:** `252:8221`, `252:9935`, `255:10314`, `255:12394`, `512:45647`, `512:51490`,
  `512:35729`, `447:19681`, `512:40274`, `286:15060`, `512:55415`.
- **Not reviewed:** `252:8861`, `252:9386`, `255:11564`, `336:55425`, `593:28034`, share artwork
  `107:49802` / `122:15570`, and the `02 Components` page as a library.
- **Screenshots written:** `screens/01-index-afl.png` … `screens/12-viewing-r14.png` (13 files,
  `maxDimension` 2048; tall frames render at 335×2048, so fine type was read from extracted text, not
  the image).
- **Caveats:** no prototype wiring exists, so all sequence claims are `[I]`; static frames cannot show
  latency, network failure or screen-reader semantics; contrast was not computed and no WCAG level is
  claimed; font sizes are Figma values (9, 10, 12, 14, 16, 22px observed) not rendered measurements;
  sample data is placeholder and is inconsistent in places (F21), so data-derived counts may be
  fixture copy rather than design intent — the inconsistency is still a finding because it ships in
  the comp.
