
import { redirect } from "@twofold/framework/redirect";
import { flash } from "@twofold/framework/flash";
import { deletePostById } from "../lib/posts";
import { Post } from "../data/schemas/posts";

export async function deletePost(formData: FormData) {
  "use server";
  const id = parseInt(formData.get("id") as string);
  // Call the delete function from the posts library
  await deletePostById(id);
  flash("Post deleted successfully");
  redirect("/");
}
export async function createPost(formData: FormData) {
  "use server";
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const description = formData.get("description") as string;

  const post: Post = {
    title,
    content,
    description,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
  // Dynamically import the posts library to avoid circular dependencies
  const { createPost} = await import("../lib/posts");

  // Call the create function from the posts library
  await createPost( post );
  flash("Post created successfully");
  redirect("/");
}