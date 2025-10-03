import { createPost } from "@/app/actions/posts";
import MDEditor  from "../components/posts/mdeditor";
export default function NewPostPage() {
  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">Create New Post</h1>
      <form action={createPost} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="title">
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="description">
            Description
          </label>
          <input
            type="text"
            id="description"
            name="description"
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
            
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="content">
            Content
          </label>
          {/* <textarea
            id="content"
            name="content"
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
            rows={5}
          ></textarea> */}
          <MDEditor />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Create Post
        </button>
      </form>
    </div>
  );
}
