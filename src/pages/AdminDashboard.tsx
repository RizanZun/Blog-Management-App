import { useEffect, useState } from "react";
import type{ Post } from "../types/Post";
import { getPosts, createPost, deletePost } from "../services/backendless";

const AdminDashboard = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<Post>({
    title: "",
    author: "",
    content: "",
    publishedDate: "",
  });

  const [error, setError] = useState<string>("");

  const fetchPosts = async () => {
    const data = await getPosts();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      setError("Title and Content cannot be empty.");
      return;
    }

    setError("");

    await createPost({
      ...form,
      publishedDate: new Date().toISOString(),
    });

    setForm({
      title: "",
      author: "",
      content: "",
      publishedDate: "",
    });

    fetchPosts();
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await deletePost(id);
    fetchPosts();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        {error && <p className="text-red-500">{error}</p>}

        <input
          type="text"
          placeholder="Title"
          className="w-full border p-2 rounded"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Author"
          className="w-full border p-2 rounded"
          value={form.author}
          onChange={(e) =>
            setForm({ ...form, author: e.target.value })
          }
        />

        <textarea
          placeholder="Content"
          className="w-full border p-2 rounded"
          rows={4}
          value={form.content}
          onChange={(e) =>
            setForm({ ...form, content: e.target.value })
          }
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Create Post
        </button>
      </form>

      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.objectId}
            className="border p-4 rounded flex justify-between"
          >
            <span>{post.title}</span>
            <button
              onClick={() => handleDelete(post.objectId)}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;