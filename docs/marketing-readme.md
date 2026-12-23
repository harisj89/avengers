# Avengers Atlas: the MCU map you can explore

**Follow the MCU from Iron Man’s first suit to the multiverse, one story at a time.**

Avengers Atlas turns a 108-page illustrated guide into an interactive MCU companion. Start with a film, follow a character or see how a decision changes the next story.

## Why it's worth a look

- **Catch up at your own pace.** Browse 39 film guides with story breakdowns and 24 grouped recaps of shows, shorts and specials.
- **Spoiler protection is on by default.** Mark individual titles watched, set a release-order cutoff or reveal a recap once. You can also turn on all spoilers. Titles, artwork, introductions and map labels remain visible.
- **A guide to who’s who.** Follow 170 character profiles across 233 histories, including alternate paths. Most entries feature a character image or cast photo. Eleven index entries use initials.
- **Follow one choice through the saga.** The Butterfly Effect view shows exactly why one event leads to another. 182 relationship links support the character explorer, and a family filter shows how characters connect.
- **A 3D multiverse you can fly through.** Orbit 23 destinations along 49 routes, then click a world. Select America Chavez and trace her path across realities. The same routes work through selectors without WebGL, with keyboard controls and on mobile.
- **Explore ten battles.** Pick one of eight locations on a 2D world map, or explore Titan and the clash between worlds separately. Fictional locations are approximate.
- **Three ways to watch.** Choose release order, story order, or one character's own timeline.
- **Check the source.** Travel type and verification are shown separately. The map and personal timelines flag unconfirmed journeys.
- **Nothing to sign up for.** There is no account, backend, database or API key. Bookmarks, watched titles and your spoiler preference stay in your browser.

## What's inside

| Area | What you get |
|---|---|
| **Films** | 39 film guides with recaps, story sections, motivations, endings and credits notes. The newest accounts have gaps where the Atlas provides limited detail. |
| **TV and specials** | 24 grouped entries. They are not yet episode-level. |
| **Characters** | 170 primary profiles after merging aliases, 106 of them newly added supporting profiles. The original 72 Atlas index entries stay addressable. |
| **Histories** | 63 alternate paths plus 170 primary histories give 233 selectable histories. 1,064 character timeline entries correspond to 526 distinct text passages. |
| **Relationships** | 182 links, a family filter, and curated cause-and-effect paths. |
| **Multiverse** | 23 destinations and 49 route segments in a Three.js orbit view with moving route markers and zoom. |
| **Battles** | Ten encounters with participants and consequences, including eight marked on a shared world map. |
| **Atlas** | The original 108-page illustrated Atlas, available as an opt-in extra. |

## A good first visit

1. Open a film, such as `#film/19`, and read the introduction.
2. Reveal the full story once you've watched it.
3. Open a character, such as `#person/1`, and follow their viewing path.
4. Try the timeline at `#timeline/35` and the relationships at `#relationships/30`.
5. Follow a chain of consequences at `#effects/6`.
6. Open the multiverse at `#map/25` and select America Chavez.

## Built to be trusted

- Automated tests run in real Chrome. They cover spoiler protection, search, bookmarks, chapter reveals, variants, family connections, a cause-and-effect branch, map controls and small screens.
- The app is React, Vite and Three.js. It builds to a static site and needs Node 22.16 or newer.
- Media is served locally.

## Honest notes

This is a work in progress, and the project documents say so too.

- **Deployment.** This document describes the local build. A hosted version may differ.
- **Source coverage.** The site draws on the supplied Atlas. Some routes have additional source checks. Verification of the full catalog, especially recent material, is ongoing.
- **Not an exhaustive record.** The Atlas covers major journeys and many smaller connections, not every scene and cameo.
- **Reconstructed timelines.** The character and timeline records were rebuilt for the site, and alternate paths are short. Ordering is approximate at the film level.
- **Media rights are unreviewed.** Posters, logos and portraits belong to their respective owners. Rights need to be reviewed before publication. Eleven index entries, including James Rogers, use initials in place of a portrait.
- **Still to come.** The next steps are episode-level TV summaries, personalized recommendations, comparison views, watch-state export and import, a dedicated Infinity Stone tracker, quiz mode and a glossary.

## Run it yourself

```
npm ci
npm run dev
```

Run `npm test` to check it (Chrome required) and `npm run build` to create a static site in `dist`. See the [README](../README.md) and the [roadmap](implementation-roadmap.md) for details.
