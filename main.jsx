import { connections } from "./connections";

import { chapters, titleOf } from "./chapters";
import { Face, Profile } from "./Faces";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  Bookmark,
  ShieldCheck,
  ShieldOff,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Compass,
  Orbit,
  Film,
  Check,
  BookOpen,
  Users,
  GitBranch,
  Plus,
  Minus,
  Scan,
  Menu,
  X,
  Eye,
  Globe2,
  Layers,
} from "lucide-react";
import { stories, people, pages, film, worlds, chronology } from "./guide";
import { questions } from "./questions";
import { paths } from "./profiles";
import sources from "./sources.json";
import links from "./links.json";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/barlow-condensed/latin-800-italic.css";
import "@fontsource/space-grotesk/latin-700.css";
import "./style.css";

import {
  Timeline,
  Effects,
  Relationships,
  ProfileLinks,
  FilmStory,
} from "./Explore";
import { scenes, roster, variants } from "./history";
import "./expansion.css";
const Universe = React.lazy(() => import("./Universe"));
const Battles = React.lazy(() => import("./Battles"));
const nav = {
  home: "Overview",
  movies: "Movies & TV",
  people: "Characters",
  timeline: "Timeline",
  map: "Multiverse",
};
const go = (path) => (location.hash = path);
const num = (i) => String(i).padStart(2, "0");
function useStored(key, value) {
  const [v, set] = useState(
    () => JSON.parse(localStorage.getItem(key)) ?? value,
  );
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [v]);
  return [v, set];
}
const toggle = (list, id) =>
  list.includes(id) ? list.filter((i) => i !== id) : [...list, id];
