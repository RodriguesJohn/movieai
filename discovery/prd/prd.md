# PRD — MovieAIApp

## Problem statement

People with access to large streaming catalogs still struggle to **decide what to watch**. Browse UIs optimize for engagement inside one service; general AI chat invents or misremembers titles and ignores availability; social apps optimize for logging, not tonight’s decision.

TODO: Rewrite this problem in the founder’s words once validated with a primary persona ([users-and-personas.md](../knowledge/users-and-personas.md)).

## Proposed solution

An AI-assisted movie product (**MovieAIApp**) that turns a lightweight preference signal into a **short, trustworthy list of titles**, with enough detail to choose and (optionally) continue to watch or save.

Exact interaction model (chat, swipe, quiz, group vote) is **not decided**.

## Goals

See [goals-and-metrics.md](../strategy/goals-and-metrics.md). Near-term: finish Discovery, lock wedge, ship a vertical slice per [roadmap.md](../strategy/roadmap.md).

## Scope

### In scope (intended for first build — pending confirmation)

- Preference capture → recommendations → title detail
- Catalog-backed metadata (not model-invented titles as source of truth)
- Empty, loading, error, and no-match states ([design-requirements.md](../design/design-requirements.md))
- Save/favorites **or** one-shot pick without accounts — TODO: choose one for v1

### Out of scope (unless explicitly pulled in)

- Hosting or streaming video
- Full social network / reviews platform
- Live TV or sports
- TODO: Confirm group-consensus mode out of v1
- TODO: Confirm monetization in or out of MVP

## User stories (draft)

1. As a solo viewer, I can describe what I’m in the mood for and get a shortlist of real movies.
2. As a user, I can open a title’s details and understand why it was suggested.
3. As a user, I can save a title or start over with a new query.
4. As a user, when something fails, I see a clear error and can retry.

TODO: Add persona-specific stories after primary persona is chosen.

## Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| R1 | Recommendations resolve to real catalog IDs / titles | P0 |
| R2 | Core loop completable without reading a manual | P0 |
| R3 | Attribution / license compliance for metadata & images | P0 |
| R4 | Explicit handling of no results and API failures | P0 |
| R5 | Persist saves across sessions if saves are in scope | P1 |
| R6 | Availability / where-to-watch | TODO: P0 or P1 |
| R7 | Accounts | TODO: P0 or later |

## Constraints

- Repo is local-only for now; GitHub later
- No existing codebase or design system to extend
- Category is competitive; undifferentiated “AI movie picker” is a weak plan ([positioning.md](../strategy/positioning.md))

## Open questions

Tracked in [open-questions.md](open-questions.md). Research in [research-notes.md](research-notes.md).

## References

- [project-overview.md](../knowledge/project-overview.md)
- [design-requirements.md](../design/design-requirements.md)
- [goals-and-metrics.md](../strategy/goals-and-metrics.md)
- [competitive-landscape.md](../knowledge/competitive-landscape.md)
