import React, { useState } from "react";
import { geoNaturalEarth1, geoGraticule10, geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";
import globe from "world-atlas/countries-110m.json";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Scan,
  MapPin,
  Orbit,
} from "lucide-react";
import { film } from "./guide";

const battles = [
  [
    "New York",
    [-73.98, 40.75],
    6,
    17,
    "Manhattan, USA",
    "Loki opens a gateway above Stark Tower. Six heroes have to work as one team while protecting the people below.",
    "Natasha closes the portal after Tony redirects the missile. The wreckage left in the streets later supplies the Vulture with alien technology.",
    [35, 30, 4, 60],
  ],
  [
    "Johannesburg",
    [28.05, -26.2],
    11,
    20,
    "South Africa",
    "What can stop the Hulk in a crowded city? Tony calls in a special suit designed for exactly this emergency.",
    "Tony stops Bruce, but the destruction feeds public distrust of the Avengers and Bruce’s own fear of hurting people.",
    [5, 30, 54],
  ],
  [
    "Seoul",
    [126.98, 37.56],
    11,
    19,
    "South Korea",
    "Ultron wants an artificial body. The Avengers chase a mobile laboratory through the streets of Seoul.",
    "Natasha takes the cradle from Ultron. The body inside becomes Vision when Tony, Bruce and Thor intervene.",
    [4, 60, 66],
  ],
  [
    "Sokovia",
    [20, 46],
    11,
    20,
    "Fictional country · Europe, approximate",
    "A city becomes a weapon. The Avengers have to get the residents to safety while fighting Ultron’s army.",
    "The team prevents a global disaster, but Zemo loses his family. His plan for revenge drives Civil War.",
    [66, 54, 13, 68],
  ],
  [
    "Lagos",
    [3.38, 6.52],
    13,
    21,
    "Nigeria",
    "The team pursues Crossbones through a busy market after a raid on a laboratory.",
    "Wanda moves a blast away from Steve, but it hits a building. The casualties bring the demand for international oversight to a head.",
    [54, 60, 4, 53],
  ],
  [
    "Leipzig/Halle",
    [12.23, 51.42],
    13,
    21,
    "Airport · Germany",
    "Steve wants to reach Siberia with Bucky. Tony’s team has orders to stop them before their plane takes off.",
    "Natasha lets Steve and Bucky through. A shot meant for Sam hits Rhodey. The friends who once fought together leave the airport divided.",
    [60, 30, 6, 59],
  ],
  [
    "Wakanda",
    [31, 1],
    19,
    26,
    "Fictional kingdom · Africa, approximate",
    "The Wakandans defend their borders to buy Shuri time to separate Vision from the Mind Stone.",
    "Thanos arrives from Titan and reverses Wanda’s attempt to destroy the Stone. He now has all six.",
    [57, 68, 54, 63],
  ],
  [
    "Titan",
    null,
    19,
    26,
    "Off Earth · Home world of Thanos",
    "The heroes on Titan have a different plan from the defenders of Wakanda. They want to pull the Gauntlet off Thanos’s hand.",
    "The attempt fails. Strange gives up the Time Stone to save Tony, and Thanos leaves for Wakanda.",
    [17, 49, 30, 63],
  ],
  [
    "Avengers compound",
    [-73.9, 42],
    22,
    35,
    "Upstate New York · approximate",
    "The Avengers’ headquarters becomes a battlefield. Watch how fighters reach the same point from different places and times.",
    "Wong and Strange bring reinforcements through portals. The army from 2014 arrived by a different route through the quantum tunnel.",
    [60, 17, 71, 30],
  ],
  [
    "Colliding worlds",
    null,
    39,
    77,
    "Multiple realities · Doomsday",
    "Three teams face a threat that spans entire realities. Their fight has no single location on Earth-616.",
    "The Atlas describes a failed effort to keep two Earths apart. The collision gives Doom the opening he needs for his ritual.",
    [16, 61, 42, 56],
  ],
];
const projection = geoNaturalEarth1().scale(177).translate([500, 304]);
const draw = geoPath(projection);
const land = draw(feature(globe, globe.objects.land));
const borders = draw(mesh(globe, globe.objects.countries, (a, b) => a !== b));
const grid = draw(geoGraticule10());
const shifts = {
  0: [36, 16],
  8: [-34, -18],
  3: [41, 19],
  5: [-25, -26],
  4: [-18, 20],
  6: [22, 10],
  1: [0, 20],
  2: [15, -18],
};
export default function Battles({ initial, safe, peopleList, people }) {
  const [active, set] = useState(
      Math.max(
        0,
        battles.findLastIndex((b) => b[2] === initial),
      ),
    ),
    [zoom, z] = useState(1),
    [revealed, reveal] = useState(false);
  const [place, coords, id, page, region, setup, result, cast] =
    battles[active];
  const [cx, cy] = coords ? projection(coords) : [500, 250];
  const offset = (x, size) =>
    Math.min(0, Math.max(size - size * zoom, size / 2 - x * zoom));
  const dx = offset(cx, 1000),
    dy = offset(cy, 500);
  const select = (i) => {
    set((i + battles.length) % battles.length);
    reveal(false);
    if (!battles[i]?.[1]) z(1);
  };
  const show = safe(id) || revealed;
  return (
    <div className="battle">
      <div className="tag">Battle explorer</div>
      <h2>Battle maps</h2>
      <p>
        Select a marker to explore the fight. Use the arrows to follow the
        battles in film order.
      </p>
      <div className="board">
        <div className="earthMap">
          <svg viewBox="0 0 1000 500" aria-hidden="true">
            <g
              transform={"translate(" + dx + " " + dy + ") scale(" + zoom + ")"}
            >
              <path d={grid} stroke="#1d3c53" fill="none" strokeWidth=".6" />
              <path d={land} fill="#164461" stroke="#468ab0" strokeWidth=".9" />
              <path d={borders} stroke="#245775" fill="none" strokeWidth=".7" />
            </g>
            {battles.map(([, pt], i) => {
              if (!pt) return null;
              const [x, y] = projection(pt),
                [u, v] = shifts[i];
              return (
                <path
                  key={i}
                  d={
                    "M" +
                    (x * zoom + dx) +
                    " " +
                    (y * zoom + dy) +
                    " l" +
                    u +
                    " " +
                    v
                  }
                  stroke={i === active ? "#ffc766" : "#71daff"}
                  strokeWidth="2"
                />
              );
            })}
          </svg>
          {battles.map(([name, pt], i) => {
            if (!pt) return null;
            const [x, y] = projection(pt),
              [u, v] = shifts[i],
              left = (x * zoom + dx + u) / 10,
              top = (y * zoom + dy + v) / 5;
            if (left < 0 || left > 100 || top < 0 || top > 100) return null;
            return (
              <button
                key={name}
                aria-label={name}
                title={name}
                aria-pressed={i === active}
                className="pin"
                style={{ left: left + "%", top: top + "%" }}
                onClick={() => select(i)}
              >
                {i + 1}
                <span>{name}</span>
              </button>
            );
          })}
          <div className="zoom">
            <button
              aria-label="Zoom out"
              onClick={() => z(Math.max(1, zoom - 1))}
            >
              <Minus />
            </button>
            <button aria-label="Reset map" onClick={() => z(1)}>
              <Scan />
            </button>
            <button
              aria-label="Zoom in on selected battle"
              onClick={() => z(Math.min(4, zoom + 1))}
            >
              <Plus />
            </button>
          </div>
        </div>
        <div className="locations">
          {battles.map(([name, pt], i) => (
            <button
              key={name}
              aria-pressed={active === i}
              onClick={() => select(i)}
            >
              {pt ? <b>{i + 1}</b> : <Orbit />}
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="battleBody">
        <a href={"#film/" + id}>
          <img src={"/" + id + ".jpg"} alt={film(id).title} />
        </a>
        <section aria-live="polite">
          <div className="line">
            <a href={"#film/" + id}>
              {film(id).title} · {film(id).year}
            </a>
            <div className="tools">
              <button
                aria-label="Previous battle"
                onClick={() => select(active - 1)}
              >
                <ChevronLeft />
              </button>
              <button
                aria-label="Next battle"
                onClick={() => select(active + 1)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          <h3>{place}</h3>
          <small>
            {coords ? <MapPin /> : <Orbit />} {region}
          </small>
          <p>{setup}</p>
          {show ? (
            <>
              <strong>What changed</strong>
              <p>{result}</p>
            </>
          ) : (
            <button className="secondary" onClick={() => reveal(true)}>
              Reveal outcome
            </button>
          )}
          <a className="next" href={"#chapter/" + page}>
            Explore the story <ArrowRight />
          </a>
        </section>
      </div>
      {show && (
        <>
          <h3>Key participants</h3>
          {peopleList(cast.map((i) => people[i]))}
        </>
      )}
    </div>
  );
}
