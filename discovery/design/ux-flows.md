# UX flows

Flows are hypothesized for an AI movie discovery app. Replace with confirmed flows after PRD lock.

## Core loop: mood → pick

1. **Enter** from home / ask screen.
2. User expresses preference (text, chips, or quiz).
3. System returns shortlist (list or swipe).
4. User opens detail, skips, or saves.
5. **Exit** to streaming deep-link, watchlist, or new ask.

**Edge cases:** empty query; no results; API timeout; duplicate titles; adult-content preferences unknown.

## Save for later

1. From detail or shortlist, user saves.
2. Item appears in Saved / Watchlist.
3. **Exit** back to browse or home.

**Edge cases:** save without account (local only vs. prompt sign-in); list empty state.

## Onboarding (if any)

1. **Enter** first launch.
2. Value prop → optional taste seed → permissions if needed.
3. **Exit** into home / ask.

TODO: Decide if onboarding is required for v1 or skip-to-ask.

## Group consensus (optional — likely post-v1)

1. Start session → invite / share preferences → combined shortlist → vote.
2. **Exit** with agreed title.

TODO: Confirm in/out of v1 scope in [prd.md](../prd/prd.md).

## Entry points

- App icon / cold start
- TODO: Widgets, Siri, share sheet, web URL—none defined

## Exit points

- Deep-link out to streaming app / site
- Background / kill app mid-flow (preserve draft query? TODO)
- Paywall interrupt if rate-limited

Related: [design-requirements.md](design-requirements.md), [users-and-personas.md](../knowledge/users-and-personas.md).
