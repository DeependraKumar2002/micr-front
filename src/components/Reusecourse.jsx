import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaThumbsUp } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const courseData = {
  'pmp-certification-training': {
    title: "PMP® Certification Training",
    instructor: "John Doe",
    startDate: "2nd Aug '25",
    enrolled: "153,672 already enrolled",
    rating: 4.7,
    reviews: "21,372 reviews",
    liked: "92%",
    duration: "4 Weeks",
    level: "Intermediate level",
    time: "4 weeks at 8 hours/week",
    modules: "6 modules",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    learnings: [
      "Master project management fundamentals including scope, cost, time, and quality.",
      "Prepare for PMP® certification with hands-on projects.",
      "Understand agile methodologies and their application.",
      "Gain experience with tools like MS Project and JIRA."
    ]
  },
  'advanced-executive-program-in-cybersecurity': {
    title: "Advanced Executive Program in Cybersecurity",
    instructor: "Dr. Alice Gupta",
    startDate: "6th Aug '25",
    enrolled: "97,431 already enrolled",
    rating: 4.6,
    reviews: "12,642 reviews",
    liked: "95%",
    duration: "6 Months",
    level: "Advanced level",
    time: "6 months at 6 hours/week",
    modules: "10 modules",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    learnings: [
      "Understand the cybersecurity landscape and threat models.",
      "Learn risk management, network security, and ethical hacking.",
      "Gain hands-on experience with SIEM tools.",
      "Prepare for top industry certifications like CISSP."
    ]
  },
  'certified-scrummaster-csm': {
    title: "Certified ScrumMaster® (CSM)",
    instructor: "Michael Smith",
    startDate: "2nd Aug '25",
    enrolled: "42,891 already enrolled",
    rating: 4.8,
    reviews: "5,348 reviews",
    liked: "97%",
    duration: "3 Days",
    level: "Beginner level",
    time: "3 days full-time",
    modules: "3 modules",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    learnings: [
      "Understand Scrum roles, events, and artifacts.",
      "Develop servant-leadership and team facilitation skills.",
      "Apply Scrum in real-world agile projects.",
      "Prepare for ScrumMaster® certification exam."
    ]
  }
};

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Reusecourse = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const course = courseData[slug];

  useEffect(() => {
    if (!course) {
      window.location.href = '/404'; // Or show fallback
    }
  }, [slug]);

  const handleEnroll = () => {
    if (!isAuthenticated) {
      // Redirect to signin page with return URL
      navigate('/signin', { state: { from: `/programs/${slug}` } });
      return;
    }
    
    // If user is authenticated, redirect to payment page
    navigate(`/payment/${slug}`);
  };

  if (!course) return null;

  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-4">
          <img src={course.image} alt="Logo" className="h-10" />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-2">{course.title}</h1>
        <p className="text-sm text-gray-600 mb-4">
          This course is part of multiple programs.{' '}
          <a href="#" className="text-blue-600 underline">Learn more</a>
        </p>

        <div className="flex items-center gap-2 mb-6">
          <img src="#" alt="Instructor" className="w-8 h-8 rounded-full" />
          <p className="text-sm">
            Instructor: <a href="#" className="text-blue-600 underline">{course.instructor}</a>
          </p>
        </div>

        <button
          onClick={handleEnroll}
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition duration-200 mb-2"
        >
          Enroll for ₹999
          <span className="block text-xs font-normal">Starts {course.startDate}</span>
        </button>

        <p className="text-sm text-gray-700 mb-1">{course.enrolled}</p>
        <p className="text-sm text-gray-600">
          Included with <span className="font-semibold text-blue-600">Coursera Plus</span>
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-5 gap-4 bg-white p-6 rounded shadow">
          <div>
            <h3 className="font-semibold">{course.modules}</h3>
            <p className="text-sm text-gray-500">
              Gain insight into a topic and learn the fundamentals.
            </p>
          </div>
          <div>
            <h3 className="font-semibold flex items-center">
              {course.rating} <FaStar className="text-yellow-400 ml-1" />
            </h3>
            <p className="text-sm text-gray-500">({course.reviews})</p>
          </div>
          <div>
            <h3 className="font-semibold">{course.level}</h3>
            <p className="text-sm text-gray-500">Recommended experience</p>
          </div>
          <div>
            <h3 className="font-semibold">Flexible schedule</h3>
            <p className="text-sm text-gray-500">{course.time}</p>
          </div>
          <div>
            <h3 className="font-semibold flex items-center">
              {course.liked} <FaThumbsUp className="text-blue-600 ml-1" />
            </h3>
            <p className="text-sm text-gray-500">Most learners liked this course</p>
          </div>
        </div>

        <div className="mt-8 border-b">
          <ul className="flex gap-6 text-sm font-semibold">
            <li className="pb-2 border-b-2 border-blue-600 text-blue-600">About</li>
            <li className="text-gray-500 hover:text-blue-600 cursor-pointer">Outcomes</li>
            <li className="text-gray-500 hover:text-blue-600 cursor-pointer">Modules</li>
          </ul>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-bold mb-2">What you'll learn</h2>
          <ul className="list-disc pl-6 text-sm space-y-2 text-gray-700">
            {course.learnings.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Reusecourse;
