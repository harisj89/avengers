import { people, stories, chronology } from "./guide";
import source from "./stories.json";
import { ensemble } from "./ensemble";
import { chapters } from "./chapters";
import { travelOrder, places } from "./journeys";
import { branches } from "./branches";
export const identity = (id) =>
  ({ 7: 60, 20: 53, 38: 32, 59: 48, 65: 30, 67: 16, 8: 47 })[id] ?? id;
export const roster = people
  .map((_, i) => i)
  .filter((i) => identity(i) === i && i !== 21);
export const scenes = source.map((row) => {
  const parts = row.split("|"),
    credits = parts.pop();
  return {
    credits,
    acts: parts.map((p) => {
      const [cast, ...words] = p.split(" ");
      return {
        cast: [...new Set(cast.split(",").map((i) => identity(+i)))],
        text: words.join(" "),
      };
    }),
  };
});
export const edges =
  `30 48 16 Mentor and student|Tony takes away the suit to force Peter to think about who he can be without it.
30 60 13 Allies divided|They disagree about oversight, then learn what happened to Tony’s parents. The second wound is much harder to repair.
30 5 11 Science partners|Together they attempt to build a shield around Earth and create Ultron.
30 68 11 Creator and creation|Tony helps assemble Vision, who makes his own moral choices.
30 17 19 Uneasy alliance|Strange trades the Time Stone to keep Tony alive.
30 63 19 Opponents|Thanos recognizes Tony when they fight on Titan.
60 6 5 Childhood friends|Steve goes behind enemy lines after learning Bucky’s unit has been captured.
60 47 5 Partners|Peggy believes in Steve before he receives the serum. Their promise of a dance outlasts the war.
60 53 9 Friends|Their morning run leads to an alliance when Steve needs someone outside S.H.I.E.L.D.
6 53 41 Partners|The two veterans have to work through different ideas about the meaning of Steve’s shield.
6 3 13 Protector|T’Challa gives Bucky a place to recover away from the people hunting him.
4 13 6 Old friends|Clint once spared Natasha. She refuses to abandon him when Loki takes over his mind.
4 5 11 Partners|Natasha can reach Bruce in the middle of a transformation. His fear of hurting her pulls them apart.
4 44 6 Field agent|Fury trusts Natasha to persuade Bruce to join the search for the cube.
64 35 4 Adoptive brothers|Both want approval from Odin. Loki’s discovery about his birth changes how he sees the throne.
64 45 4 Father and son|Odin banishes Thor to teach him why power alone cannot make him king.
45 35 4 Adoptive family|Odin brings Loki home from Jotunheim and raises him alongside Thor.
64 29 17 Siblings|Hela’s claim to the throne forces Thor to confront Asgard’s history.
64 32 4 Partners|Jane’s investigation brings her into Thor’s world and gives him a reason to protect hers.
64 5 17 Arena allies|A forced fight on Sakaar becomes a chance for both to escape.
64 52 19 Traveling companions|Rocket helps Thor reach the forge at Nidavellir.
35 39 42 Investigator and subject|Mobius shows Loki a future he never lived. Their interviews turn into a friendship.
35 62 42 Variants|They share a name but react differently to the offer of power at the Citadel.
62 33 42 Enemies|Sylvie holds He Who Remains responsible for the life the TVA took from her.
54 68 11 Former opponents|Vision saves Wanda from the falling city after they choose to protect its people.
54 1 28 Pursuer and target|Wanda wants America’s portals to reach a reality where her sons live.
17 1 28 Mentor and student|Stephen decides to trust America with her power instead of taking it from her.
17 71 14 Sorcerers|Wong guards books that Stephen is eager to use before he understands their risks.
17 12 28 Allies|Clea calls Stephen to help stop an incursion.
17 48 27 Allies divided|Stephen wants to send the visitors home. Peter wants to give them a second chance first.
48 0 16 Opponents|Peter discovers that the weapons dealer is the father of his homecoming date.
48 27 27 Opponents|Peter tries to separate Norman from the Goblin even after the cost becomes personal.
48 46 27 Unexpected allies|Repairing the inhibitor chip gives Otto control of his arms.
48 19 27 Opponents|Peter and his counterparts work to remove the energy source amplifying Max’s power.
3 57 18 Siblings|Shuri designs equipment that helps T’Challa defend Wakanda.
57 42 30 Rivals|They each want to protect a hidden nation but almost destroy each other in the process.
63 25 10 Adoptive family|Gamora’s plan to sell the Orb is her way out of Thanos’s service.
63 43 15 Adoptive family|Nebula describes the physical cost of losing fights arranged by Thanos.
25 43 15 Sisters|The sisters finally see that their father trained them to mistake each other for the enemy.
25 49 10 Partners|A race to sell an orb becomes a decision to defend Xandar together.
52 28 10 Partners|They start out hunting Quill for money and end up protecting him.
63 50 19 Stone seeker and keeper|Red Skull tells Thanos what claiming Soul will cost.
9 44 21 Allies|Carol leaves Fury a pager for emergencies beyond his team’s reach.
9 37 21 Friends|Maria helps Carol recover her identity using photographs and a flight recording.
37 40 21 Mother and daughter|Monica grows up surrounded by the pilots who inspire her.
9 41 33 Hero and admirer|Kamala has to learn how to coordinate with the hero she has always admired.
9 40 33 Family friends|Monica wants to understand why Carol stayed away for so long.
15 70 34 Partners|They work together to stop the Time Ripper even though neither expected to trust the other.
70 34 34 Kindred spirits|Laura remembers another Logan and reminds this one he can still make a choice.
15 10 34 Opponents|Wade needs a way home from the Void that Cassandra can provide.
11 36 39 Rival leaders|The Atlas describes two approaches to protecting mutants as the worlds collide.
11 14 39 Teacher and student|Cyclops helps lead the defense of Xavier’s school.
51 61 37 Spouses|Their refusal to give up Franklin becomes a public argument about the value of a single life.
61 22 37 Mother and son|Sue pushes her power beyond its limits to protect her child.
51 22 37 Father and son|Reed engineers a way to keep the planet and his child safe.
23 58 37 Master and herald|The Surfer announces the arrival of Galactus but eventually makes her own choice.
16 60 39 Adversaries|Victor blames Steve for his loss and turns their history into a plan for revenge.
60 31 39 Father and son|The Atlas connects Steve’s family to the cost of Doom’s spell.
55 152 36 Friends|Yelena enters Bob’s worst memory and refuses to leave him there.
55 177 36 Experiment and sponsor|Val wants Bob to be a controllable public hero.
2 33 31 Opponents|Kang uses Cassie as leverage to make Scott retrieve his core.
66 68 11 Rivals|They start with similar ingredients and reach opposite conclusions about humanity.
16 51 39 Rivals|Reed believes they are cooperating to save the Earths. Doom has a different purpose.
56 71 25 Allies|Wong invites Shang-Chi to examine a signal coming from the rings.
24 34 34 Resistance|Gambit and Laura help Wade find a route out of the Void.
18 48 27 Crossed paths|Venom recognizes Peter on a broadcast, but Eddie never meets him in person.
69 66 63 Opponents|Ultron threatens other realities, forcing the Watcher to intervene.
72 150 22 Mother and daughter|Pepper and Tony give Morgan a home during the five years after the Snap.
109 110 12 Father and daughter|Hank explains why he fears sending Hope on a dangerous mission.
110 111 20 Mother and daughter|Hope rebuilds the tunnel to reach her mother.
152 153 24 Foster family|Yelena insists their childhood in Ohio meant something to her.
152 154 24 Foster family|The reunion forces Melina to face what happened to the children in her care.
170 51 37 Family|Johnny’s work on the Surfer’s language complements Reed’s engineering.
172 152 43 Uneasy allies|Kate wants Yelena to hear Clint’s account of what happened to Natasha.
125 126 27 Friends|MJ and Ned help Peter’s visitors find their way through New York.
129 64 17 Friends|Korg and Thor organize an escape from the Grandmaster’s arena.
135 3 18 Mother and son|Ramonda protects the legacy of her family when Killmonger claims the throne.
156 157 25 Father and daughter|Xialing builds an organization of her own after being excluded from training.
165 57 30 Inventors|Riri and Shuri build the tools to confront Namor.
167 52 32 Friends|Lylla helps Rocket imagine a future beyond their cages.`
    .split("\n")
    .map((line) => {
      const [head, text] = line.split("|"),
        [a, b, f, ...kind] = head.split(" ");
      return { a: +a, b: +b, work: +f, kind: kind.join(" "), text };
    });
