type Team = { id: number; name: string; sport: string; players: string[] };

const teams: Team[] = [
  { id: 1, name: "Queens FC", sport: "soccer", players: ["Ana", "Leo"] },
  { id: 2, name: "Bronx Hoops", sport: "basketball", players: ["Sam"] },
  { id: 3, name: "Astoria United", sport: "soccer", players: [] },
  { id: 4, name: "LIC Strikers", sport: "soccer", players: ["Mia"] },
];

// Return the names of soccer teams that have at least one player.
function soccerTeamNames(teams: Team[]): string[] {
  // TODO: your code
}

console.log(soccerTeamNames(teams)); // expected: ["Queens FC", "LIC Strikers"]
console.log(soccerTeamNames([])); // expected: []
