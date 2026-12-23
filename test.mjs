import assert from "node:assert/strict";
import { createServer } from "vite";
import { chromium } from "playwright-core";
import { readFileSync, existsSync } from "node:fs";
import { connections } from "./connections.js";
import { paths } from "./profiles.js";
const read = (name) => JSON.parse(readFileSync(name + ".json"));
const { stories, people } = read("atlas");
const links = read("links");
assert.equal(people.length + 106, paths.length);
assert.equal(stories.length, 63);
for (const path of paths) for (const id of path.ids) assert(stories[id - 1]);
for (const p of people) for (const page of p.refs) assert(links[page]);
for (const [n, targets] of Object.entries(links)) {
  assert(existsSync("public/pages/" + n + ".jpg"));
  for (const [to] of targets) assert(links[to]);
}
const server = await createServer({
  server: { host: "127.0.0.1", port: 5182 },
});
await server.listen();
const { chapters } = await server.ssrLoadModule("/chapters.js");
for (const [i, p] of people.entries()) {
  assert.equal(connections[i].length, p.refs.length, p.name);
  for (const n of p.refs)
    assert(chapters[n]?.story && stories[chapters[n].film - 1], p.name);
}
const h = await server.ssrLoadModule("/history.js");
const { people: directory } = await server.ssrLoadModule("/guide.js");
const { places, journeys, travelOrder } =
  await server.ssrLoadModule("/journeys.js");
const { lens } = await server.ssrLoadModule("/lens.js");
assert.equal(h.scenes.length, 39);
assert.equal(lens.length, 39);
for (const movie of h.scenes) assert(movie.acts.length >= 3 && movie.credits);
for (const id of h.roster) {
  assert(
    h.events.some((e) => e.id === id && !e.branch),
    directory[id].name,
  );
  assert(h.network(id).length, directory[id].name);
}
for (const e of h.events)
  assert(directory[e.id] && stories[e.work - 1] && e.text);
for (const e of h.edges)
  assert(
    directory[e.a] && directory[e.b] && e.a !== e.b && stories[e.work - 1],
  );
const kinds = [
  "Physical crossing",
  "Time travel",
  "Mind only",
  "Unseen",
  "World collision",
];
for (const j of journeys) {
  assert(
    places[j.from] &&
      places[j.to] &&
      stories[j.work - 1] &&
      kinds.includes(j.kind) &&
      j.ids.every((id) => directory[id]),
    "journey " + j.index + " needs a valid kind",
  );
  if (j.index === 7 || j.work === 39 || j.kind === "Unseen")
    assert.equal(j.verification, "Unconfirmed");
}
assert.deepEqual(new Set(travelOrder), new Set(journeys));
for (const [id, work, expected] of [
  [25, 19, ["Knowhere", "Sanctuary II", "Vormir"]],
  [4, 22, ["Earth-616", "Morag", "Vormir"]],
  [13, 22, ["Earth-616", "Morag", "Vormir"]],
]) {
  const legs = travelOrder.filter((j) => j.work === work && j.ids.includes(id));
  assert.deepEqual(
    legs.map((j) => [places[j.from][0], places[j.to][0]]),
    [
      [expected[0], expected[1]],
      [expected[1], expected[2]],
    ],
  );
  assert.deepEqual(
    h.events
      .filter(
        (e) => e.id === id && e.work === work && e.target.startsWith("map/"),
      )
      .map((e) => e.target),
    legs.map((j) => "map/" + j.index),
  );
}
assert.equal(journeys[20].method, "Benatar");
assert.equal(journeys[20].kind, "Physical crossing");
assert.equal(journeys[45].kind, "Time travel");
assert(!journeys[7].ids.includes(139));
for (let i = 0; i < places.length; i++)
  assert(journeys.some((j) => j.from === i || j.to === i));
for (const n of Object.keys(read("portraits")))
  assert(existsSync("public/faces/" + n + ".jpg"));
