import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Post } from "../types/Post";
import { getPostById } from "../services/backendless";

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    if (id) {
      getPostById(id).then(setPost);
    }
  }, [id]);

  if (!post) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="text-gray-500 mb-4">
        By {post.author} |{" "}
        {new Date(post.publishedDate).toLocaleDateString()}
      </p>
      <p>{post.content}</p>
    </div>
  );
};

export default BlogDetail;