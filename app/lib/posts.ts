import { db } from '../lib/db';
import { postsTable } from '@/app/data/schemas/posts';
import type { Post } from '@/app/data/schemas/posts';
import { eq } from 'drizzle-orm';

export async function getAllPosts() {
  return db.select().from(postsTable).all();
}

export async function getPostById(id: number) {
  return await db.select().from(postsTable).where(eq(postsTable.id, id));
}
export async function deletePostById(id: number) {
  return await db.delete(postsTable).where(eq(postsTable.id, id));
}
export async function createPost(post: Post) {
  return await db.insert(postsTable).values(post);
}