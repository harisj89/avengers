// Selected watch paths, keyed to the order of the original Atlas index.
export const paths =
  `16|A salvage contractor who knows how valuable alien technology can be.
28|A young traveler who can take people from one universe to another.
12 13 20 22 31|Scott Lang uses a size-changing suit and a talent for breaking into difficult places.
13 18 19 22 30|Wakanda’s protector carries a title passed between generations.
3 6 9 11 13 24 19 22|Natasha Romanoff is a spy who trusts a small circle of people with her past.
2 6 11 17 19 22 48|A scientist whose experiments bind him to the Hulk.
5 9 13 19 22 41 36|Steve’s childhood friend from Brooklyn, also known as the Winter Soldier.
5 6 9 11 13 19 22 41 35|The shield stands for an ideal. Different people have different ideas about how to live up to it.
63 28|A version of Peggy Carter from a different history.
21 22 33|Carol Danvers is a pilot caught up in an interstellar conflict.
34|A powerful telepath in the Void.
28 39|Professor X mentors generations of mutants.
28|A sorceress concerned with the boundaries between realities.
4 6 11 13 22 43|Hawkeye is a S.H.I.E.L.D. archer whose family shapes the risks he takes.
39|Scott Summers leads the X-Men in the field.
34|Wade Wilson is a mercenary who knows he has an audience.
37 39|Victor von Doom rules Latveria.
14 17 19 22 27 28|Stephen Strange approaches magic with a surgeon’s precision.
27|A reporter who shares his life with the symbiote Venom.
27|Max Dillon can absorb and discharge electricity.
9 11 13 19 22 41 35|Sam Wilson brings military flight experience and a counselor’s empathy to the team.
37 39|A family of explorers from Earth-828.
37 39|The child of Reed Richards and Sue Storm.
37|A cosmic being whose hunger threatens entire planets.
34|Remy LeBeau charges objects with kinetic energy.
10 15 19 22 32|Raised by Thanos alongside Nebula, Gamora wants control of her own future.
29|A grieving father who holds the gods responsible for his loss.
27|Norman Osborn is a scientist with a dangerous second identity.
10 15 19 22 32 62|A living tree whose closest companion is Rocket.
17|The goddess of death has a claim on Asgard.
1 2 3 6 7 11 13 16 19 22|Tony Stark builds armor to solve problems his weapons helped create.
39|A member of the Rogers family in the Atlas’s final chapter.
4 8 29|An astrophysicist investigating the bridges between distant realms.
42 31|A strategist whose counterparts have different histories across the multiverse.
34|A young mutant with claws and a powerful bond with Logan.
4 6 8 17 19 22 42|Thor’s brother uses illusion and wit to challenge his place in Asgard.
39|A mutant who manipulates magnetic fields to defend his people.
21 28 33|A pilot, Carol’s friend and Monica’s mother.
29|A wielder of Mjolnir whose story intersects with Thor’s.
42|A TVA analyst with an unusual interest in Loki.
21 40 33|Maria Rambeau’s daughter grows up surrounded by pilots.
47 33|Kamala Khan is a teenager from Jersey City who idolizes Captain Marvel.
30|The ruler of Talokan protects his people from the surface world.
10 15 19 22 32|A fighter whose rivalry with Gamora was cultivated by Thanos.
1 3 4 6 9 11 21 23 49 33|The intelligence director behind the Avengers Initiative.
4 8 17|The king of Asgard balances family secrets with the duties of a ruler.
27|A scientist whose mechanical arms have a mind of their own.
5 9 22 63|An intelligence officer who works with Steve during World War II.
13 16 19 22 23 27 38|A teenager from Queens balancing school, friendship and responsibility.
10 15 19 22 32|Peter Quill calls himself Star-Lord and carries a piece of Earth wherever he goes.
5 19 22|Johann Schmidt seeks a power beyond conventional weapons.
37 39|The scientist behind the Fantastic Four’s most ambitious inventions.
10 15 19 22 32|An engineer and marksman with a guarded past.
9 13 19 22 41 35|A veteran and rescue specialist who fights as Falcon.
11 13 19 22 40 28|Wanda Maximoff can manipulate minds and reshape the world around her.
36|Bob’s extraordinary power is tied to his emotional state.
25 39|A skilled martial artist trying to build a life outside his father’s organization.
18 19 22 30|A Wakandan inventor who uses vibranium to solve medical and engineering problems.
37|Shalla-Bal travels between planets as a herald.
13 16 19 22 23 27 38|Peter Parker combines enhanced reflexes and strength with homemade web shooters.
5 6 9 11 13 19 22|A volunteer from Brooklyn whose courage predates the super-soldier serum.
37 39|A diplomat who can bend light and create force fields.
42|A fugitive determined to understand why the TVA hunts her.
6 10 11 19 22|A warlord convinced that scarcity justifies his pursuit of the six Stones.
4 6 8 11 17 19 22 29 39|Asgard’s prince has to learn the difference between strength and worthiness.
1 3 6 7 11 13 16 19 22|An inventor who approaches the world’s dangers as engineering problems.
11 63|An artificial intelligence built to keep the peace.
37 39|The ruler of Latveria brings his own history to the collision of worlds.
11 13 19 40 45|An artificial being who asks what it means to be human.
63|Uatu observes alternate versions of familiar stories.
34|Logan is a mutant with a healing factor and a long memory.
14 19 22 25 27 28 48|A sorcerer who protects the knowledge held at Kamar-Taj.`
    .split("\n")
    .map((line) => {
      const [ids, bio] = line.split("|");
      return { ids: ids.split(" ").map(Number), bio };
    });

import { ensemble } from "./ensemble.js";
paths.push(...ensemble);
