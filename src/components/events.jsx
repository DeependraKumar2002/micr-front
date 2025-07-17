import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Events = () => {
  const notifications = [
    "New Mock Exams Available!",
    "FRCR 2B Registration Open Now!",
    "Join our Radiology Webinar this Sunday!",
    "Hello,Guys"
    
  ];

  const exams = [
    {
      title: "FRCR 2A Anatomy Exam",
      date: "August 12, 2025",
      image: "/images/exam1.jpg",
    },
    {
      title: "FRCR 2B Viva",
      date: "September 5, 2025",
      image: "/images/exam2.jpg",
    },
    {
      title: "Mock OSCE Practice Round",
      date: "August 25, 2025",
      image: "/images/exam3.jpg",
    },
  ];

  const galleryImages = [
    "/images/gallery1.jpg",
    "/images/gallery2.jpg",
    "/images/gallery3.jpg",
    "/images/gallery4.jpg",
  ];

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
    autoplaySpeed: 3000,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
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
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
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
      
      <Slider {...examSettings}>
        {exams.map((exam, index) => (
          <div key={index} className="px-3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
              <img
                src={exam.image}
                alt={exam.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {exam.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{exam.date}</p>
                <button className="text-sm text-blue-600 hover:underline font-medium">
                  Read More →
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>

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
