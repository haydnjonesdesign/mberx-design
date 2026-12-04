# Competitions — wireframes and build spec

**For:** developers building the comps flow
**Source:** `docs/briefs/competitions.md` · rules from `AGENTS.md` §5
**Prepared:** 27 Nov 2026 · **Status:** build reference, not signed off

Wireframes are low-fidelity: they fix **layout order, content and behaviour**, not
colour. Dark theme, HeroUI components, tokens from `DESIGN.md`. Mobile width is
390 px; web is the same content in a wider frame.

Anything marked **OPEN** is undecided in the brief. A proposed default is given so
you are not blocked — build behind it, keep it in one place, expect it to change.

---

## 0. Shared rules (apply to every screen)

1. **One master card.** Tips are per sports code, never per comp. No comp screen
   may show, create or store its own tip set. The comp's "Tip this round" button
   opens the shared tipping screen.
2. **The default comp always exists.** `MberX Competition` is auto-joined and
   cannot be created, deleted or left. It is labelled, not hidden.
3. **Two join paths, different friction.** Accept from My comps → joins
   immediately, no PIN. Following an invite URL → always asks for the six-character
   alphanumeric PIN, signed in or not.
4. **Invite statuses** are `sent`, `pending`, `joined`. The captain sees sent/joined;
   the invitee sees pending. Links never expire; there is no PIN attempt limit.
5. **Locking.** Sports code and auto-tip rule lock when the first match of the comp
   starts. Everything else stays editable. Freeze at the fixture's scheduled
   kickoff, computed server-side in UTC, rendered in Sydney time.
6. **Ladder order:** correct tips → lowest margin total → most recent tip
   submission. Tie-breaks are server-side; the client renders the order it is given.
7. **Leaving vs removal.** A tipper leaving: confirm first, then delete their tips,
   reset their ladder position, end reward eligibility. Captain removing a tipper:
   change nothing else.
8. **Scoring is not a client concern.** Void, postponed and abandoned fixtures score
   zero for everyone; a missing tip resolves to no-tip or the away team at match
   start per the comp rule. Show what the server returns.
9. **Feature toggles** (Chat, branding, rewards) are per comp, set at creation and in
   settings. A disabled feature is **absent** from the landing screen — no greyed
   placeholder, no "coming soon" row.
10. **Consequences are words, not vibes.** Any destructive or irreversible action
    gets a confirmation that names the effect.
11. Status is never colour-only: pair with a label or icon. Touch targets ≥ 44 px.
12. No odds, prices, wagering language, "cash out", "guaranteed" or win claims.

---

## 1. My comps

Entry point for the whole flow. Answers "which comps am I in, and did anyone invite
me?" — nothing else lives here.

```
┌────────────────────────────────────────────┐
│ My comps                              ＋   │
│ ┌────────────────────────────────────────┐ │
│ │ ⌕  Search comps                        │ │
│ └────────────────────────────────────────┘ │
│                                            │
│ INVITATIONS · 1                            │
│ ┌────────────────────────────────────────┐ │
│ │ The Thursday Crew          PRIVATE     │ │
│ │ From Davo · AFL · 8 tippers            │ │
│ │                  [ Accept ] [ Dismiss ]│ │
│ └────────────────────────────────────────┘ │
│                                            │
│ YOUR COMPS · 3                             │
│ ┌────────────────────────────────────────┐ │
│ │ MberX Competition          DEFAULT     │ │
│ │ AFL · 12,486 players          #2,114 ▲3│ │
│ └────────────────────────────────────────┘ │
│ ┌────────────────────────────────────────┐ │
│ │ The Thursday Crew          PRIVATE     │ │
│ │ AFL · 8 tippers                 #4 ▲1  │ │
│ └────────────────────────────────────────┘ │
│ ┌────────────────────────────────────────┐ │
│ │ Friday Night Faithful       PUBLIC     │ │
│ │ NRL · 214 tippers              #88 ▼2  │ │
│ └────────────────────────────────────────┘ │
└────────────────────────────────────────────┘
```

