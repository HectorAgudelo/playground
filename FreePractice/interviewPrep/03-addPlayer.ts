type Team = { id: number; name: string; players: string[] };

const queens: Team = { id: 1, name: "Queens FC", players: ["Ana", "Leo"] };

// Return a NEW team with the player added. Don't change the original.
function addPlayer(team: Team, player: string): Team {
  // plan first (required), then code
  //use the spread syntax to open up the object and the array inside
  return { ...team, players: [...team.players, player] };
}

const updated = addPlayer(queens, "Mia");

console.log(updated.players); // expected: ["Ana", "Leo", "Mia"]
console.log(queens.players); // expected: ["Ana", "Leo"]  (unchanged)
console.log(updated === queens); // expected: false
console.log(updated.players === queens.players); // expected: false
