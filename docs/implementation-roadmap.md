# Avengers Atlas roadmap and session handoff

Read this first when resuming. The goal is an MCU guide a newcomer can understand without watching every film. Preserve the galactic map, Stark-inspired profiles and golden branching timelines. Make the storyline readable on the site. Use the supplied PDF as an optional illustration. Use named links with context, recognizable faces and spoiler-safe introductions.

## Requested phases

1. **Foundation**. The original React and Vite build includes 39 films, 24 grouped TV and special entries, the 108-page Atlas, 72 index entries including aliases, ten battles, bookmarks and spoiler controls. Keep existing numeric routes and saved title IDs stable.
2. **Movie storytelling**. For every film, connect prerequisites, a quick recap, a story in order, motivation, turning points, ending, credits, character involvement, consequences and questions. For Infinity War connect the race for the Stones with the battles on Titan and in Wakanda. Keep short and detailed views available.
3. **Character encyclopedia**. Expand to 163 characters with identities, portraits, histories, watch paths, relationships, powers, variants and clearly marked unknowns. Avoid counting aliases as new people.
4. **Connected histories**. Build character and event timelines, family and relationship networks and an expandable Butterfly Effect. Show exactly why one event influences another. Target 233 character paths including variants and 1,000 timeline entries. The original dataset described by characters.md is absent. Do not claim to have imported it or inflate counts by duplicating facts.
5. **Multiverse**. Add a navigable 3D scene, planets, realms, dimensions and character routes. Explain the difference between time travel, physical crossings, magic and unknown transitions. Preserve keyboard and mobile alternatives.
6. **Personalization and polish**. Consider individual episode guides, curated watchlists, quiz mode, a glossary, Prepare for Doomsday, survival and power comparisons, deeper villain profiles, foreshadowing, simple explanations, a dedicated Stone tracker and one-click spoiler switching. Respect reduced motion.
7. **Verification and release**. Check claims against films and episodes, especially newer material and unresolved journeys. Audit images and permissions, accessibility, device performance, links, production hosting and backups before public release. No deployment has been requested.

## Before Phase 6 — version control and backup

The project now uses Git on the `main` branch. Check `git status` and `git remote -v` when resuming.

- [x] Initialize Git, review `.gitignore` and create a baseline commit. Include source files, dependency manifests, `docs/` and `public/`. Exclude secrets, `node_modules/` and generated `dist/`.
- [ ] Keep an independent backup off this computer, such as a private remote or encrypted backup. Verify it by restoring to a separate folder and running `npm ci`, `npm test` and `npm run build`.
- [ ] Plan a separate export and import feature for browser preferences. A project backup does not include them.

## Current storage

The project files are the source of truth. Vite regenerates `dist/` from them.

| Data | Location |
|---|---|
| Original Atlas | `docs/Avengers-Atlas.pdf` |
| Movies and stories | `atlas.json`, `stories.json`, `guide.js`, `chapters.js`, `lens.js`, `questions.js` |
| Characters | `profiles.js`, `ensemble.js`, `atlas.json` |
| Timelines and relationships | `history.js`, `branches.js`, `connections.js`, `tvEvents.txt` |
| Universe travel | `journeys.js` |
| Images, posters and Atlas illustrations | `public/` |
| Bookmarks and watched titles | Browser `localStorage` keys `saved` and `seen` |
| Spoiler preference | Browser `localStorage` key `all` |

Browser preferences stay in the current browser profile and origin. Keep the same protocol, host and port to retain access. Publishing the site will not transfer local progress automatically.

## Phase 6 decision — PostgreSQL

Keep the catalog in files for now. Review the current experience first. Revisit PostgreSQL during Phase 6 if the project needs any of the following.

- Accounts, cross-device progress or personalized watchlists that follow a reader after sign-in
- An administration dashboard, multiple editors or frequent content updates without rebuilding the site
- Shared ratings, comments or recommendations based on account history

### Recommended architecture

| Layer | Technology | Status |
|---|---|---|
| Frontend | React and Vite | In use |
| 3D visualization | Three.js | In use |
| Backend API | Node.js | Proposed |
| Database | PostgreSQL | Proposed |
| Authentication | Supabase Auth | Proposed |
| Media storage | Cloudflare R2 or Supabase Storage | Proposed |
| Hosting | Cloudflare Pages or Vercel | Proposed |