**Reads:** default comp, joined comps (name, privacy, code, member count, player's
standing, movement), pending invitations (comp name, inviter, code, member count).

**Does:** search (in place), Accept an invitation, Dismiss an invitation, open a comp,
create a comp (+).

**States:** loading skeleton that already shows a default-comp slot (never look like
the default is missing) · error with retry · default comp only · default + others ·
pending invitation present/absent · accepting · accept failed (invitation stays
pending, retry offered) · search: searching / results / no matches / failed.

**Rules**
1. Invitations sit in their own block above joined comps, never mixed in.
2. Accept needs no PIN and no captain approval. On success go straight to the comp
   landing screen with a one-line confirmation.
3. Movement comes from the server as a delta plus a period; render as arrow + number,
   plus the words for screen readers ("up 3"). Period **OPEN** — propose *since the
   last completed round*.
4. Standing is muted; do not render a rank for a comp with no results yet — show
   "No results yet".
5. Search matches comp name, inviter name and comp code; public comps are joinable
   from results, private ones are not. Search scope **OPEN** — propose name + code only.

### 1a. My comps — search

```
┌────────────────────────────────────────────┐
│ ⌕  thursday                          ✕     │
├────────────────────────────────────────────┤
│ PUBLIC COMPS                               │
│ ┌────────────────────────────────────────┐ │
│ │ Thursday Night Crew         PUBLIC     │ │
│ │ AFL · 46 tippers            [ Join ]   │ │
│ └────────────────────────────────────────┘ │
├────────────────────────────────────────────┤
│ No comps match "thursdayxxx"               │
│ Check the spelling, or ask your captain    │
│ for the invite link.                       │
└────────────────────────────────────────────┘
```

**Does:** join a public comp from results (confirm, then land in the comp) · clear
search back to the full list · enter a comp PIN if the player has one. Empty state
must offer the link route — that is the private-comp path.

---

## 2. Create a comp

One scrolling form. Everything is visible before submit — no wizard steps unless you
need them for web.

```
┌────────────────────────────────────────────┐
│ ← Create a comp                            │
│                                            │
│ Name                                       │
│ ┌────────────────────────────────────────┐ │
│ │ The Thursday Crew                      │ │
│ └────────────────────────────────────────┘ │
│                                            │
│ Sports code                                │
│ ┌──────────────┬──────────────┐            │
│ │ AFL  ✓       │ NRL          │            │
│ └──────────────┴──────────────┘            │
│ Locks when the first match starts.         │
│                                            │
│ Who can join                               │
│ ┌──────────────┬──────────────┐            │
│ │ Private ✓    │ Public       │            │
│ └──────────────┴──────────────┘            │
│ Private needs the invite link and PIN.     │
│ Public shows in search.                    │
│                                            │
│ If you don't tip                           │
│ ┌────────────────────────────────────────┐ │
│ │ ○ Zero points                          │ │
│ │ ● Away team                            │ │
│ └────────────────────────────────────────┘ │
│ Applies at kickoff. Locks with the code.   │
│                                            │
│ Extras                                     │
│  Branding                            [ ●]  │
│  Chat                                [ ●]  │
│  Rewards                             [ ○]  │
│                                            │
│ ── Branding ────────────────────────────── │
│ ┌────────┐  Upload a logo                  │
│ │ [img]  │  PNG or JPG · up to 2 MB        │
│ └────────┘  [ Choose file ]                │
│                                            │
│ ── Chat ────────────────────────────────── │
│ Text, image and emoji posts. Captains      │
│ can remove posts.                          │
│                                            │
├────────────────────────────────────────────┤
│ [        Create comp        ]              │
└────────────────────────────────────────────┘
```

**Reads:** defaults for code, privacy, auto-tip and the three toggles.

