type Post = { id: number; athlete: string; text: string };

const posts: Post[] = [
  { id: 1, athlete: "Mia", text: "Hat trick today!" },
  { id: 2, athlete: "Leo", text: "New boots" },
  { id: 3, athlete: "Mia", text: "Training at 6am" },
  { id: 4, athlete: "Ana", text: "Game day" },
  { id: 5, athlete: "Mia", text: "Won the final" },
];

// Count how many posts each athlete has.
function postsPerAthlete(posts: Post[]): Map<string, number> {
  const postTally = new Map<string, number>();
  for (const post of posts) {
    const currentTally = postTally.get(post.athlete) ?? 0;
    postTally.set(post.athlete, currentTally + 1);
  }

  return postTally;
}

console.log(postsPerAthlete(posts)); // expected: Map(3) { 'Mia' => 3, 'Leo' => 1, 'Ana' => 1 }
console.log(postsPerAthlete([])); // expected: Map(0) {}
