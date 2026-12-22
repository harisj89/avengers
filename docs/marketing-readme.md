# Avengers Atlas: the MCU map you can explore

**Can you understand the multiverse without watching 85 hours of movies? Now you can, and nothing gets spoiled until you choose.**

Avengers Atlas is an interactive guide to the Marvel Cinematic Universe. It turns a 108-page illustrated Atlas into a connected website where every film, character, battle and universe jump links to the next. It is built for newcomers who want the story, and for longtime fans who want to see how it all fits together.

## Why it's worth a look

- **Skip the marathon.** All 39 films and 24 grouped TV and special entries have a quick recap, a longer story told in order, and each character's motivation. You can follow the saga without having watched everything.
- **A spoiler-free mode, and it's the default.** The header badge reads "Spoiler safe". Recaps and answers stay hidden until you mark a title watched or reveal it once. Tell the site the last movie you've seen with "Watched through", and everything up to that point unlocks. Prefer the full story? "Show all spoilers" switches it on in one click, and "Turn protection on" switches it back. Titles, artwork, profiles and map labels stay visible, and the original Atlas pages have a separate warning. Your choice stays in your browser.
- **A guide to who's who.** There are 170 character profiles and 233 selectable histories, including alternate versions. Each profile has a face, a spoiler-safe introduction, selected viewing paths and the people they connect to.
- **Follow one choice through the saga.** The Butterfly Effect view shows exactly why one event leads to another. 182 relationship links support the character explorer, and a family filter shows how characters connect.
- **A 3D multiverse you can fly through.** Orbit 20 destinations along 45 routes, then click a world. Select America Chavez and trace her path across realities. The same routes work through selectors without WebGL, with keyboard controls and on mobile.
- **Battle maps on a real globe.** Ten battles are placed on a world map built from Natural Earth geometry. Off-world events are listed separately, and fictional positions are marked as approximate.
- **Three ways to watch.** Choose release order, story order, or one character's own timeline.
- **Honest about what's confirmed.** Unconfirmed journeys are labelled, so theories aren't presented as established events.
- **Nothing to sign up for.** There is no account, backend, database or API key. Bookmarks, watched titles and your spoiler preference stay in your browser.

## What's inside

| Area | What you get |
|---|---|
| **Films** | 39 films, each with prerequisites, a quick recap, a story in order, motivation, turning points, ending, credits note, character involvement, consequences and spoiler-gated questions. |
| **TV and specials** | 24 grouped entries. They are not yet episode-level. |
| **Characters** | 170 primary profiles after merging aliases, 106 of them newly added supporting profiles. The original 72 Atlas index entries stay addressable. |
| **Histories** | 63 alternate paths plus 170 primary histories give 233 selectable histories. 1,055 character timeline entries correspond to 522 distinct text passages. |
| **Relationships** | 182 links, a family filter, and curated cause-and-effect paths. |
| **Multiverse** | 20 destinations and 45 route segments in a Three.js orbit view with moving route markers and zoom. |
| **Battles** | Ten battle maps with participants, motivations and consequences. |
| **Atlas** | The original 108-page illustrated Atlas, available as an opt-in extra. |

## A good first visit

1. Open a film, such as `#film/19`, and read the spoiler-free recap.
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

- **Not yet publicly released.** No deployment has been requested.
- **Facts are not independently verified.** The site follows the supplied Atlas, including its 2026 accounts. Checking against films and episodes, especially newer material, is a planned phase.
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
