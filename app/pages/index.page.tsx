import { Suspense } from "react";
import { getAllPosts } from "../lib/posts";
import type { Post } from "../data/schemas/posts";
export default async function Page() {
  const posts = await getAllPosts();

  const postList = posts.map((post: Post) => (
    
    <div key={post.id} className="border-b py-4">
      <a href={`/posts/${post.id}`} className="text-blue-500 hover:underline">
        <h2 className="text-2xl font-bold">{post.title}</h2>
      </a>
      <p>{post.description}</p>
      <p className="text-sm text-gray-500">
        This post was created at {new Date(post.createdAt).toLocaleString("en-US")}
      </p>
    </div>
  ));
  return (
    <>
      <title>Welcome to Twofold</title>
      <div className="flex justify-end  mb-6">
        <a href="/newpost" className="text-blue-500 hover:underline">Create New Post</a>
      </div>
      <Suspense fallback={<div>Loading posts...</div>}>
        {postList}
      </Suspense>
    </>
  );
}
  