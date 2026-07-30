# Design requirements

No screens, components, or design system exist in the repo. Requirements below are a **starter checklist** for a typical AI movie discovery loop—confirm or cut when product scope locks ([prd.md](../prd/prd.md)).

## Screens (candidate v1)

| Screen | Purpose |
|--------|---------|
| Onboarding / value | Explain what the app does; optional permission or preference seed |
| Home / ask | Capture mood, query, or filters |
| Results / shortlist | Show recommendations (list or swipe) |
| Title detail | Poster, synopsis, why recommended, actions |
| Saved / watchlist | Favorites or later list |
| Settings | API attribution, account, limits / paywall if any |

TODO: Confirm screen list for v1; drop unused screens.

## Components (candidate)

- Preference input (text, chips, or quiz)
- Movie poster card / swipe card
- Recommendation reason line
- Primary CTA (Save, Open, Skip)
- Empty, loading, and error containers
- Attribution footer for catalog provider

## Constraints

TODO: Platform (iOS / Android / web) and min OS / browser.
TODO: Offline behavior—none expected unless specified.
- Must respect third-party API image and attribution rules once a catalog provider is chosen ([tools-and-integrations.md](../skills/tools-and-integrations.md)).

## Responsive / layout

TODO: Phone-first vs. tablet / desktop support.
- Portrait assumed for mobile movie pickers unless design says otherwise.

## Accessibility

- Text contrast for posters-over-gradients
- Non-color-only states for like/skip
- Dynamic type / scalable text where platform allows
- VoiceOver / TalkBack labels on poster-only controls

TODO: Target WCAG level if shipping web.

## States

| State | Behavior |
|-------|----------|
| **Empty** | Clear prompt to ask or set mood; no fake posters |
| **Loading** | Skeleton or explicit progress; do not flash empty error |
| **Error** | Human message + retry; distinguish network vs. rate limit vs. no matches |
| **No matches** | Suggest relaxing filters or rephrasing—not a hard failure |
| **Rate limited** | If freemium: explain limit and upgrade path without dead-ending |

Related: [ux-flows.md](ux-flows.md), [brand-guidelines.md](brand-guidelines.md), [goals-and-metrics.md](../strategy/goals-and-metrics.md).
