// Origin, destination, source, method | travelers | context | kind. Planet and dimension links do not imply a new Earth.
// kind describes what happens to the travelers, not the mechanism (the method names that):
// Physical crossing = bodies move between places. Time travel = bodies move between times.
// Mind only = consciousness crosses while the body stays. Unseen = the trip is not shown on screen.
// World collision = whole worlds merge, with no traveler making a trip.
// New routes are appended so that numeric route IDs stay stable.
export const places = [
  ["Earth-616", "Main reality", 0, 0, 0, "#49cfff", 0],
  ["Earth-838", "Alternate reality", -5, 2, -2, "#a676ff", 1],
  ["Earth-828", "Alternate reality", 5, 2, -3, "#ff9957", 2],
  ["Earth-10005", "Alternate reality", 5, -2, 0, "#6ce1c7", 3],
  ["Asgard", "Realm", -3, 3, 2, "#ffdd76", 14],
  ["Sakaar", "Planet", -6, 0, 1, "#ec7061", 15],
  ["Titan", "Planet", -4, -2, -2, "#ffa36c", 26],
  ["TVA", "Outside ordinary time", 1, 3, 0, "#ffca61", 38],
  ["The Void", "End of time", 3, 0, 3, "#80d68b", 70],
  ["Quantum Realm", "Subatomic world", -1, -3, 3, "#a78aff", 59],
  ["Vormir", "Planet", -5, -3, 2, "#8368ef", 24],
  ["Earth-1127", "Alternate reality", 6, 0, -1, "#ec907f", 64],
  ["Battleworld", "Composite reality", 2, -3, -3, "#ff617a", 79],
  ["Earth-1438", "Alternate reality", 0, -2, -5, "#88bbff", 64],
  ["Nidavellir", "Realm", -2, 1, -5, "#96dbff", 26],
  ["Ruined Earth", "Unknown designation", -2, -1, 1, "#9689ac", 46],
  ["Gap Junction", "Between universes", -3, 1, 0, "#6feaff", 44],
  ["Earth-616 · 2012", "Past destination", 2, 1, -4, "#ffc881", 30],
  ["World Tree", "Branching timelines", 4, 3, 2, "#66f8b3", 40],
  ["Knowhere", "Space outpost", -6, 2, 3, "#ce9fff", 23],
  ["Morag", "Planet", -5, -1, -4, "#e0b36a", 30],
  ["Earth-616 · 1970", "Past destination", 4, 1, -5, "#ffb38a", 30],
  ["Sanctuary II", "Thanos’s ship", -3, -2, 3, "#e6a65e", 24],
];
export const journeys =
  `4 0 4 Bifrost|64|Odin sends Thor to New Mexico without his powers.|Physical crossing
0 4 4 Bifrost|64 90|Thor and his friends return to Asgard to stop Loki’s attack on Jotunheim.|Physical crossing
0 4 6 Tesseract|64 35|Thor transports his brother and the cube after the invasion.|Physical crossing
0 4 8 Bifrost|32 64|Thor seeks help for Jane after she absorbs the Aether.|Physical crossing
4 5 17 Interrupted Bifrost|64 35|Hela forces both brothers out of the bridge. They arrive weeks apart.|Physical crossing
0 5 17 Quinjet|5|The jet from Sokovia reaches Sakaar. The complete flight is unseen.|Unseen
5 4 17 Wormhole|64 5 128|The team flies through the Devil’s Anus to reach Asgard.|Physical crossing
0 6 19 Q-ship|30 48 17|Tony and Peter rescue Strange from Ebony Maw before the ship reaches Titan.|Physical crossing
19 6 19 Spacecraft|49 101 122|The Guardians follow the plan to intercept Thanos.|Physical crossing
22 10 19 Space Stone|25 63|On Sanctuary II, Thanos tortures Nebula until Gamora reveals the Soul Stone’s location. He takes Gamora to Vormir.|Physical crossing
10 6 19 Space Stone|63|Thanos arrives to collect Time after obtaining Soul.|Physical crossing
6 0 19 Space Stone|63|Thanos reaches Wakanda before the defenders can regroup.|Physical crossing
14 0 19 Stormbreaker|64 52 28|Thor opens the Bifrost with his new axe.|Physical crossing
0 9 12 Suit regulator|2|Scott goes subatomic to pass through Yellowjacket’s armor.|Physical crossing
9 0 12 Regulator adjustment|2|Scott reverses the shrink process and reaches Cassie.|Physical crossing
0 9 20 Quantum tunnel|109|Hank searches for Janet with help from Hope and Scott.|Physical crossing
9 0 20 Quantum vehicle|109 111|Hank and Janet return together.|Physical crossing
0 9 20 Quantum tunnel|2|Scott goes to gather healing particles for Ava.|Physical crossing
9 0 22 Quantum tunnel|2|The tunnel reactivates five years after Scott entered.|Physical crossing
0 17 22 Time heist|30 60 2 5|The team splits up to borrow three Stones in New York.|Time travel
20 10 22 Benatar|4 13|Clint and Natasha leave Rhodey and Nebula on Morag and fly the Benatar to Vormir for the Soul Stone.|Physical crossing
17 7 42 TVA arrest|35|The cube takes Loki to Mongolia, where agents detain him.|Physical crossing
7 8 42 Pruning|35 39 62|Pruned people land in the Void. They arrive separately.|Physical crossing
7 18 42 Time slipping|35|Loki gives the dying branches a new structure outside the TVA.|Time travel
16 0 28 Star portal|1|America escapes with Defender Strange’s body.|Physical crossing
0 1 28 Star portal|1 17|America and Stephen flee Kamar-Taj and reach another New York.|Physical crossing
1 16 28 Gateway|1 17 119|Christine guides the group toward the Book of Vishanti.|Physical crossing
16 15 28 Forced crossing|17 119|Wanda separates Stephen and Christine from America.|Physical crossing
15 0 28 Dreamwalking|17|Only Stephen’s mind crosses. His living body stays behind.|Mind only
0 1 28 Dreamwalking|54|Wanda controls her counterpart on Earth-838.|Mind only
0 1 28 Star portal|54 1|America opens a physical doorway to the twins.|Physical crossing
15 0 28 Star portal|17|America brings Stephen home after the confrontation.|Physical crossing
15 1 28 Star portal|119|Christine returns to her own reality.|Physical crossing
0 9 31 Quantum signal|112 2 109 110 111|Cassie’s signal draws the family into a hidden civilization.|Physical crossing
9 0 31 Return portal|112 2 109 110 111|Cassie reopens the route for Scott and Hope.|Physical crossing
3 7 34 TVA door|15|Paradox brings Wade to the TVA to explain his offer.|Physical crossing
7 8 34 Pruning|15 70|Paradox sends Wade and the visiting Logan to the Void.|Physical crossing
8 3 34 Sling ring|15 70|Cassandra lets the pair return to Wade’s world.|Physical crossing
3 11 39 X-jet|15 70|The Atlas follows Wade and Logan on a mission to another New York.|Physical crossing
0 3 39 Summit mission|51 53 16 152 56|The delegation heads to Xavier’s school.|Physical crossing
3 2 39 Evacuation|53 152|Sam’s group leaves the school by jet.|Physical crossing
3 2 39 Bifrost|64 60|Thor and Steve travel separately from the evacuees.|Physical crossing
13 12 39 Escape pod|30|The traveler in the pod has a different history from Earth-616’s Tony.|Physical crossing
0 12 39 Collision|60|Doom’s ritual remakes pieces of both Earths.|World collision
2 12 39 Collision|16|The Atlas describes fragments of Earth-828 becoming part of Doom’s world.|World collision
0 20 22 Time heist|74 43 4 13|Rhodey, Nebula, Natasha and Clint travel together to Morag in 2014. Rhodey and Nebula stay to recover the Power Stone.|Time travel
0 4 22 Time heist|64 52|Thor and Rocket go to Asgard in 2013 for the Reality Stone.|Time travel
17 21 22 Time heist|60 30|After a lost opportunity in New York, Steve and Tony go back to 1970.|Time travel
19 22 19 Space Stone|25 63|Thanos takes Gamora from Knowhere to his ship, Sanctuary II, where he is holding Nebula.|Physical crossing`
    .split("\n")
    .map((line, index) => {
      const [route, ids, text, kind] = line.split("|"),
        [a, b, f, ...method] = route.split(" ");
      return {
        from: +a,
        to: +b,
        work: +f,
        method: method.join(" "),
        ids: ids.split(" ").map(Number),
        text,
        kind,
        verification:
          index === 7 || +f === 39 || kind === "Unseen"
            ? "Unconfirmed"
            : index === 20 || index === 45
              ? "Screenplay checked"
              : "Atlas guide",
        index,
      };
    });

// Keep #map/<index> stable while displaying connecting legs in travel order.
const before = { 9: [48], 20: [47, 46, 45] };
const inserted = new Set(Object.values(before).flat());
export const travelOrder = journeys
  .filter((j) => !inserted.has(j.index))
  .flatMap((j) => [...(before[j.index] ?? []).map((i) => journeys[i]), j]);