assert(
  h.roster.length >= 163 &&
    h.roster.length + h.variants.length >= 233 &&
    h.events.length >= 1000,
);
console.log(
  h.roster.length,
  "people",
  h.variants.length,
  "alternate paths",
  h.events.length,
  "timeline entries",
  new Set(h.events.map((e) => e.text)).size,
  "distinct passages",
  h.edges.length,
  "relationships",
  journeys.length,
  "journeys",
);
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const p = await browser.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(4500);
  await p.goto(server.resolvedUrls.local[0]);
  const click = (t) => p.getByText(t, { exact: true }).first().click();
  const visit = async (path) => {
    await p.evaluate((path) => (location.hash = path), path);
    await p.waitForFunction(() => true);
    await p.waitForTimeout(65);
  };
  await p.locator(".w1").click();
  await p.locator("h2").filter({ hasText: "Earth-838" }).waitFor();
  await visit("film/1");
  await click("Reveal once");
  await p.getByText(/Tony escapes captivity/).waitFor();
  await click("Save for later");
  await visit("saved");
  await click("Iron Man");
  assert(!(await p.locator("main").innerText()).includes("Tony escapes"));
  await click("Mark as watched");
  await p.reload();
  await p.getByText(/Tony escapes captivity/).waitFor();
  await visit("spoilers");
  await p.locator("select").selectOption("6");
  await visit("film/6");
  await p.getByText(/six stop Loki/).waitFor();
  await visit("why");
  await p.getByText(/difference between the cube/).waitFor();
  assert.equal(await p.getByText(/two Gamoras/).count(), 0);
  await visit("film/7");
  await p.getByText("Reveal once").waitFor();
  await visit("page/37");
  await click("Show original page");
  await p.locator('.sheet a[href="#page/39"]').first().click();
  await p.getByText("Loki and the Tesseract").waitFor();

  await visit("person/1");
  await p.locator(".profile .face").waitFor();
  await p.getByText("America’s star portals", { exact: false }).first().click();
  await click("Reveal explanation");
  await p.getByText(/tumble through/).waitFor();
  await visit("battles");
  await p.locator('.pin[aria-label="Wakanda"]').click();
  await p.locator("h3").filter({ hasText: "Wakanda" }).waitFor();
  await click("Reveal outcome");
  await p.getByText(/Thanos arrives from Titan/).waitFor();
  await click("Titan");
  await p.getByText("Reveal outcome").waitFor();
  await visit("search");
  await p.locator("input").fill("Loki");
  await p.locator(".people .row").filter({ hasText: /^Loki/ }).click();
  await p.getByText("Selected watch path").waitFor();
  await visit("spoilers");

  await visit("map/7");
  await p.getByText("Reveal route").waitFor();
  assert.equal(await p.locator(".routeStatus").count(), 0);
  await click("Reveal route");
  await p.locator(".flight .routeStatus", { hasText: "Unconfirmed" }).waitFor();
  await visit("map/24");
  await click("Reveal route");
  await p.getByText(/America escapes with/).waitFor();
  await p.getByLabel("Traveler", { exact: true }).selectOption("1");
  assert.equal(await p.getByText(/America escapes with/).count(), 0);
  await visit("relationships/30");
  await click("Reveal connection");
  await p.getByText("Mentor and student").waitFor();
  await click("Family only");
  await p.getByRole("button", { name: "All relationships" }).waitFor();
  await visit("timeline/35");
  await p.getByLabel("Character version").selectOption({ index: 1 });
  await click("Reveal this character’s history");
  await p.getByText(/A dropped Tesseract/).waitFor();
  await visit("spoilers");
  await click("Show all spoilers");
  await visit("map/48");
  await p
    .locator(".flight strong", { hasText: "Knowhere → Sanctuary II" })
    .waitFor();
  await click("Next");
  await p
    .locator(".flight strong", { hasText: "Sanctuary II → Vormir" })
    .waitFor();
  await p.getByLabel("Traveler", { exact: true }).selectOption("13");
  await p.locator(".flight strong", { hasText: "Earth-616 → Morag" }).waitFor();
  await click("Next");
  await p.locator(".flight strong", { hasText: "Morag → Vormir" }).waitFor();
  await visit("map/39");
  await p.locator(".flight .routeStatus", { hasText: "Unconfirmed" }).waitFor();
  await visit("film/19");
  await click("Read the full story");
  await p.getByText(/On Titan the heroes/).waitFor();
  await visit("effects/6");
  await p
    .getByText(/The scepter stays behind/)
    .first()
    .click();
  await p.getByText(/Sokovia loses a city/).waitFor();
  await visit("map/25");
  await p.locator(".space3d").waitFor();
  await p.getByText(/America and Stephen flee/).waitFor();
  await click("Next");
  await p.getByText(/Christine guides/).waitFor();

  await p.setViewportSize({ width: 375, height: 820 });
  for (const path of [
    "home",
    "map",
    "movies",
    "timeline",
    "relationships/30",
    "effects/6",
    "person/72",
    "timeline/72",
    "film/39",
    "people",
    "person/6",
    "film/28",
    "world/1",
    "page/103",
    "stones",
    "why",
    "battles",
    "search",
    "saved",
    "spoilers",
  ]) {
    await visit(path);
    assert(await p.locator("main").count(), path);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path + " overflow",
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "Atlas data, navigation, spoilers, persistence, search and mobile tests passed",
  );
} finally {
  await browser?.close();
  await server.close();
}
