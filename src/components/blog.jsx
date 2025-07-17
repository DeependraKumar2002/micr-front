import React from "react";
import { Link } from "react-router-dom";
import blog1 from "../assets/images/blog1.jpg";
import blog2 from "../assets/images/blog2.jpg";
import blog3 from "../assets/images/blog3.jpg";
import blog4 from "../assets/images/blog4.jpg";
import blog5 from "../assets/images/blog5.jpg";

const posts = [

  {
    id: "Fscr-2a-journey",
    title: "How I Passed FRCR 2A with Revise Radiology — with Dr Ingyin Khat Thwe",
    date: "July 4th, 2025",
    org: "Revise Radiology",
    image: blog1,
  },
  {
    id: "frcr-2b-viva-tips",
    title: "What to Expect on FRCR 2B Viva Day: Tips from Everlight–South West Faculty",
    date: "June 17th, 2025",
    org: "Revise Radiology",
    image: blog2,
  },
  {
    id: "frcr-2b-guide-2025",
    title: "Your 2025 FRCR 2B Guide: Strategies & Success for the Vivas",
    date: "May 20th, 2025",
    org: "Revise Radiology",
    image: blog3,
  },
  {
    id: "how-to-pass-frcr2b",
    title: "How to Pass the FRCR 2B Exam",
    date: "April 16th, 2025",
    org: "Revise Radiology",
    image: blog4,
  },
  {
    id: "subscription-updates",
    title: "Exciting Updates to Our FRCR Subscriptions: Better Quality, Better Learning!",
    date: "March 12th, 2025",
    org: "Revise Radiology",
    image: blog5,
  },
];

const Blog = () => {
  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-8 lg:px-24 mt-20">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Blogs
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {posts.map((post) => (
          <Link
            to={`#${post.id}`}
            key={post.id}
            className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-transform transform hover:scale-105 duration-300"
          >
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-40 object-cover"
              />
            )}
            <div className="p-4">
              <p className="text-sm text-gray-500 font-medium mb-1">
                {post.org}
              </p>
              <p className="text-xs text-gray-400 mb-2">{post.date}</p>
              <h3 className="text-md font-semibold text-gray-800 leading-snug">
                {post.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Blog;