**Does:** validate, create, then route to the comp landing screen with the invite
sheet open (captain's next job is bringing people in). Generate the private PIN
server-side at creation.

**States:** pristine · validating · submitting (button busy, form disabled) ·
server error (values kept, error attached to the failing field where known) · success.

**Rules**
1. Required: name, code, privacy. Auto-tip defaults to a valid option so it is never
   empty.
2. Name: 3–60 characters, trimmed, case-insensitive uniqueness per captain. Duplicate
   names are allowed across captains — do not invent a global namespace.
3. Toggle **defaults are OPEN**. Propose: Chat on, branding off, rewards off. Create
   the comp immediately on submit; never block on logo upload — it can fail later
   without losing the comp.
4. Reward sections appear only when rewards is on. Each of 1st, 2nd, 3rd and wooden
   spoon takes free text and the round it is won in; 200 words per entry with a live
   counter that hard-stops at the limit.
5. Show the invite step, and the PIN, as soon as the comp exists — the captain's
   success state is "share this", not "saved".

---

## 3. Comp landing screen

The whole comp in one screen. Order: identity → ladder → context → Chat → rewards.
Ladder is the highest thing on the page, above Chat.

```
┌──────────────────────────────────────────────┐
│ ← The Thursday Crew                     ⚙    │
│ ┌──────┐ Private · AFL · 8 tippers           │
│ │ LOGO │ Round 14 · first tip locks Thu 7:40 │
│ └──────┘                                     │
│ [ Tip this round ]                    4 of 8 │
├──────────────────────────────────────────────┤
│ LADDER                          You: 4th ▲1  │
│  #   Tipper            Tips   Margin         │
│  1   Davo 👑            42     128           │
│  2   Kaz                40     156           │
│  3   Nu                 40     201           │
│  4   You                38     174  ▲1       │
│  5   Bails              36      99  ▼2       │
│  6   Smithy             36     140           │
│  7   Trent              31     212           │
│  8   Mo                 28       —           │
│  Show all 8                                  │
├──────────────────────────────────────────────┤
│ MEMBERS · 8                             ⌄    │
│  [D][K][B][M][S][T][N][Y]   Davo is captain  │
├──────────────────────────────────────────────┤
│ AT A GLANCE                                  │
│  Best round 6/8 · Avg 5.1 · Longest streak 4 │
├──────────────────────────────────────────────┤
│ CHAT                                    ⋯    │
│  Davo   12:04   Where's everyone's tips?     │
│  Kaz    12:06   [ image ]                    │
│  ┌───────────────────────────────┐           │
│  │ Write a message      📷  😊   │  ↑        │
│  └───────────────────────────────┘           │
├──────────────────────────────────────────────┤
│ REWARDS                                      │
│  1st · Round 22      A carton of the good    │
│                      stuff                   │
│  2nd · Round 22      Bragging rights         │
│  Wooden spoon · R24  Buy the first round     │
└──────────────────────────────────────────────┘
```

**Reads:** comp (name, privacy, code, member count, branding, lock state), ladder
rows, player's own row and movement, member roster, statistics, Chat page, reward
schedule, current round and next lockout.

**Does:** open the shared tipping screen · open settings (captain and tipper both
reach settings; tipper sees a reduced set, see §4) · post to Chat · remove a post
(captain) · expand the full ladder · expand the member roster.

**States**
- Ladder: loading · no results yet · populated · own row highlighted in place.
- Members: populated · long roster (avatars wrap, tap opens the full list) · no others
  ("Just you so far" — do not hide the section for a one-player comp).
- Statistics: loading · populated · no data (show "Not enough rounds yet").
- Chat: disabled (block absent) · empty ("No banter yet. Say g'day.") · populated ·
  posting · post failed (retry on the bubble, text preserved) · image uploading ·
  upload failed · post removed (tombstone or silent — see OPEN).
- Rewards: disabled (absent) · populated · entry over 200 words (captain only).
- Branding: disabled (no logo, no gap reserved) · enabled with logo · enabled with no
  logo (fall back to initials, do not show a broken image).
- Season reset: banner in the week before the new season, "Scores reset 14 Mar 2027".

**Rules**
1. Nothing management-shaped exists here: no invite, no remove, no toggles, no
   editable roster. Those are in settings, one tap away.
2. Own row: highlighted, pinned if scrolled out of view — do not reorder the ladder.
3. The margin column shows only a real margin total; otherwise `—`. (Margin picks
   exist only in the first and last round.) **Recommendation, confirm with product.**
4. Ladder scrolls past ~8 rows with "Show all"; the sticky nav must never cover the
   last row.
5. Tip progress ("4 of 8") reads from the shared master card, not the comp.
6. Chat is a section, not a screen; posts paginate upward, newest at the bottom,
   composer sticky to the keyboard.
7. Removal confirmation: "Remove this post? It disappears for everyone." Cancelling
   is safe and non-destructive; removal is not undoable.
8. Chat content when disabled is **OPEN** — propose *hidden, retained* so re-enabling
   restores history.

**Web:** the same order in two columns — identity, ladder and statistics in the main
column; Chat and rewards in a right rail with its own scroll. Own row stays
highlighted. No new sections, no extra data.

---

## 4. Comp settings

Captain surface for setup and members. A tipper opening settings sees the comp
details read-only and "Leave comp" — no PIN, no member management, no toggles.

```
┌────────────────────────────────────────────┐
│ ← Settings                                 │
│                                            │
│ COMP DETAILS                               │
│  Name        The Thursday Crew        ✎    │
│  Code        AFL            locked 🔒      │
│  Who joins   Private                  ✎    │
│  If you      Away team                 ✎   │
│  don't tip   Locked once the first match   │
│              starts                        │
│  Scoring     1 point per correct tip       │
│                                            │
│ EXTRAS                                     │
│  Branding                          [ ●]    │
│  Chat                              [ ●]    │
│  Rewards                           [ ●]    │
│                                            │
│ REWARDS                                    │
│  1st · Round 22                            │
│  ┌────────────────────────────────────┐    │
│  │ A carton of the good stuff         │    │
│  └────────────────────────────────────┘    │
│                                    12/200  │
│  2nd · Round 22                     [ ✎ ]  │
│  3rd · Round 22                     [ ✎ ]  │
│  Wooden spoon · Round 24            [ ✎ ]  │
│  You hand these out yourselves.            │
│                                            │
│ INVITE                                     │
│ ┌────────────────────────────────────────┐ │
│ │ mberx.app/j/THUR7K                     │ │
│ └────────────────────────────────────────┘ │
│ PIN  THUR7K            [ Reset PIN ]       │
│ [ Share link ]                             │
│ Never expires. The PIN can be reset, the   │
│ link can't.                                │
│                                            │
│ MEMBERS · 8                                │
│  Davo 👑  captain             sent         │
│  Kaz                          joined       │
│  Bails                        joined       │
│  Mo                           pending      │
│                            [ Invite ]      │
│  … tap a row to remove                     │
│                                            │
│ [ Leave comp ]  /  [ Delete comp ]         │
└────────────────────────────────────────────┘
```

**Reads:** comp setup, lock state, invite URL and PIN, member list with invite status.

**Does:** edit each setting (inline or in a sheet) · reset the PIN · share the link ·
invite/remove members · leave (tipper) or delete (captain).

**States:** before first match (code and auto-tip editable) · after first match (code
and auto-tip read-only with a lock icon and one line of why; rest still editable) ·
saving / save failed (revert the control, show the error, keep the old value) · PIN
resetting / reset done · removing a member · remove failed · leave confirmed.

**Rules**
1. Every edit saves on its own. No global Save button, no lost changes.
2. Read-only controls look read-only: no disabled-but-editable affordance, no silent
   no-op tap.
3. PIN reset confirmation: "Reset the PIN? The old PIN stops working. The invite link
   still works — anyone with it will need the new PIN."
4. Share link uses the OS share sheet (text/email). The app never sends the message
   itself.
5. Member rows show status; removal confirm: "Remove Bails? Their tips and ladder spot
   stay as they are." — the opposite of leaving, and the copy must say so.
6. Leave confirm (tipper): "Leave The Thursday Crew? Your tips are deleted, your
   ladder position resets and you're out of the rewards." Button: "Leave comp".
7. The default MberX Competition offers no leave and no delete.
8. Deleting a comp requires typing the name; it takes the ladder, Chat and rewards
   with it.
9. Feature toggles state the consequence inline: "Chat off — removed from the comp
   screen." Disabled-feature content handling is **OPEN** (see §3 rule 8).

---

## 5. Join by invite link

Reached from an external URL. Same for signed-in and signed-out players.

```
┌────────────────────────────────────────────┐
│ ←                                          │
│                                            │
│        You're invited to                   │
│        The Thursday Crew                   │
│        AFL · Private · Davo's comp         │
│                                            │
│  Ask Davo for the 6-character PIN.         │
│  ┌────┬────┬────┬────┬────┬────┐           │
│  │ T  │ H  │ U  │ R  │ 7  │ K  │           │
│  └────┴────┴────┴────┴────┴────┘           │
│  ⓘ That PIN doesn't match this comp.       │
│                                            │
│  [ Join comp ]                             │
│                                            │
│  Already in it? Open My comps              │
└────────────────────────────────────────────┘
```

**Reads:** comp preview from the link token (name, code, privacy, captain) before the
player commits.

**Does:** verify the PIN, join immediately, land in the comp.

**States:** loading preview · invalid/expired-looking link (it never expires — say
"link isn't recognised", not "expired") · PIN empty · PIN wrong (inline error, field
keeps focus, unlimited attempts) · joining · already a member (skip to the comp) ·
join failed (retry, PIN retained).

**Rules**
1. The PIN is required **even when signed in**. No bypass, no "you're signed in"
   shortcut.
2. Six characters, alphanumeric, case-insensitive, no ambiguous characters generated.
3. No attempt limit, no lockout, no captcha — the comp is not a security boundary.
4. If the player is signed out, sign-in happens first, then return here with the token
   intact.
5. Public comps do not need this screen; the link joins directly with a confirm.

---

## 6. Data the client needs

Shapes are indicative — names are yours to choose.

| Entity | Key fields |
|---|---|
| Comp | `id`, `name`, `code` (AFL/NRL), `privacy`, `autoTipRule`, `lockedAt`, `features {chat, branding, rewards}`, `logoUrl`, `pin` (captain only), `memberCount`, `inviteToken` |
| Membership | `playerId`, `displayName`, `role` (captain/tipper), `inviteStatus` (sent/pending/joined), `tips`, `marginTotal`, `rank`, `movement {delta, period}`, `isMe` |
| Reward | `placing` (1/2/3/spoon), `round`, `text` (≤ 200 words) |
| Post | `id`, `authorId`, `body`, `imageUrl`, `createdAt`, `removedAt` |
| Ladder | ordered `Membership[]` + `roundId` + `hasResults` |

Server owns: ladder order, movement, lock state, tip scoring, PIN generation and
validation, invite status transitions, reward word-count validation.

---

## 7. Build order

1. My comps (read + accept) — unblocks everything.
2. Comp landing (ladder, identity, feature blocks) — read-only first.
3. Settings read-only + PIN display.
4. Create a comp.
5. Invite link join.
6. Chat and rewards.
7. Member removal, leave, delete.

---

## 8. Open decisions, with a default to build behind

| Question | Default to build | Cost if it changes |
|---|---|---|
| Default state of Chat / branding / rewards | Chat on, branding off, rewards off | Create-form defaults only |
| Disabled feature: hidden, kept or deleted | Hidden, data retained | Settings copy, one filter |
| Movement period | Since last completed round | One field from server |
| Logo constraints | PNG/JPG ≤ 2 MB, 1:1, no approval step | Upload validation |
| Captain post removal feedback | Silent removal + tombstone "Post removed" | Copy only |
| Statistics widget content | Best round, average score, longest streak | Widget only |

---

## 9. Definition of done

- Rules in §0 hold on every screen; no comp-specific tip set exists anywhere.
- Every state in §1–§5 has a rendered face, including failures.
- Ladder order, movement and lock state come from the server, never recomputed.
- Leave and remove have distinct, accurate consequences in copy.
- Chat, branding and rewards vanish cleanly when off — no layout holes.
- Mobile and web carry the same information and actions.
- No odds, wagering or win-claim language; Australian English; sentence case.
- Open decisions above are annotated in the code and in the UI review, not silently
  resolved.
