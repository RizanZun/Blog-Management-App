import { useEffect, useState } from "react";
import type { Post } from "../types/Post";
import { getPosts } from "../services/backendless";
import { Link } from "react-router-dom";

const BlogFeeds = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    getPosts().then(setPosts);
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Blog Feeds</h1>

      {posts.map((post) => (
        <div key={post.objectId} className="border p-4 mb-4 rounded">
          <h2 className="text-xl font-semibold">{post.title}</h2>
          <p className="text-sm text-gray-500">By {post.author}</p>
          <p>{post.content.slice(0, 100)}...</p>
          <Link
            to={`/feeds/${post.objectId}`}
            className="text-blue-500"
          >
            Read More
          </Link>
        </div>
      ))}
    </div>
  );
};

export default BlogFeeds;