function Logo() {
  return (
    <button
      className="brand"
      onClick={() => go("home")}
      aria-label="Avengers Atlas home"
    >
      <svg width="46" height="49" viewBox="0 0 52 54" fill="currentColor">
        <circle
          cx="26"
          cy="29"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="78 7 36 5"
          transform="rotate(85 26 29)"
        />
        <path
          fillRule="evenodd"
          d="M1 53 29 1H39V26L31 20V13L23 29H31V24L42 32L31 40V36H19L10 53Z"
        />
        <path d="M32 41 39 36V45H32Z" />
      </svg>
      <span>
        AVENGERS <b>ATLAS</b>
      </span>
    </button>
  );
}
function Map({ full = false }) {
  const [zoom, z] = useState(1);
  const [world, w] = useState(0);
  return (
    <section className={full ? "hero full" : "hero"}>
      <div className="sky">
        <div className="space" style={{ transform: "scale(" + zoom + ")" }}>
          <svg
            className="orbits"
            viewBox="0 0 900 600"
            fill="none"
            stroke="currentColor"
          >
            <ellipse
              cx="450"
              cy="300"
              rx="320"
              ry="178"
              transform="rotate(-23 450 300)"
              strokeDasharray="4 5"
            />
            <ellipse
              cx="450"
              cy="300"
              rx="391"
              ry="199"
              transform="rotate(17 450 300)"
              opacity=".5"
            />
            <ellipse
              cx="450"
              cy="300"
              rx="383"
              ry="192"
              transform="rotate(17 450 300)"
              opacity=".4"
              strokeDasharray="2 7"
            />
            <path
              d="M0 495 Q250 310 450 300 T900 60"
              opacity=".45"
              strokeDasharray="3 7"
            />
            {[
              [157, 397],
              [220, 96],
              [679, 205],
              [753, 487],
              [609, 434],
              [311, 482],
              [554, 125],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="3" fill="#b9f5ff" />
            ))}
          </svg>
          {worlds.map(([name], i) => (
            <button
              key={name}
              className={"world w" + i + (world === i ? " selected" : "")}
              onClick={() => (full ? w(i) : go("world/" + i))}
            >
              <i />
              <span>{name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="copy">
        {full ? (
          <>
            <div className="tag">Multiverse explorer</div>
            <h1>{worlds[world][0]}</h1>
            <p>{worlds[world][1]}</p>
            <button className="primary" onClick={() => go("world/" + world)}>
              Explore world <ArrowRight />
            </button>
          </>
        ) : (
          <>
            <div className="tag">Marvel Cinematic Universe</div>
            <h1>
              Multiverse
              <br />
              <em>Atlas</em>
            </h1>
            <p>
              Follow a hero across timelines, trace a battle’s aftermath or
              explore the worlds of the Avengers in 3D.
            </p>
            <div className="buttons">
              <button className="primary" onClick={() => go("map")}>
                <Compass />
                Explore multiverse
              </button>
              <button className="secondary" onClick={() => go("movies")}>
                <Film />
                Watch guide
              </button>
            </div>
          </>
        )}
      </div>
      <div className="zoom">
        <button
          aria-label="Zoom out"
          onClick={() => z(Math.max(0.75, zoom - 0.125))}
        >
          <Minus />
        </button>
        <button aria-label="Reset zoom" onClick={() => z(1)}>
          <Scan />
        </button>
        <button
          aria-label="Zoom in"
          onClick={() => z(Math.min(1.375, zoom + 0.125))}
        >
          <Plus />
        </button>
      </div>
    </section>
  );
}
function App() {
  const [path, route] = useState(location.hash.slice(1) || "home");
  const [view, arg] = path.split("/"),
    id = Number(arg);
  const [all, setAll] = useStored("all", false),
    [seen, watch] = useStored("seen", []),
    [saved, save] = useStored("saved", []);
  const [query, q] = useState(""),
    [filter, f] = useState("Release order"),
    [menu, m] = useState(false);
  const [allow, a] = useState(false);
  const rail = useRef();
  useEffect(() => {
    function change() {
      route(location.hash.slice(1) || "home");
      a(false);
      m(false);
      q("");
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const safe = (i) => all || seen.includes(i);
  const match = (t) => t.toLowerCase().includes(query.trim().toLowerCase());
  const mark = (i) => watch(toggle(seen, i));
  const active =
    {
      film: "movies",
      world: "map",
      person: "people",
      effects: "timeline",
      relationships: "people",
    }[view] || view;
  function saveButton(i) {
    return (
      <button
        aria-label={
          (saved.includes(i) ? "Remove bookmark for " : "Bookmark ") +
          film(i).title
        }
        className="save"
        title={saved.includes(i) ? "Remove bookmark" : "Bookmark"}
        onClick={() => save(toggle(saved, i))}
      >
        <Bookmark fill={saved.includes(i) ? "currentColor" : "none"} />
      </button>
    );
  }
  function cover(s) {
    if (s.id === 51) return <span className="wordmark">WONDER MAN</span>;
    return (
      <img
        className={s.id >= 40 && !(s.id >= 59 && s.id <= 61) ? "tv" : ""}
        alt=""
        src={"/" + s.id + ".jpg"}
        loading="lazy"
        onError={(e) => (e.target.src = "/earth.png")}
      />
    );
  }
  function cards(list, slide = false) {
    return list.length ? (
      <div className={slide ? "rail" : "grid"} ref={slide ? rail : null}>
        {list.map((s) => (
          <article key={s.id}>
            <button className="card" onClick={() => go("film/" + s.id)}>
              <div className="poster">
                {cover(s)}
                {seen.includes(s.id) && (
                  <i>
                    <Check />
                  </i>
                )}
              </div>
              <strong>{s.title}</strong>
              <small>
                {s.year} &nbsp; • &nbsp;{" "}
                {s.phase ? "Phase " + s.phase : "TV & specials"}
              </small>
            </button>
            {saveButton(s.id)}
          </article>
        ))}
      </div>
    ) : (
      <p>
        No titles here yet. <a href="#movies">Browse the guide</a>
      </p>
    );
  }
  function row(text, path, label, icon) {
    return (
      <button key={path} className="row" onClick={() => go(path)}>
        {icon}
        <span>
          {text}
          {label && <small>{label}</small>}
        </span>
        <ChevronRight />
      </button>
    );
  }
  const related = (ids) =>
    ids.map((i) => row(film(i).title, "film/" + i, film(i).year, <Film />));
  const refs = (ns, person) =>
    ns.map((n) => {
      const chapter = chapters[n];
      return row(
        titleOf(n),
        chapter
          ? "chapter/" + n + (person != null ? "/" + person : "")
          : "page/" + n,
        ((person === 1 || safe(chapter?.film)) &&
          connections[person]?.[people[person]?.refs.indexOf(n)]) ||
          (person != null && chapter && film(chapter.film)
            ? film(chapter.film).title + " · " + chapter.summary
            : chapter?.summary) ||
          "Original Atlas · illustrated reference",
        <BookOpen />,
      );
    });
  const peopleList = (list) => (
    <div className="people">
      {list.map((p) =>
        row(
          p.name,
          "person/" + people.indexOf(p),
          all ? p.note : paths[people.indexOf(p)].bio,
          <Face id={people.indexOf(p)} />,
        ),
      )}
    </div>
  );
  const field = (placeholder) => (
    <input
      autoFocus
      type="search"
      placeholder={placeholder}
      aria-label={placeholder}
      value={query}
      onChange={(e) => q(e.target.value)}
    />
  );
  function heading(title, sub = "Avengers Atlas") {
    return (
      <>
        <div className="tag">{sub}</div>
        <h2>{title}</h2>
      </>
    );
  }
  const prev = (i) =>
    stories.filter(
      (t) =>
        (t.next.includes(i) && !(i === 42 && t.id === 31)) ||
        {
          40: [11, 19, 22],
          41: [9, 13, 22],
          43: [6, 22, 24],
          44: [40],
          45: [11, 40, 44],
          47: [21],
          49: [21],
          50: [30],
          61: [29],
          32: [61],
        }[i]?.includes(t.id),
    );
  function answers(items) {
    return items.map(([n, title, answer]) => (
      <details className="answer" key={title}>
        <summary>{title}</summary>
        <p>{answer}</p>
        <a href={"#film/" + n}>
          {film(n).title}
          <ArrowRight />
        </a>
      </details>
    ));
  }
  function detail(s) {
    const before = prev(s.id);
    const cast = people.filter(
      (p, j) =>
        paths[j].ids.includes(s.id) ||
        scenes[s.id - 1]?.acts.some((a) => a.cast.includes(j)),
    );
    return (
      <div className="detail">
        <aside>
          {cover(s)}
          <button className="primary" onClick={() => mark(id)}>
            {seen.includes(id) ? (
              <>
                <Check />
                Watched
              </>
            ) : (
              <>
                <Eye />
                Mark as watched
              </>
            )}
          </button>
          <button className="secondary" onClick={() => save(toggle(saved, id))}>
            <Bookmark />
            {saved.includes(id) ? "Remove bookmark" : "Save for later"}
          </button>
        </aside>
        <div>
          {heading(
            s.title,
            s.year +
              "   /   " +
              (s.phase ? "Phase " + s.phase : "TV & specials"),
          )}
          {s.intro && <p className="lead">{s.intro}</p>}
          {before.length > 0 && (
            <>
              <h3>Before you watch</h3>
              {before.map((b) =>
                row(
                  b.title,
                  "film/" + b.id,
                  safe(b.id) ? b.impact : b.year,
                  <Film />,
                ),
              )}
            </>
          )}
          {safe(id) || allow ? (
            <>
              <h3>What happened</h3>
              <p>
                {s.summary.replace(
                  " The 2026 Encore adds a bridge to Doom.",
                  "",
                )}
              </p>
              <FilmStory id={s.id} />
              {s.impact && (
                <>
                  <h3>Why it matters</h3>
                  <p>{s.impact}</p>
                </>
              )}
            </>
          ) : (
            <div className="lock">
              <ShieldCheck /> Recap and ending hidden
              <button className="secondary" onClick={() => a(true)}>
                Reveal once
              </button>
            </div>
          )}
          {(safe(id) || allow) && answers(questions.filter(([i]) => i === id))}
          {s.next.length > 0 && (
            <>
              <h3>Follow the story</h3>
              {related(s.next)}
            </>
          )}
          {id < 39 && (
            <button className="next" onClick={() => go("film/" + (id + 1))}>
              Next in release order · {film(id + 1).title}
              <ArrowRight />
            </button>
          )}
          <h3>Deep dive</h3>
          {refs(s.refs)}
          {(safe(id) || allow) && cast.length > 0 && (
            <>
              <h3>Character index</h3>
              {peopleList(cast)}
            </>
          )}
          <p className="credit">
            Avengers Atlas · p. {s.page} ·{" "}
            <a href={"#page/" + s.page}>Original watchlist</a>
          </p>
        </div>
      </div>
    );
  }
  function chapter() {
    const c = chapters[id],
      owner = people[Number(path.split("/")[2])];
    const cast = people.filter((p) => p.refs.includes(id));
    const titles = stories.filter(
      (s) => s.refs.includes(id) || s.id === c.film,
    );
    const visible = allow || all || !!(c.film && safe(c.film));
    const other = owner?.refs.filter((n) => n !== id);
    return (
      <section className="chapter">
        {heading(
          c.title,
          owner ? owner.name + " · Story guide" : "Story guide",
        )}
        <p className="lead">{c.summary}</p>
        {visible ? (
          <div className="explanation">
            <h3>{c.film ? film(c.film).title : "Inside the story"}</h3>
            <p>{c.story}</p>
          </div>
        ) : (
          <div className="lock">
            <ShieldCheck />{" "}
            {c.film
              ? "Spoilers for " + film(c.film).title
              : "Includes story spoilers"}
            <button className="secondary" onClick={() => a(true)}>
              Reveal explanation
            </button>
          </div>
        )}
        {other?.length > 0 && (
          <>
            <h3>More about {owner.name}</h3>
            {refs(other, people.indexOf(owner))}
          </>
        )}
        {titles.length > 0 && (
          <>
            <h3>Related movies and shows</h3>
            {related(titles.map((t) => t.id))}
          </>
        )}
        {visible && cast.length > 0 && (
          <>
            <h3>Connected characters</h3>
            {peopleList(cast)}
          </>
        )}
        <h3>Original illustration</h3>
        {row(
          "View the Atlas diagram",
          "page/" + id,
          "Page " + id + " · May include later events",
          <BookOpen />,
        )}
      </section>
    );
  }
  function reader() {
    if (!all && !allow)
      return (
        <>
          {heading(titleOf(id), "Original Atlas · Illustrated reference")}
          <p>
            This illustration can reveal events from later films and shows,
            including Doomsday.
          </p>
          <button className="primary" onClick={() => a(true)}>
            Show original page <Eye />
          </button>
        </>
      );
    return (
      <div className="reader">
        {heading(titleOf(id), "Original Atlas")}
        <div className="line">
          <button disabled={id <= 1} onClick={() => go("page/" + (id - 1))}>
            <ChevronLeft />
            Previous
          </button>
          <select value={id} onChange={(e) => go("page/" + e.target.value)}>
            {Object.keys(links).map((n) => (
              <option key={n} value={n}>
                Page {n} / 108
              </option>
            ))}
          </select>
          <button disabled={id >= 108} onClick={() => go("page/" + (id + 1))}>
            Next
            <ChevronRight />
          </button>
        </div>
        <div className="sheet">
          <img
            src={"/pages/" + id + ".jpg"}
            alt={pages[id]?.title || "Atlas page " + id}
          />
          {[...links[id], ...sources[id]].map(([to, x, y, r, b], i) => (
            <a
              aria-label={typeof to === "number" ? "Page " + to : to}
              key={i}
              href={typeof to === "number" ? "#page/" + to : to}
              target={typeof to === "number" ? undefined : "_blank"}
              rel="noopener noreferrer"
              style={{
                left: x / 4.4 + "%",
                top: y / 7 + "%",
                width: (r - x) / 4.4 + "%",
                height: (b - y) / 7 + "%",
              }}
            />
          ))}
        </div>
        <details>
          <summary>Read as text</summary>
          {pages[id]?.intro}
          <p>{pages[id]?.body.join(" ")}</p>
        </details>
      </div>
    );
  }
  const scroll = (dir) =>
    rail.current.scrollBy({
      left: dir * rail.current.clientWidth * 0.85,
      behavior: "smooth",
    });
  const results = stories.filter(
    (s) =>
      match(s.title) ||
      (safe(s.id) &&
        (match(s.summary) ||
          scenes[s.id - 1]?.acts.some((a) => match(a.text)))),
  );
  const persons = people.filter(
    (p) =>
      match(p.name) ||
      (p.actor && match(p.actor)) ||
      match(paths[people.indexOf(p)].bio) ||
      (all && match(p.note)),
  );
  const order =
    filter === "Story order"
      ? chronology.map(film)
      : filter === "TV & specials"
        ? stories.slice(39)
        : filter === "Essentials"
          ? [1, 4, 5, 6, 9, 10, 11, 13, 14, 17, 19, 22, 42, 28, 34, 37, 39].map(
              film,
            )
          : stories.slice(0, 39);
  function body() {
    switch (view) {
      case "home":
        return (
          <>
            <Map />
            <section className="shelf">
              <div className="line">
                <h3>
                  <Film />
                  Movies & TV
                </h3>
                <div className="tools">
                  <a href="#movies">
                    View all <ArrowRight />
                  </a>
                  <button
                    aria-label="Previous movies"
                    onClick={() => scroll(-1)}
                  >
                    <ChevronLeft />
                  </button>
                  <button aria-label="Next movies" onClick={() => scroll(1)}>
                    <ChevronRight />
                  </button>
                </div>
              </div>
              {cards(stories, true)}
              <h3>
                <Layers />
                Explore the Atlas
              </h3>
              <div className="people">
                {row(
                  "Character index",
                  "people",
                  "Heroes, villains and variants",
                  <Users />,
                )}
                {row(
                  "Timeline",
                  "timeline",
                  "Compare character histories and variants",
                  <GitBranch />,
                )}
                {row(
                  "Relationships",
                  "relationships/30",
                  "Explore allies, families and rivals",
                  <Users />,
                )}
                {row(
                  "Butterfly effect",
                  "effects/6",
                  "Follow a decision across stories",
                  <GitBranch />,
                )}
                {row(
                  "Infinity Stones",
                  "stones",
                  "Trace the six Stones",
                  <Orbit />,
                )}
                {row(
                  "Story questions",
                  "why",
                  "Portals, time travel and endings explained",
                  <Search />,
                )}
                {row(
                  "Battle maps",
                  "battles",
                  "New York, Sokovia, Wakanda and beyond",
                  <Scan />,
                )}
                {row(
                  "Original Atlas",
                  "page/2",
                  "108 interactive pages",
                  <BookOpen />,
                )}
              </div>
            </section>
          </>
        );
      case "map":
        return (
          <React.Suspense fallback={<p>Loading worlds…</p>}>
            <Universe id={id} safe={safe} />
          </React.Suspense>
        );
      case "world": {
        const [name, info, ids, ns] = worlds[id];
        return (
          <>
            {heading(name, "Multiverse")}
            <a className="next" href={"#map/" + [0, 25, 40, 35][id]}>
              Open 3D explorer <ArrowRight />
            </a>
            <p>{info}</p>
            <h3>Watch guide</h3>
            {related(ids)}
            <h3>Travel maps</h3>
            {refs(ns)}
            <h3>Other worlds</h3>
            {worlds.map(
              ([title], i) =>
                i !== id && row(title, "world/" + i, null, <Globe2 />),
            )}
          </>
        );
      }
      case "film":
        return detail(film(id));
      case "chapter":
        return chapter();
      case "page":
        return reader();
      case "movies":
        return (
          <>
            {heading("Movies & TV", "Watch guide")}
            <div className="tabs">
              {[
                "Release order",
                "Story order",
                "Essentials",
                "TV & specials",
              ].map((t) => (
                <button
                  className={filter === t ? "current" : ""}
                  key={t}
                  onClick={() => f(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <p>
              {
                {
                  "Release order":
                    "All 39 films, starting with Iron Man. Best for a first watch.",
                  "Story order":
                    "Approximate order of the main events. Stories overlap and credits scenes can jump ahead.",
                  Essentials:
                    "A shorter path from the original team to the multiverse.",
                  "TV & specials":
                    "Selected series, shorts and specials grouped as they appear in the Atlas.",
                }[filter]
              }
            </p>
            {cards(order)}
          </>
        );
      case "people":
        return (
          <>
            {heading(
              "Characters",
              roster.length +
                " characters · " +
                variants.length +
                " alternate paths",
            )}
            <div className="chips">
              <a href="#relationships/30">Relationships</a>
              <a href="#timeline/35">Timelines and variants</a>
            </div>
            {field("Find a character or alias")}
            {peopleList(persons)}
            {!persons.length && <p>No matching characters.</p>}
          </>
        );
      case "person": {
        const p = people[id],
          neighbors = people.filter(
            (t) => t !== p && p.refs.some((n) => t.refs.includes(n)),
          );
        const titles = paths[id].ids.map(film);
        return (
          <>
            <Profile id={id} />
            {id !== 21 && <ProfileLinks id={id} />}
            {p.event && (
              <>
                {safe(p.ids[0]) || allow ? (
                  <p className="explanation">{p.event}</p>
                ) : (
                  <button className="secondary" onClick={() => a(true)}>
                    Reveal first milestone
                  </button>
                )}
              </>
            )}{" "}
            {p.refs.length > 0 && <h3>{p.name} in the story</h3>}
            {refs(p.refs, id)}
            {titles.length > 0 && (
              <>
                <h3>Selected watch path</h3>
                {cards(titles)}
              </>
            )}
            {all && neighbors.length > 0 && (
              <>
                <h3>In the same chapters</h3>
                {peopleList(neighbors)}
              </>
            )}
          </>
        );
      }
      case "battles":
        return (
          <React.Suspense fallback={<p>Loading battle map…</p>}>
            <Battles
              initial={id}
              peopleList={peopleList}
              people={people}
              safe={safe}
            />
          </React.Suspense>
        );
      case "why":
        return (
          <>
            {heading("Story questions", "Explained")}
            {field("Find an explanation")}
            <p>
              Questions and answers unlock with each watched title.{" "}
              <a href="#spoilers">Choose watched titles</a>
            </p>
            {answers(
              questions.filter(
                ([i, t, b]) => safe(i) && (match(t) || match(b)),
              ),
            )}
            {!all && <h3>Still hidden</h3>}
            {related(
              [...new Set(questions.map(([i]) => i))].filter(
                (i) => !safe(i) && match(film(i).title),
              ),
            )}
          </>
        );
      case "stones":
        return (
          <>
            {heading("Infinity Stones")}
            <p>
              Each Stone governs one aspect of existence. Open the original maps
              for the powers and full travel routes.
            </p>
            {["Power", "Space", "Reality", "Soul", "Time", "Mind"].map(
              (t, i) => (
                <div className="stone" key={t}>
                  <b
                    style={{
                      color: [
                        "#d796fc",
                        "#67befb",
                        "#ff7777",
                        "#ffa155",
                        "#75e499",
                        "#ffde67",
                      ][i],
                    }}
                  >
                    ◆ {t}
                  </b>
                  {safe(19)
                    ? pages[23].body.slice(5 * i + 1, 5 * i + 5).join(" → ")
                    : "Route hidden until Infinity War"}
                </div>
              ),
            )}
            {refs([22, 23, 30, 33])}
          </>
        );
      case "timeline":
        return <Timeline id={id} safe={safe} />;
      case "effects":
        return <Effects id={id} safe={safe} />;
      case "relationships":
        return <Relationships id={id} safe={safe} />;
      case "saved":
        return (
          <>
            {heading("Bookmarks")}
            {cards(saved.map(film))}
          </>
        );
      case "search":
        return (
          <>
            {heading("Search")}
            {field("Find movies, series, characters or unlocked answers")}
            {query.trim() && (
              <>
                {answers(
                  questions.filter(
                    ([i, t, b]) => safe(i) && (match(t) || match(b)),
                  ),
                )}
                {peopleList(persons)}
                {results.length > 0 && cards(results)}
                {!results.length &&
                  !persons.length &&
                  !questions.some(
                    ([i, t, b]) => safe(i) && (match(t) || match(b)),
                  ) && <p>No matches. Try a title or character name.</p>}
              </>
            )}
          </>
        );
      case "spoilers":
        return (
          <>
            {heading("Spoiler settings")}
            <p>
              Your choices stay on this device. Recaps are hidden until you mark
              a title watched. Original Atlas pages have a separate warning
              because they span multiple titles.
            </p>
            <button className="primary" onClick={() => setAll(!all)}>
              {all ? "Turn protection on" : "Show all spoilers"}
            </button>
            <h3>Watched through</h3>
            <p>
              Select the last movie you’ve seen in release order. This replaces
              your movie selections and keeps your TV choices.
            </p>
            <select
              aria-label="Watched through"
              value={
                stories.slice(0, 39).findIndex((s) => !seen.includes(s.id)) ===
                -1
                  ? 39
                  : stories.slice(0, 39).findIndex((s) => !seen.includes(s.id))
              }
              onChange={(e) => {
                watch([
                  ...seen.filter((i) => i > 39),
                  ...stories.slice(0, Number(e.target.value)).map((s) => s.id),
                ]);
                setAll(false);
              }}
            >
              <option value={0}>No movies yet</option>
              {stories.slice(0, 39).map((s) => (
                <option key={s.id} value={s.id}>
                  {num(s.id)} · {s.title}
                </option>
              ))}
            </select>
            <h3>Individual titles · {seen.length} watched</h3>
            {stories.map((s) => (
              <button
                key={s.id}
                className="row"
                onClick={() => {
                  mark(s.id);
                  setAll(false);
                }}
              >
                {seen.includes(s.id) ? <Check /> : <Plus />}
                {s.title}
              </button>
            ))}
          </>
        );
      default:
        return <a href="#home">Return to overview</a>;
    }
  }
  const invalid = {
    chapter: !chapters[id],
    page: !links[id],
    person: !people[id],
    film: !film(id),
    world: !worlds[id],
  }[view];
  const main = view === "home";
  return (
    <>
      <header>
        <Logo />
        <nav className={menu ? "open" : ""}>
          {Object.entries(nav).map(([k, t]) => (
            <button
              key={k}
              className={active === k ? "active" : ""}
              onClick={() => {
                m(false);
                go(k);
              }}
            >
              {t}
            </button>
          ))}
        </nav>
        <div className="actions">
          <button title="Search" onClick={() => go("search")}>
            <Search />
          </button>
          <button title="Bookmarks" onClick={() => go("saved")}>
            <Bookmark />
          </button>
          <button
            className="shield"
            title="Spoiler settings"
            onClick={() => go("spoilers")}
          >
            {all ? <ShieldOff /> : <ShieldCheck />}
            <span>{all ? "Spoilers on" : "Spoiler safe"}</span>
          </button>
          <button className="menu" aria-label="Menu" onClick={() => m(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main className={main ? "" : "content"} key={path}>
        {!main && (
          <button
            className="back"
            onClick={() => (history.state?.atlas ? history.back() : go("home"))}
          >
            <ArrowLeft /> Back
          </button>
        )}
        {invalid ? <a href="#home">Return to overview</a> : body()}
      </main>
      <footer>
        Avengers Atlas · A fan-made guide to the MCU{" "}
        <a href="#page/103">Sources & scope</a>
        <a href="#spoilers">Spoiler settings</a>
      </footer>
    </>
  );
}
window.addEventListener("hashchange", () => {
  if (!history.state) history.replaceState({ atlas: true }, "");
});
createRoot(document.getElementById("root")).render(<App />);
import "./explore.css";
