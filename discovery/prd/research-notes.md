# Research notes

## Repo audit (2026-07-30)

- Project path: `MovieAIApp` under Active Projects
- Directory contents at Discovery setup: **empty** (no README, code, configs, or assets)
- No prior agent transcripts with product decisions for this app
- GitHub remote: not assumed / not configured as part of this setup
- Nearby project **RideFlix** is a separate Expo workspace product—not treated as MovieAIApp source

## Competitive research (2026-07-30)

Full write-up: [competitive-landscape.md](../knowledge/competitive-landscape.md).

### Method
Desk research of product marketing sites, App Store listings, and third-party comparisons. Not a substitute for hands-on UX teardown.

### Headline findings
1. The market splits into **six jobs**: AI pick/concierge, group consensus, availability, social logging, in-catalog streaming browse, and general AI chat.
2. **AI picker segment is crowded and similar**—NL mood → results → watchlist → daily caps / ~$20/yr Pro (Moviesta, MovieAI/Shematorov, GoWatchNext, etc.).
3. Stronger wedges appearing: **one confident pick + refine** (Flixr), **emotional/explainable concierge** (TasteRay, Amaree), **group swipe-match** (2watch, MatchWatch, WeWatch), **utility AI** (Limelight SceneSnap), **spend optimizer** (MovieWiser).
4. **Letterboxd + JustWatch** remain the complementary defaults; most serious users multi-home.
5. **Name risk:** an App Store product already brands as MovieAI / AI Movie Picker & Finder (`id6755797917`).
6. Design-led craft is a plausible differentiator—many competitors look generic.

### Competitor shortlist to tear down hands-on (after wedge lock)
| Priority | Product | Why |
|----------|---------|-----|
| P0 | TasteRay | Best-articulated AI concierge + availability + group claim |
| P0 | Flixr | Opinionated one-pick UX + Mood Forks |
| P0 | 2watch or MatchWatch | Pure group decision flow |
| P1 | Amaree | Explainability / accuracy reports |
| P1 | Moviesta | Privacy + NL + freemium caps reference |
| P1 | Limelight | Discovery hub + SceneSnap + indie craft |
| P1 | Letterboxd + JustWatch | Incumbent pair users already use |

## Founder / builder context

- Local workspace and skills indicate design-engineering capacity (Human AI Studio / John Rodrigues)—useful for UX and frontend; stack and GTM still open

## Findings that need primary research

TODO: User interviews or surveys for the hypothesized JTBD in [users-and-personas.md](../knowledge/users-and-personas.md).
TODO: Hands-on teardown of the shortlist above (screenshots + timed “tonight” task).
TODO: App Store / Play review theme coding (trust, paywall anger, bad picks).
TODO: API pricing, rate limits, and attribution rules once catalog provider is shortlisted.
TODO: Any existing brief, Notion doc, or voice note from the founder—paste or link here when available.

## Log

| Date | Note |
|------|------|
| 2026-07-30 | Discovery folder created; greenfield status documented |
| 2026-07-30 | Competitive landscape desk research filed (segments A–F + matrix) |
