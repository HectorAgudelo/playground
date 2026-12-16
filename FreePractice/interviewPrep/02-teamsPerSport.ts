type Team = { id: number; name: string; sport: string };

const teams: Team[] = [
  { id: 1, name: "Queens FC", sport: "soccer" },
  { id: 2, name: "Bronx Hoops", sport: "basketball" },
  { id: 3, name: "Astoria United", sport: "soccer" },
  { id: 4, name: "LIC Strikers", sport: "soccer" },
  { id: 5, name: "Harlem Dunk", sport: "basketball" },
];

// Count how many teams each sport has.
function teamsPerSport(teams: Team[]): Map<string, number> {
  // your plan (1–2 lines), then your code
  const sportsCount = new Map<string, number>();
  for (const team of teams) {
    if (sportsCount.has(team.sport)) {
      const current = sportsCount.get(team.sport)!;
      sportsCount.set(team.sport, current + 1);
    } else {
      sportsCount.set(team.sport, 1);
    }
  }
  return sportsCount;
}

console.log(teamsPerSport(teams)); // expected: Map(2) { 'soccer' => 3, 'basketball' => 2 }
console.log(teamsPerSport([])); // expected: Map(0) {}
