# Domain context

## The category

Movie discovery sits between streaming catalogs, review sites, and social recommendation. People rarely lack titles—they lack a fast way to match mood, time, group taste, and what's actually available to watch.

AI has entered this space as natural-language preference input ("something cozy under 100 minutes"), taste models, and chat-style pickers layered on top of catalog APIs (TMDb, OMDb, JustWatch-style availability data).

## Industry facts useful for builders

- **Catalog truth lives elsewhere.** Metadata (posters, cast, synopses, ratings) typically comes from third-party APIs with license and attribution rules. Streaming rights and "where to watch" change constantly.
- **Discovery ≠ playback.** Most AI movie apps do not host video; they recommend and deep-link. App Store listings and privacy policies often make this explicit.
- **Cold start is the hard problem.** Without watch history or ratings, products lean on mood prompts, quizzes, social graphs, or popular defaults.
- **Decision friction is social.** Couples and groups often fail not on "good movies" but on consensus—products that ignore multi-user preference underperform for that job.
- **Retention depends on trust.** Bad recommendations feel worse than none. Explainability ("because you liked X / said Y") and easy reject/feedback loops matter more than raw model cleverness.
- **Monetization patterns.** Free tiers with daily limits, Pro unlocks, subscriptions via App Store / Play Billing; ads are less common in premium discovery apps.

## Adjacent categories

| Category | Examples of job | How it overlaps |
|----------|-----------------|-----------------|
| Streaming UIs | Browse / continue watching | Owned catalog + personalization |
| Review & lists | Letterboxd, IMDb | Social taste, logging, lists |
| Aggregation | JustWatch, Reelgood | Availability across services |
| Chat / AI assistants | ChatGPT "what should I watch" | Conversational but weak catalog + availability |

## Implications for this project

Until MovieAIApp's wedge is chosen (mood picker, group consensus, taste twin, watch-party planner, etc.), domain work should stay focused on: catalog source, availability, cold-start UX, and whether the product includes accounts/history.

Competitive desk research (2026-07-30) mapped segments A–F and a feature matrix—see [competitive-landscape.md](competitive-landscape.md). Key domain takeaway: **cross-service neutrality + grounded catalog IDs** are how third-party apps justify existing beside Netflix’s improving in-catalog decision UX.

See also [users-and-personas.md](users-and-personas.md).

TODO: Add any domain research specific to the chosen wedge once product direction is locked.
