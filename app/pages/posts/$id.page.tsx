import { PageProps } from "@twofold/framework/types";
import { getPostById, deletePostById} from "@/app/lib/posts";
import { deletePost } from "@/app/actions/posts";
export default async function PostPage({params}: PageProps<'id'>) {

  
  const post = await getPostById(parseInt(params.id));
  if (!post[0]) {
    return (
      <footer className="w-full border-t bg-white text-center text-sm text-gray-500 py-4">
        <p>Post not found</p>
      </footer>
    );
  }
  return (
    <div className="w-full border-t bg-white text-center text-sm text-gray-500 py-4">
      <h3>{post[0].title}</h3>
      <p>{post[0].content}</p>
      <form action={deletePost}  className="mt-4">
        <input type="hidden" name="id" value={post[0].id} />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
          Delete
        </button>
      </form>
    </div>
  );
}