for (const e of ensemble)
  if (
    !edges.some(
      (x) =>
        (x.a === e.peer && x.b === e.id) || (x.b === e.peer && x.a === e.id),
    )
  )
    edges.push({
      a: e.id,
      b: e.peer,
      kind: e.kind,
      text: e.event,
      work: e.ids[0],
    });
export const events = [];
function record(cast, work, kind, text, target = "film/" + work, verification) {
  for (const id of new Set(cast.map(identity)))
    events.push({ id, work, kind, text, target, verification });
}
scenes.forEach((s, i) =>
  s.acts.forEach((a, j) => record(a.cast, i + 1, "Scene " + (j + 1), a.text)),
);
ensemble.forEach((e) => record([e.id], e.ids[0], "Turning point", e.event));
people.slice(0, 72).forEach((p, i) =>
  p.refs.forEach((n) => {
    const c = chapters[n];
    if (
      i !== 21 &&
      !events.some((e) => e.id === identity(i) && e.target === "chapter/" + n)
    )
      record([i], c.film, c.title, c.story, "chapter/" + n);
  }),
);
travelOrder.forEach((j) =>
  record(
    j.ids,
    j.work,
    places[j.from][0] + " → " + places[j.to][0],
    j.text,
    "map/" + j.index,
    j.verification,
  ),
);
export const variants = branches;
for (const b of variants)
  for (const [i, text] of [b.start, b.end].entries())
    events.push({
      id: b.id,
      work: b.work,
      kind: b.name,
      text,
      branch: b,
      target: "film/" + b.work,
    });
const storyOrder = [...chronology];
for (const s of stories.slice(39))
  storyOrder.splice(
    storyOrder.findLastIndex(
      (i) => parseInt(stories[i - 1].year) <= parseInt(s.year),
    ) + 1,
    0,
    s.id,
  );
export const orderBy = (list, personal) =>
  [...list].sort((a, b) =>
    personal
      ? storyOrder.indexOf(a.work) - storyOrder.indexOf(b.work)
      : parseInt(stories[a.work - 1].year) -
          parseInt(stories[b.work - 1].year) || a.work - b.work,
  );
export const family =
  /mother|father|son|daughter|spouse|sister|sibling|brother|famil|cousin|twin|guardian|parents/i;
export const network = (id) =>
  edges.filter((e) => e.a === identity(id) || e.b === identity(id));

import television from "./tvEvents.txt?raw";
for (const line of television.trim().split(/\r?\n/)) {
  const [work, ...words] = line.split(" "),
    ids = [];
  while (/^\d+$/.test(words[0])) ids.push(+words.shift());
  record(ids, +work, "Series and specials", words.join(" "));
}
