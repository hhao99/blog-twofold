import { posts } from './posts.json' assert { type: "json" };
import { postsTable } from './schemas/posts';
import { db } from '../lib/db';

async function main() {
  const posts2 = posts.map((post) => ({
  ...post,
  createdAt: Date.now(),
  updatedAt: Date.now(),
}));
  await db.insert(postsTable).values(posts2);
  console.log('Seeded posts:', posts.length);
}

main();