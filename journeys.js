// Origin, destination, source, method, travelers, context. Planet and dimension links do not imply a new Earth.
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
  ["Knowhere", "Space outpost", -6, 2, 3, "#ce9fff", 56],
];
export const journeys =
  `4 0 4 Bifrost|64|Odin sends Thor to New Mexico without his powers.
0 4 4 Bifrost|64 90|The warriors return to stop Loki’s attack on Jotunheim.
0 4 6 Tesseract|64 35|Thor transports his brother and the cube after the invasion.
0 4 8 Bifrost|32 64|Thor seeks help for Jane after she absorbs the Aether.
4 5 17 Interrupted Bifrost|64 35|Hela forces both brothers out of the bridge. They arrive weeks apart.
0 5 17 Quinjet|5|The jet from Sokovia reaches Sakaar. The complete flight is unseen.
5 4 17 Wormhole|64 5 128|The team flies through the Devil’s Anus to reach Asgard.
0 6 19 Q-ship|30 48 17 139|Tony and Peter follow the abducted Strange into space.
19 6 19 Spacecraft|49 101 122|The Guardians follow the plan to intercept Thanos.
19 10 19 Space Stone|25 63|Gamora reveals the location of the Soul Stone under duress.
10 6 19 Space Stone|63|Thanos arrives to collect Time after obtaining Soul.
6 0 19 Space Stone|63|Thanos reaches Wakanda before the defenders can regroup.
14 0 19 Stormbreaker|64 52 28|Thor opens the Bifrost with his new axe.
0 9 12 Suit regulator|2|Scott goes subatomic to pass through Yellowjacket’s armor.
9 0 12 Regulator adjustment|2|Scott reverses the shrink process and reaches Cassie.
0 9 20 Quantum tunnel|109|Hank searches for Janet with help from Hope and Scott.
9 0 20 Quantum vehicle|109 111|Hank and Janet return together.
0 9 20 Quantum tunnel|2|Scott goes to gather healing particles for Ava.
9 0 22 Quantum tunnel|2|The tunnel reactivates five years after Scott entered.
0 17 22 Time heist|30 60 2 5|The team splits up to borrow three Stones in New York.
0 10 22 Time heist|4 13|The pair take a spacecraft from Morag to Vormir in 2014.
17 7 42 TVA arrest|35|The cube takes Loki to Mongolia, where agents detain him.
7 8 42 Pruning|35 39 62|Pruned people land in the Void. They arrive separately.
7 18 42 Time slipping|35|Loki gives the dying branches a new structure outside the TVA.
16 0 28 Star portal|1|America escapes with Defender Strange’s body.
0 1 28 Star portal|1 17|America and Stephen flee Kamar-Taj and reach another New York.
1 16 28 Gateway|1 17 119|Christine guides the group toward the Book of Vishanti.
16 15 28 Forced crossing|17 119|Wanda separates Stephen and Christine from America.
15 0 28 Dreamwalking|17|Only Stephen’s mind crosses. His living body stays behind.
0 1 28 Dreamwalking|54|Wanda controls her counterpart on Earth-838.
0 1 28 Star portal|54 1|America opens a physical doorway to the twins.
15 0 28 Star portal|17|America brings Stephen home after the confrontation.
15 1 28 Star portal|119|Christine returns to her own reality.
0 9 31 Quantum signal|112 2 109 110 111|Cassie’s signal draws the family into a hidden civilization.
9 0 31 Return portal|112 2 109 110 111|Cassie reopens the route for Scott and Hope.
3 7 34 TVA door|15|Paradox brings Wade to the TVA to explain his offer.
7 8 34 Pruning|15 70|Paradox sends Wade and the visiting Logan to the Void.
8 3 34 Sling ring|15 70|Cassandra lets the pair return to Wade’s world.
3 11 39 X-jet|15 70|The Atlas follows Wade and Logan on a mission to another New York.
0 3 39 Summit mission|51 53 16 152 56|The delegation heads to Xavier’s school.
3 2 39 Evacuation|53 152|Sam’s group leaves the school by jet.
3 2 39 Bifrost|64 60|Thor and Steve travel separately from the evacuees.
13 12 39 Escape pod|30|The traveler in the pod has a different history from Earth-616’s Tony.
0 12 39 Collision|60|Doom’s ritual remakes pieces of both Earths.
2 12 39 Collision|16|The Atlas describes fragments of Earth-828 becoming part of Doom’s world.`
    .split("\n")
    .map((line, index) => {
      const [route, ids, text] = line.split("|"),
        [a, b, f, ...method] = route.split(" ");
      return {
        from: +a,
        to: +b,
        work: +f,
        method: method.join(" "),
        ids: ids.split(" ").map(Number),
        text,
        index,
      };
    });
