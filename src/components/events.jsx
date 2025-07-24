import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Events = () => {
  const [exams, setExams] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // ✅ Fetch Exams
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await axios.get("https://micr-fekl.onrender.com/api/exams");
        setExams(response.data);
      } catch (error) {
        console.error("Failed to fetch exams:", error);
      }
    };

    fetchExams();
  }, []);

  // ✅ Fetch Gallery
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await axios.get("https://micr-fekl.onrender.com/api/gallery");
        setGalleryImages(res.data);
      } catch (error) {
        console.error("Failed to fetch gallery:", error);
      }
    };

    fetchGallery();
  }, []);

  // ✅ Fetch Notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("https://micr-fekl.onrender.com/api/notifications");
        setNotifications(res.data); // Expected array of { message: string }
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      }
    };

    fetchNotifications();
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
      {/* ✅ Notification Bar */}
      <div className="bg-blue-100 text-blue-800 p-3 rounded mb-8 shadow">
        {notifications.length > 0 ? (
          <Slider {...notificationSettings}>
            {notifications.map((note, index) => (
              <div key={index} className="text-center text-base font-medium">
                {note.message}
              </div>
            ))}
          </Slider>
        ) : (
          <p className="text-center text-blue-600 font-medium">No notifications</p>
        )}
      </div>

      {/* ✅ Upcoming Exams */}
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Upcoming Exams
      </h2>

      {exams.length > 0 ? (
        <Slider {...examSettings}>
          {exams.map((exam, index) => (
            <div key={exam._id || index} className="px-3">
              {exam.link ? (
                <a
                  href={exam.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer">
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                      {exam.examSubject || "Exam Image"}
                    </div>
                    <div className="p-4 min-h-50">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {exam.examName}
                      </h3>
                      <p className="text-sm text-gray-500 mb-2">
                        {new Date(exam.examDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-600">{exam.content}</p>
                    </div>
                  </div>
                </a>
              ) : (
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                    {exam.examSubject || "Exam Image"}
                  </div>
                  <div className="p-4 min-h-50">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {exam.examName}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">
                      {new Date(exam.examDate).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-600">{exam.content}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </Slider>
      ) : (
        <p className="text-center text-gray-500">Loading exams...</p>
      )}

      {/* ✅ Event Gallery */}
      <h2 className="text-3xl font-bold text-center mt-16 mb-6 text-gray-800">
        Event Gallery
      </h2>

      {galleryImages.length > 0 ? (
        <Slider {...gallerySettings}>
          {galleryImages.map((img, index) => (
            <div key={index} className="px-2">
              <div className="rounded-lg overflow-hidden shadow hover:shadow-md transition duration-300">
                <img
                  src={img.imageUrl}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <p className="text-center text-gray-500">No gallery images available.</p>
      )}
    </div>
  );
};

export default Events;
