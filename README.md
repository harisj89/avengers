# Avengers Atlas

Avengers Atlas is a fan-made interactive guide to the Marvel Cinematic Universe. Follow a character across timelines, trace the consequences of a battle or explore travel between worlds on a 3D map. Spoiler controls let you choose when to reveal each story.

See the [feature overview](docs/marketing-readme.md) for a tour of the Atlas.

## Local setup

Run `npm ci` and `npm run dev` with Node 22.16 or newer. The site uses React and Vite with hash routes. `npm run build` creates a static site in dist. Serve at the root of a host. No account, backend or API key is needed. Bookmarks and watched titles use browser local storage.

Run `npm test` with Chrome installed. The tests start a separate local Vite instance and use Playwright.

## Content

- `docs/Avengers-Atlas.pdf` supplies original pages, source links, watch summaries and the character index. Run `uv run --with pymupdf atlas.py` to regenerate atlas.json, links.json, sources.json and public/pages for this edition only. Page numbers and the index order are significant.
- guide.js contains short introductions, consequences, related titles, watch order and world data. profiles.js contains character introductions and selected viewing paths. questions.js contains spoiler-gated answers.
- Film IDs 1–39 follow pages 82–88. IDs 40–63 represent grouped entries on pages 89–92. The timeline highlights a selection of events. The site follows the supplied Atlas, including its 2026 accounts, without independent verification.
- The Earth artwork was generated for the site. covers.json lists the Wikipedia pages used to locate poster and logo images by title ID. covers.py is an optional Windows import utility. Wonder Man uses a text fallback. Posters, logos, names and source materials belong to their respective owners. Review usage rights before publication.

## Spoilers

Recaps and answers unlock per title. Standalone Atlas pages ask separately since a single page can cover many movies. Titles, artwork, watch links, introductory profiles and map labels remain visible. Protection is a reading preference, not access control.

## Exploration

Story links open native chapters. chapters.js defines safe headings, summaries and title-gated explanations. connections.js pairs each profile with its references in the order of the Atlas index. All-spoilers mode and watched titles show more specific context. Original illustrations remain available separately.

Battle maps use Natural Earth geometry via world-atlas, topojson-client and d3-geo. Fictional positions are approximate. Off-world events are listed separately. portraits.json records source pages and image URLs for the local profile artwork. Aliases reuse portraits. James Rogers has an initials fallback because a reliable portrait was unavailable.

## Phases 2–5

Start with [the roadmap and resume guide](docs/implementation-roadmap.md). Preserve the numeric IDs in each source. The original Atlas files are inputs. The following editorial additions are maintained separately.

| Files | Purpose |
|---|---|
| stories.json, lens.js | Film sections, participants, credits, motivation and details to revisit. In each stories.json row, the final pipe-separated section is the credits note. Other sections start with comma-separated profile IDs. |
| ensemble.js, profiles.js, portraits.json, public/faces | Extended character directory and selected performers. The added Wikipedia portraits depict cast members. Some roles were recast. Source links appear on profiles. |
| branches.js, tvEvents.txt, history.js | Alternate versions, selected TV milestones, relationships and computed timeline entries. |
| Explore.jsx, expansion.css | Story, timeline, relationship explorer and causal paths. |
| Universe.jsx, journeys.js | Three.js view, locations, journeys and methods. The Earth map in public/atlas-earth.jpg comes from the [Three.js example texture](https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg). |

The app uses no external database. Media is served locally. Saved title IDs and spoiler preferences use localStorage in the current origin. The generated dist directory is replaceable. Keep backups of the source folder, docs and public, including the image attribution manifests.
