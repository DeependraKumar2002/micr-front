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
        console.log("API response:", response.data);
        setPosts(response.data); // assuming response.data is the array of blog objects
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
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Blogs</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : posts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post) => (
            <Link
              to={`/blogs/${post._id}`}
              key={post._id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-transform transform hover:scale-105 duration-300"
            >
              {/* Image */}
              {post.image && (
                <img
                  src={
                    post.image.startsWith("http")
                      ? post.image
                      : `https://micr-fekl.onrender.com/${post.image}`
                  }
                  alt={post.title}
                  className="w-full h-40 object-cover"
                />
              )}

              {/* Blog Details */}
              <div className="p-4">
                <p className="text-sm text-gray-500 font-medium mb-1">
                  {post.organization || "MICR"}
                </p>
                <p className="text-xs text-gray-400 mb-2">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <h3 className="text-md font-semibold text-gray-800 leading-snug">
                  {post.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">No blogs available.</p>
      )}
    </div>
  );
};

export default Blog;
