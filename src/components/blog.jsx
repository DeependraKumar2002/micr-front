import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get("https://micr-fekl.onrender.com/api/blogs");
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-8 lg:px-24 mt-20 min-h-screen">
      <div className="text-center my-12">
        <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-purple-700 bg-purple-100 rounded-full">
          Our blog
        </span>
        <h2 className="text-4xl font-bold text-gray-900">
          Resources and insights
        </h2>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : posts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post) => {
            const isExternal = post.link && post.link.startsWith("http");

            const BlogCardContent = (
              <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-transform transform hover:scale-105 duration-300">
                {/* Image */}
                {post.image && (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-40 object-cover"
                  />
                )}

                {/* Blog Details */}
                <div className="p-4">
                  <p className="text-sm text-gray-500 font-medium mb-1">
                    {post.title || "MICR"}
                  </p>
                  <p className="text-xs text-gray-400 mb-2">
                    {new Date(post.publishDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <div
                    className="prose mt-2 text-sm text-gray-700 line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                  <div className="mt-4">
                    <button className="text-sm text-blue-600 hover:underline font-medium">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            );

            return isExternal ? (
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                key={post._id}
              >
                {BlogCardContent}
              </a>
            ) : (
              <Link to={`/blogs/${post._id}`} key={post._id}>
                {BlogCardContent}
              </Link>
            );
          })}
        </div>
      ) : (
        <p className="text-center text-gray-600">No blogs available.</p>
      )}
    </div>
  );
};

export default Blog;
