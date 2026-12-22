import React from "react";
import { people, film } from "./guide";
import { paths } from "./profiles";
import portraits from "./portraits.json";
const alias = { 53: 20, 59: 48, 60: 7, 65: 30, 67: 16 };
export function Face({ id, large = false }) {
  const n = alias[id] ?? id;
  const name = people[id].name;
  return portraits[n] ? (
    <img
      className="face"
      src={"/faces/" + n + ".jpg"}
      alt={large ? people[id].actor || name : ""}
      title={people[id].actor ? "Performer · " + people[id].actor : name}
      loading="lazy"
      style={{ objectPosition: positions[n] || "50% 30%" }}
    />
  ) : (
    <i className="face">
      {name
        .split(" ")
        .map((t) => t[0])
        .join("")}
    </i>
  );
}
const positions = {
  0: "5% 20%",
  7: "50% 12%",
  9: "50% 0%",
  11: "50% 0%",
  20: "50% 10%",
  36: "85% 0%",
  42: "50% 10%",
  44: "50% 0%",
  49: "50% 0%",
  55: "50% 5%",
  56: "50% 0%",
  71: "50% 5%",
};
export function Profile({ id }) {
  const person = people[id],
    path = paths[id],
    first = film(path.ids[0]);
  const source = portraits[alias[id] ?? id];
  return (
    <div className="profile">
      <div className="portrait">
        <Face large id={id} />
      </div>
      <div>
        <div className="tag">Character profile</div>
        <h2>{person.name}</h2>
        {person.actor && (
          <small>
            Featured performer · {person.actor}
            {source ? " · Cast portrait" : ""}
          </small>
        )}
        <p className="lead">{path.bio}</p>
        {id === 1 && (
          <p>
            Played by Xochitl Gomez, America is a teenager who can punch
            star-shaped doorways between universes. At first, fear triggers her
            power. Doctor Strange helps her learn to trust herself.
          </p>
        )}
        <small>Start with</small>
        <a href={"#film/" + first.id}>{first.title}</a>
        {source && (
          <a
            className="source"
            target="_blank"
            rel="noopener noreferrer"
            href={source[0]}
          >
            Image source ↗
          </a>
        )}
      </div>
    </div>
  );
}
