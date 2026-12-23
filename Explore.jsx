import { lens } from "./lens";
import React, { useState } from "react";
import { GitBranch, Users, ArrowRight, Orbit, Lock } from "lucide-react";
import { people, film, stories } from "./guide";
import { Face } from "./Faces";
import {
  identity,
  network,
  events,
  scenes,
  variants,
  roster,
  orderBy,
  family,
} from "./history";
import { travelOrder } from "./journeys";
const pick = (i) => people[i].name;
const sorted = roster.slice().sort((a, b) => pick(a).localeCompare(pick(b)));
function Picker({ id, choose, label = "Choose a character" }) {
  return (
    <select
      aria-label={label}
      value={id}
      onChange={(e) => choose(+e.target.value)}
    >
      {sorted.map((i) => (
        <option value={i} key={i}>
          {pick(i)}
        </option>
      ))}
    </select>
  );
}
export function FilmStory({ id }) {
  const [long, toggle] = useState(false);
  const story = scenes[id - 1];
  if (!story) return null;
  const map = travelOrder.find((j) => j.work === id);
  return (
    <div className="story">
      <button
        className="secondary"
        aria-expanded={long}
        onClick={() => toggle(!long)}
      >
        {long ? "Close story" : "Read the full story"} <ArrowRight />
      </button>
      {long && (
        <>
          {id >= 38 && (
            <p>
              Based on the illustrated Avengers Atlas. Some events and their
              order remain unverified.
            </p>
          )}
          <section className="beat">
            <small>What drives the conflict</small>
            <p>{lens[id - 1][0]}</p>
          </section>
          {story.acts.map((a, i) => (
            <section className="beat" key={i}>
              <small>
                {i === 0
                  ? "The setup"
                  : i === story.acts.length - 1
                    ? "Ending explained"
                    : "Turning point " + i}
              </small>
              <p>{a.text}</p>
              <div className="chips">
                {a.cast.map((j) => (
                  <a href={"#person/" + j} key={j}>
                    <Face id={j} />
                    {pick(j)}
                  </a>
                ))}
              </div>
            </section>
          ))}
          <section className="beat">
            <small>End credits</small>
            <p>{story.credits}</p>
          </section>
          <section className="beat">
            <small>Look closer</small>
            <p>{lens[id - 1][1]}</p>
          </section>
          {id === 19 && (
            <>
              <h3>Thanos’s route</h3>
              <p>
                Xandar · Power → Refugee ship · Space → Knowhere · Reality →
                Vormir · Soul → Titan · Time → Wakanda · Mind
              </p>
            </>
          )}
          <div className="chips">
            {map && <a href={"#map/" + map.index}>Travel map</a>}
            {[6, 11, 13, 19, 22, 39].includes(id) && (
              <a href={"#battles/" + id}>Battle map</a>
            )}
            <a href={"#effects/" + id}>Follow the consequences</a>
          </div>
        </>
      )}
    </div>
  );
}
export function ProfileLinks({ id }) {
  const i = identity(id);
  const route = travelOrder.find((j) => j.ids.includes(i));
  return (
    <div className="chips">
      <a href={"#timeline/" + i}>
        <GitBranch />
        Personal timeline
      </a>
      <a href={"#relationships/" + i}>
        <Users />
        {network(i).length} connections
      </a>
      {route && (
        <a href={"#map/" + route.index}>
          <Orbit />
          Travel routes
        </a>
      )}
    </div>
  );
}
const causes = [
  [
    1,
    3,
    "Tony goes public",
    "Governments want access to the armor and Ivan Vanko wants the world to question who invented it.",
  ],
  [
    1,
    6,
    "Fury makes contact",
    "Tony knows about the Initiative before Coulson asks him to study the missing cube.",
  ],
  [
    2,
    35,
    "A blood sample escapes",
    "Sterns survives contamination and uses his altered intelligence against Ross.",
  ],
  [
    3,
    6,
    "Natasha reports to Fury",
    "The Avengers already have an assessment of Tony’s ability to work on a team.",
  ],
  [
    4,
    6,
    "Loki falls from the bridge",
    "He finds new allies and returns with a very different claim to power.",
  ],
  [
    5,
    9,
    "Bucky falls from the train",
    "Steve thinks his friend is dead. HYDRA has other plans for the survivor.",
  ],
  [
    5,
    6,
    "Howard recovers the Tesseract",
    "The cube eventually powers the project that opens a door for Loki.",
  ],
  [
    8,
    19,
    "The Aether leaves Asgard",
    "The Collector now holds the Reality Stone on Knowhere, giving Thanos a destination.",
  ],
  [
    9,
    13,
    "Steve sees the Winter Soldier’s face",
    "Protecting Bucky becomes personal once Steve understands who he is.",
  ],
  [
    10,
    19,
    "Xandar takes custody of the Orb",
    "Thanos targets Xandar to obtain Power before reaching the Asgardians.",
  ],
  [
    12,
    20,
    "Scott escapes the Quantum Realm",
    "His survival gives Hank and Hope reason to attempt a rescue.",
  ],
  [
    14,
    19,
    "Stephen guards the Eye",
    "Thanos sends Maw to Earth for the Time Stone.",
  ],
  [
    15,
    19,
    "Nebula and Gamora reconcile",
    "Thanos exploits their bond to find the Soul Stone.",
  ],
  [
    16,
    19,
    "Peter turns down a place on the team",
    "Tony still has the Iron Spider suit when Peter needs help breathing above Earth.",
  ],
  [
    17,
    19,
    "Loki takes the cube",
    "The departing refugee ship carries the Space Stone into Thanos’s path.",
  ],
  [
    18,
    19,
    "Wakanda opens its doors",
    "Steve brings Vision to Shuri in the hope of removing the Mind Stone safely.",
  ],
  [
    21,
    22,
    "Fury keeps a pager",
    "Carol answers the call and the survivors gain an ally who can travel through space.",
  ],
  [
    24,
    43,
    "Val gives Yelena a name",
    "Yelena goes to New York looking for Clint.",
  ],
  [
    26,
    35,
    "Tiamut emerges",
    "The remains become the focus of an international dispute over adamantium.",
  ],
  [
    28,
    39,
    "The Illuminati explain incursions",
    "Collisions move from an example in Stephen’s journey to the crisis described in the Atlas.",
  ],
  [
    29,
    39,
    "Thor takes responsibility for Love",
    "His promise to come back matters when he searches for Loki.",
  ],
  [
    30,
    50,
    "Riri returns to Chicago",
    "Her experience with Wakandan technology informs her next attempts at armor.",
  ],
  [
    33,
    39,
    "Monica stays on the other side",
    "The Atlas next places her among Doom’s captives. Her journey there remains unclear.",
  ],
  [
    35,
    36,
    "Sam sees a need for allies",
    "Val claims the Avengers name for another group, setting up a dispute over the team.",
  ],
  [
    36,
    39,
    "Two groups claim the name",
    "The crisis requires both teams to find a way to cooperate.",
  ],

  [
    6,
    7,
    "Tony flies through the portal",
    "He keeps building suits because he cannot shake the memory of what was on the other side.",
  ],
  [
    6,
    11,
    "The scepter stays behind",
    "HYDRA studies it. Recovering it gives Tony and Bruce the technology they try to turn into a defense system.",
  ],
  [
    6,
    16,
    "The city needs rebuilding",
    "Toomes loses his cleanup contract. Salvaged weapons become a way to support his crew.",
  ],
  [
    6,
    43,
    "Kate watches the battle",
    "Seeing Clint protect civilians inspires her to take up archery.",
  ],
  [
    7,
    11,
    "The fear survives the suits",
    "Destroying armor does not settle Tony’s fear of an invasion. He wants an automated defense.",
  ],
  [
    11,
    13,
    "Sokovia loses a city",
    "The Accords seek to regulate the team. Zemo has a private reason to dismantle it.",
  ],
  [
    11,
    40,
    "Wanda loses Pietro",
    "Her brother’s death becomes part of the grief she brings to Westview.",
  ],
  [
    13,
    18,
    "The Vienna attack",
    "A son who sought revenge must return to rule a nation.",
  ],
  [
    13,
    19,
    "Steve leaves Tony a phone",
    "The team is scattered. Tony hesitates when he needs Steve’s help most. Their division is only one factor in what follows.",
  ],
  [
    13,
    24,
    "Natasha lets Steve go",
    "Ross pursues Natasha, who must operate without the Avengers.",
  ],
  [
    19,
    20,
    "The Snap reaches San Francisco",
    "The only people who can pull Scott back disappear.",
  ],
  [
    19,
    22,
    "Strange saves Tony",
    "Tony lives long enough to solve the navigation problem and make a final choice.",
  ],
  [
    20,
    22,
    "Scott comes back",
    "The difference between his clock and Cassie’s gives the team a new approach.",
  ],
  [
    22,
    42,
    "The cube slips away",
    "An earlier Loki escapes and the TVA finds him.",
  ],
  [
    22,
    41,
    "Steve chooses Sam",
    "Sam has to work out what carrying the shield means.",
  ],
  [
    22,
    23,
    "Peter loses a mentor",
    "Peter looks to Beck for guidance and trusts him with Tony’s drones.",
  ],
  [
    23,
    27,
    "Peter’s secret becomes public",
    "Trying to protect his friends, Peter asks Stephen for a spell.",
  ],
  [
    40,
    28,
    "Westview disappears",
    "Wanda searches for a world where the twins live.",
  ],
  [
    27,
    38,
    "A spell protects the city",
    "Peter returns to New York with friendships that only he remembers.",
  ],
  [
    42,
    34,
    "The TVA changes course",
    "Wade encounters an agent who refuses to wait for a timeline to fade naturally.",
  ],
  [
    37,
    39,
    "A visitor seeks Franklin",
    "The Atlas connects the family’s visitor to the conflict over Earth-828.",
  ],
];
export function Effects({ id, safe }) {
  const [path, set] = useState([film(id) ? id : 6]);
  const now = path.at(-1),
    s = film(now);
  const outgoing = causes.filter(([from]) => from === now);
  return (
    <div className="gold">
      <div className="tag">Butterfly effect</div>
      <h2>What changed?</h2>
      <p>
        Pick a starting point. Follow one consequence or return to a previous
        choice to try another path.
      </p>
      <select
        aria-label="Starting title"
        value={now}
        onChange={(e) => set([+e.target.value])}
      >
        {stories.map((f) => (
          <option key={f.id} value={f.id}>
            {f.title}
          </option>
        ))}
      </select>
      <div className="chips">
        {path.map((i, k) => (
          <button key={k} onClick={() => set(path.slice(0, k + 1))}>
            {k + 1} · {film(i).title}
          </button>
        ))}
      </div>
      <div className="cause">
        <img src={"/" + (now === 51 ? "earth.png" : now + ".jpg")} alt="" />
        <div>
          <h3>{s.title}</h3>
          <p>
            {safe(now)
              ? s.impact || s.summary
              : "This consequence is hidden until you mark the title watched."}
          </p>
          <a href={"#film/" + now}>
            Open watch guide <ArrowRight />
          </a>
        </div>
      </div>
      <h3>{outgoing.length ? "Choose a consequence" : "Related stories"}</h3>
      {outgoing.map(([, to, label, text]) => (
        <button className="row" key={to} onClick={() => set([...path, to])}>
          <GitBranch />
          <span>
            {safe(now) ? label : "Follow this thread"} → {film(to).title}
            <small>
              {safe(now) && safe(to) ? text : "Story details protected"}
            </small>
          </span>
        </button>
      ))}
      {!outgoing.length &&
        (s.next.length ? (
          s.next.map((i) => (
            <a key={i} className="row" href={"#effects/" + i}>
              {film(i).title}
              <ArrowRight />
            </a>
          ))
        ) : (
          <p>This is the end of this path.</p>
        ))}
    </div>
  );
}
export function Timeline({ id, safe }) {
  const [selected, set] = useState(
      roster.includes(identity(id)) ? identity(id) : 35,
    ),
    [personal, sort] = useState(true),
    [branch, version] = useState(""),
    [one, show] = useState(false);
  const choose = (n) => {
    set(n);
    version("");
    show(false);
  };
  const options = variants.filter((b) => b.id === selected),
    items = orderBy(
      events.filter(
        (e) => e.id === selected && (e.branch?.name || "") === branch,
      ),
      personal,
    );
  return (
    <div className="gold">
      <div className="tag">Timeline explorer</div>
      <h2>Personal timelines</h2>
      <div className="chips">
        <a href="#effects/6">
          Butterfly effect <GitBranch />
        </a>
        <a href={"#relationships/" + selected}>
          Relationship map <Users />
        </a>
        <a href="#battles">Battle maps</a>
      </div>
      <div className="picker">
        <a href={"#person/" + selected}>
          <Face id={selected} />
        </a>
        <Picker id={selected} choose={choose} />
        {options.length > 0 && (
          <select
            aria-label="Character version"
            value={branch}
            onChange={(e) => version(e.target.value)}
          >
            <option value="">Combined history</option>
            {options.map((b, i) => (
              <option key={i} value={b.name}>
                {one || safe(b.work)
                  ? b.name
                  : "Alternate path " + (i + 1) + " · " + film(b.work).year}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="tabs">
        <button
          className={personal ? "current" : ""}
          onClick={() => sort(true)}
        >
          Story order
        </button>
        <button
          className={personal ? "" : "current"}
          onClick={() => sort(false)}
        >
          Release order
        </button>
        {items.some((e) => !safe(e.work)) && (
          <button onClick={() => show(!one)}>
            {one ? "Hide spoilers" : "Reveal this character’s history"}
          </button>
        )}
      </div>
      <p>
        {items.length} entries ·{" "}
        {personal
          ? "Approximate viewing chronology. The combined history can include encounters with other versions."
          : "Grouped by release, with series listed by their first year."}
      </p>
      {items.map((e, i) => {
        const unlocked = one || safe(e.work),
          s = film(e.work);
        return (
          <div className="beat" key={i}>
            <a href={"#film/" + e.work}>
              {s.year} · {s.title}
            </a>
            {unlocked ? (
              <>
                <h3>{e.kind}</h3>
                {e.verification && (
                  <small className="routeStatus" data-status={e.verification}>
                    {e.verification}
                  </small>
                )}
                <p>{e.text}</p>
                <a href={"#" + e.target}>
                  Explore <ArrowRight />
                </a>
              </>
            ) : (
              <p>
                <Lock size={15} /> Story protected
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
export function Relationships({ id, safe }) {
  const [center, set] = useState(
      roster.includes(identity(id)) ? identity(id) : 30,
    ),
    [only, filter] = useState(false),
    [focus, select] = useState(0),
    [open, reveal] = useState(false);
  const links = network(center).filter((e) => !only || family.test(e.kind)),
    start = Math.floor(focus / 6) * 6,
    shown = links.slice(start, start + 6),
    current = links[focus];
  const other = (e) => (e.a === center ? e.b : e.a);
  const reset = () => {
    select(0);
    reveal(false);
  };
  const choose = (n) => {
    set(n);
    filter(false);
    reset();
  };
  const points = shown.map((e, i) => {
    const angle = (Math.PI * 2 * i) / shown.length - Math.PI / 2;
    return [50 + 36 * Math.cos(angle), 50 + 35 * Math.sin(angle)];
  });
  return (
    <>
      <div className="tag">Relationship explorer</div>
      <h2>Who connects to whom?</h2>
      <div className="picker">
        <Picker id={center} choose={choose} />
        <button
          className="secondary"
          onClick={() => {
            filter(!only);
            reset();
          }}
        >
          {only ? "All relationships" : "Family only"}
        </button>
      </div>
      {!current ? (
        <p>No recorded family connections for this character.</p>
      ) : (
        <div className="graphLayout">
          <div className="graph">
            <svg viewBox="0 0 100 100">
              {points.map(([x, y], i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  stroke={i + start === focus ? "#ffbf64" : "#377fa2"}
                  strokeWidth=".45"
                />
              ))}
            </svg>
            <a href={"#person/" + center} className="hub">
              <Face id={center} />
              {pick(center)}
            </a>
            {shown.map((e, i) => (
              <button
                key={i}
                className="hub"
                aria-pressed={focus === start + i}
                onClick={() => {
                  select(start + i);
                  reveal(false);
                }}
                style={{ left: points[i][0] + "%", top: points[i][1] + "%" }}
              >
                <Face id={other(e)} />
                {pick(other(e))}
              </button>
            ))}
          </div>
          <section>
            <small>
              {focus + 1} of {links.length} connections
            </small>
            <h3>
              {pick(center)} &amp; {pick(other(current))}
            </h3>
            {open || safe(current.work) ? (
              <>
                <strong>{current.kind}</strong>
                <p>{current.text}</p>
              </>
            ) : (
              <button className="secondary" onClick={() => reveal(true)}>
                Reveal connection
              </button>
            )}
            <div className="chips">
              <a href={"#film/" + current.work}>{film(current.work).title}</a>
              <a href={"#person/" + other(current)}>Profile</a>
              <button onClick={() => choose(other(current))}>
                Center on {pick(other(current))}
              </button>
            </div>
            <div className="picker">
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  className="secondary"
                  disabled={links.length < 2}
                  onClick={() => {
                    select((focus + d + links.length) % links.length);
                    reveal(false);
                  }}
                >
                  {d < 0 ? "Previous" : "Next"}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