Start with per-user watch state, bookmarks and preferences keyed by stable title IDs. Offer an import of local state after sign-in. Keep database credentials on the server and use an authenticated API. Store media separately. Migrate editorial data only if publishing needs justify it, preserving relationships between people, identities, works, events, participants, causes, places, journeys and sources.

## Resume procedure

Run npm ci if needed, npm run dev, npm test and npm run build. Tests use Chrome. Preserve protected mode by default and separate opt-in for original Atlas pages. Update this file after each phase with exact coverage, known gaps and next actions.

## Progress saved on December 22, 2026

Phases 2–5 are implemented locally. The interactive features work with the current content. The following coverage is measured by npm test. It does not establish independent factual verification or an exhaustive record of every scene.

| Phase | What is available | Where to resume |
|---|---|---|
| 2 | All 39 film entries have a quick recap, a longer story organized into sections, participant links, a motivation, a detail to revisit, ending and credits notes. The story opens after watching a film or revealing it once. | Try #film/19. Review the limited Atlas accounts for films 38 and 39 before adding missing scenes. TV material is still grouped, not episode-level. |
| 3 | 170 primary profile paths after merging aliases and excluding the team index. The original 72 index entries remain addressable. There are 106 new supporting profiles, 96 of which have labeled performer portraits. | Try #person/72 and #person/1. Replace cast images with verified character stills as available. Eleven index entries including James Rogers currently use initials. |
| 4 | 63 alternate paths plus 170 primary histories give 233 selectable histories. 1,064 character entries correspond to 526 distinct text passages. A scene with four participants contributes four entries. 182 relationship links support exploration and a family filter. Consequence paths are curated, with ordinary related-story links at the ends. | Try #timeline/35, #relationships/30 and #effects/6. These records were reconstructed for the site. They are not the missing export described by characters.md. Alternate paths are short, and ordering is approximate at the film level. |
| 5 | 23 destinations and 49 route segments. Three.js renders the orbit view, moving route markers, zoom and clickable destinations. Selectors work without WebGL. | Try #map/25 and select America Chavez. Routes describe story connections, not physical scale. Each route has a kind (Physical crossing, Time travel, Mind only, Unseen or World collision) that says what happens to the travelers. The Doctor Strange routes were cross-checked against the Atlas text only, not the film. The Q-ship, unseen Quinjet crossing and Doomsday routes are marked Unconfirmed. Atlas guide identifies routes without separate verification. Screenplay checked refers to the [Morag and Vormir sequence](https://disneystudiosawards.s3.amazonaws.com/avengers-endgame/Avengers_Endgame.pdf#page=64). Route IDs are stable. Use travelOrder to display consecutive legs, including Knowhere → Sanctuary II → Vormir. Recheck labels on small screens and slower devices. |

### Recommendations for the next session

Start with the [version control and backup checklist](#before-phase-6--version-control-and-backup).

1. Verify the newest film and series accounts against primary sources and add episode-level summaries. Review combined histories for duplicate events, incorrect scene participants and dates. Connect future variants to the corresponding scene and journey IDs.
2. Continue phase 6 with personalized recommendations, comparison views, watch-state export and import, and a spoiler review of metadata such as names and relationships. The family filter is a local view around one person, not a full genealogy. The dedicated Stone screen still uses the original guide.
3. Continue phase 7 with a media rights audit, performance work and production testing. The local build passes with Vite warnings about module directives and the main and 3D bundles exceeding 500 kB before compression. The 3D and battle views are loaded on demand.
4. Review the Phase 6 database decision if accounts or shared editing enter scope. If the missing timeline export becomes available, compare it against this reconstruction before merging.

### Verification

npm test checks integrity and real Chrome journeys including spoiler protection, search, bookmarks, chapter reveals, variants, family connections, a cause-and-effect branch, map controls and small screens. npm run build creates a deployable dist folder. A local server was available at http://127.0.0.1:5173 during development. Restart with npm run dev -- --host 127.0.0.1 --port 5173 --strictPort when needed. A different host or port has different local storage.
