import React from "react";
import Slider from "react-slick";
import { FaQuoteLeft } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonialsData = [
  {
    name: "Michael",
    company: "MDS Manufacturing",
    image: "/images/testimonial-michael.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna.",
  },
  {
    name: "Diane",
    company: "ABC Rentals",
    image: "/images/testimonial-diane.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat.",
  },
  {
    name: "Allison",
    company: "Grand Party Rental",
    image: "/images/testimonial-allison.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut.",
  },
];

const Testimonials = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 200,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 800,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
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
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam
              nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.
            </p>
            <button className="text-white text-sm font-semibold underline hover:text-blue-300">
              Connect now →
            </button>
          </div>
        </div>

        {/* Slider Section */}
        <div className="md:col-span-3 w-full">
          <Slider {...settings}>
            {testimonialsData.map((testimonial, index) => (
              <div key={index} className="px-2">
                <div className="bg-white text-[#001428] rounded shadow overflow-hidden flex flex-col h-full">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="relative p-4 pt-6">
                    <div className="absolute -top-4 left-4 bg-blue-500 text-white p-2 rounded-full">
                      <FaQuoteLeft />
                    </div>
                    <p className="text-sm mb-4 mt-2">{testimonial.text}</p>
                    <h4 className="font-semibold text-base">{testimonial.name}</h4>
                    <p className="text-gray-500 italic text-sm">{testimonial.company}</p>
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
