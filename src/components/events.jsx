import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Events = () => {
  const [exams, setExams] = useState([]);

  const notifications = [
    "New Mock Exams Available!",
    "FRCR 2B Registration Open Now!",
    "Join our Radiology Webinar this Sunday!",
  ];

  const galleryImages = [
    "/images/gallery1.jpg",
    "/images/gallery2.jpg",
    "/images/gallery3.jpg",
    "/images/gallery4.jpg",
  ];

  // ✅ Fetch upcoming exams from API
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await axios.get("https://micr-fekl.onrender.com/api/exams"); // <-- Replace with actual endpoint
        setExams(response.data); // assuming the response is an array
      } catch (error) {
        console.error("Failed to fetch exams:", error);
      }
    };

    fetchExams();
  }, []);

  const notificationSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 300,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const examSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  const gallerySettings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="bg-gray-50 py-10 px-4 sm:px-6 lg:px-20 mt-20">
      {/* Notification Bar */}
      <div className="bg-blue-100 text-blue-800 p-3 rounded mb-8 shadow">
        <Slider {...notificationSettings}>
          {notifications.map((note, index) => (
            <div key={index} className="text-center text-base font-medium">
              {note}
            </div>
          ))}
        </Slider>
      </div>

      {/* Upcoming Exams */}
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Upcoming Exams
      </h2>

      {exams.length > 0 ? (
        <Slider {...examSettings}>
          {exams.map((exam, index) => (
            <div key={exam._id || index} className="px-3">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                  {/* Optional static placeholder or examSubject */}
                  {exam.examSubject || "Exam Image"}
                </div>
                <div className="p-4 min-h-50">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {exam.examName}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    {new Date(exam.examDate).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-600 mb-2">
                    {exam.content}
                  </p>
                  <button className="text-sm text-blue-600 hover:underline font-medium">
                    Read More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <p className="text-center text-gray-500">Loading exams...</p>
      )}

      {/* Gallery */}
      <h2 className="text-3xl font-bold text-center mt-16 mb-6 text-gray-800">
        Event Gallery
      </h2>
      <Slider {...gallerySettings}>
        {galleryImages.map((src, index) => (
          <div key={index} className="px-2">
            <div className="rounded-lg overflow-hidden shadow hover:shadow-md transition duration-300">
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Events;
