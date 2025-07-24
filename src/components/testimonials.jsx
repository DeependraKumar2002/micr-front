import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import axios from "axios";

const Testimonials = () => {
  const [testimonialsData, setTestimonialsData] = useState([]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await axios.get("https://micr-fekl.onrender.com/api/testimonials");
        setTestimonialsData(res.data);
      } catch (error) {
        console.error("Failed to fetch testimonials:", error);
      }
    };
    fetchTestimonials();
  }, []);

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  return (
    <div className="bg-[#033373] py-16 text-white px-4 sm:px-8 lg:px-24 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
        {/* Left Text Section */}
        <div className="md:col-span-2">
          <div className="flex flex-col items-start">
            <div className="bg-blue-400 text-white p-4 rounded-full mb-6">
              <FaQuoteLeft size={32} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Connect with other members
            </h2>
            <p className="text-sm md:text-base text-white/80 mb-6">
              Join a vibrant network of professionals and peers. Share insights,
              exchange ideas, and collaborate to achieve more together. Whether
              you're just starting out or well-established, there's always
              someone to connect with and learn from.
            </p>
            <Link
              to="/contact"
              className="text-white text-sm font-semibold underline hover:text-blue-300"
            >
              Connect now →
            </Link>
          </div>
        </div>

        {/* Slider Section */}
        <div className="md:col-span-3 w-full">
          <Slider {...settings}>
            {testimonialsData.map((testimonial, index) => (
              <div key={index} className="px-2 sm:px-4">
                <div className="bg-white text-[#001428] shadow-lg overflow-hidden rounded-lg flex flex-col md:flex-row items-center p-6 space-y-4 md:space-y-0 md:space-x-6">
                  <div className="flex-shrink-0">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-42 h-42 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full object-cover border-4 border-blue-200 mx-auto"
                    />
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="flex justify-center md:justify-start">
                      <div className="bg-blue-500 text-white p-2 rounded-full shadow text-2xl mb-2">
                        <FaQuoteLeft />
                      </div>
                    </div>
                    <p className="text-lg font-bold">{testimonial.name}</p>
                    <h4 className="text-base mt-2">{testimonial.content}</h4>
                    <div className="flex justify-center md:justify-start mt-2 space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={`${
                            testimonial.rating >= star
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-500 italic text-sm mt-2">{testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
