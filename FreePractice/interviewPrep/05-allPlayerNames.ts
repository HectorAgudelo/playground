type Team = { id: number; name: string; sport: string; players: string[] };

const teams: Team[] = [
  { id: 1, name: "Queens FC", sport: "soccer", players: ["Ana", "Leo"] },
  { id: 2, name: "Bronx Hoops", sport: "basketball", players: ["Sam", "Ana"] },
  { id: 3, name: "Astoria United", sport: "soccer", players: [] },
  { id: 4, name: "LIC Strikers", sport: "soccer", players: ["Mia", "Leo"] },
];

// Return one flat list with every player's name, each name only once,
// in the order they first appear.
function allPlayerNames(teams: Team[]): string[] {
  // plan first (1-2 lines), then code
  //i could map over the array creating an array with all the players, even duplicates. then i could flatMap to return an array no repeated players.
  const playersList = teams.flatMap((playersList) => playersList.players);
  const notDuplicatePlayersList = new Set(playersList);
  return [...notDuplicatePlayersList];
}

console.log(allPlayerNames(teams)); // expected: ["Ana", "Leo", "Sam", "Mia"]
console.log(allPlayerNames([])); // expected: []

// time: __ min
