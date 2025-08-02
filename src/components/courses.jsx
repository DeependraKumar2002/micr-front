import React from "react";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaClipboardCheck, FaClock, FaTrophy } from "react-icons/fa";

// Convert course title to slug
const slugify = (text) =>
  text.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-');

// Video Slides
const videoSources = [
  {
    src: "/course1.mp4",
    title: "Be a Leader in Your Field",
    subtitle: "Change, Adapt and Build with AI",
    description: "All our top programs include Generative AI components",
    button: { label: "Explore Programs", link: "/programs" }
  },
  {
    src: "/course2.mp4",
    title: "Get Certified. Get Ahead.",
    bullets: [
      "8,000,000 Careers advanced",
      "1,500 Live classes every month",
      "85% Report career success"
    ],
    button: { label: "Explore Programs", link: "/programs" }
  },
  {
    src: "/course3.mp4",
    title: "Unlock Unlimited Live Classes for Your Workforce",
    bullets: [
      "700+ Live classes monthly",
      "550+ Learning solutions",
      "100+ Hands-on projects with labs"
    ],
    button: { label: "Explore MICR Learning Hub+", link: "/hub" }
  }
];

// Course card data
const courseCards = [
  {
    image: "https://img.freepik.com/free-vector/project-management-concept_23-2148484058.jpg",
    title: "PMP® Certification Training",
    duration: "4 Weeks",
    start: "2nd Aug '25"
  },
  {
    image: "https://img.freepik.com/free-vector/cyber-security-concept_23-2148532223.jpg",
    title: "Advanced Executive Program in Cybersecurity",
    duration: "6 Months",
    start: "6th Aug '25"
  },
  {
    image: "https://img.freepik.com/free-vector/agile-methodology-concept-illustration_114360-7294.jpg",
    title: "Certified ScrumMaster® (CSM)",
    duration: "3 Days",
    start: "2nd Aug '25"
  }
];

const Courses = () => {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplaySpeed: 5000,
    pauseOnHover: false
  };

  return (
    <div className="w-full bg-white">
      {/* Hero Section with Video Slides */}
      <div className="relative w-full h-screen overflow-hidden">
        <Slider {...settings} className="h-full">
          {videoSources.map((item, index) => (
            <div key={index} className="relative h-screen">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={item.src} type="video/mp4" />
              </video>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 flex items-center px-6 md:px-20 z-10">
                <div className="text-white max-w-2xl space-y-5">
                  <h2 className="text-2xl md:text-4xl font-semibold">{item.title}</h2>
                  {item.subtitle && (
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                      {item.subtitle}
                    </h1>
                  )}
                  {item.description && (
                    <p className="text-base md:text-lg">{item.description}</p>
                  )}
                  {item.bullets && (
                    <ul className="space-y-2 text-lg">
                      {item.bullets.map((point, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <FaCheckCircle className="text-blue-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <button
                    onClick={() => navigate(item.button.link)}
                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-md transition"
                  >
                    {item.button.label}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Top Programs Section */}
      <section className="bg-gray-50 py-16 px-6 md:px-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Explore Our Top Programs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {courseCards.map((course, idx) => {
            const slug = slugify(course.title);
            return (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
              >
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-52 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-600">Duration: {course.duration}</p>
                  <p className="text-sm text-gray-600 mb-4">Cohort Starts: {course.start}</p>
                  <button
                    onClick={() => navigate(`/programs/${slug}`)}
                    className="text-blue-600 font-medium hover:underline"
                  >
                    View Program →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mock Test Section */}
      <section className="bg-white py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Practice with Mock Tests
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Assess your knowledge and prepare for certification exams with our comprehensive mock tests. 
              Get real-time feedback and detailed explanations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClipboardCheck className="text-2xl text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Real Exam Experience</h3>
              <p className="text-gray-600">Timed tests that simulate actual certification exam conditions</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-2xl text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Results</h3>
              <p className="text-gray-600">Get your score immediately with detailed explanations</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTrophy className="text-2xl text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Progress</h3>
              <p className="text-gray-600">Monitor your improvement over time</p>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => navigate('/mock-test')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              Start Mock Tests
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
