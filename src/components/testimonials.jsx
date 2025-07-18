import React from "react";
import Slider from "react-slick";
import { FaQuoteLeft } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
// ✅ Imported images
import MichaelImage from "../assets/images/test1.PNG";
import DianeImage from "../assets/images/test2.PNG";
import AllisonImage from "../assets/images/test4.PNG";

const testimonialsData = [
  {
    name: "Michael",
    company: "MDS Manufacturing",
    image: MichaelImage,
    text: "MICR has completely transformed the way we prepare our radiology staff for advanced certifications. The structured resources and real-time support made it easy to stay on track. Highly recommend MICR for any medical institution focused on excellence."
   },
  {
    name: "Diane",
    company: "ABC Rentals",
    image: DianeImage,
    text: "We’ve collaborated with many organizations, but MICR stands out for its dedication to quality learning. The webinars, case studies, and exam-focused content helped our team members boost both confidence and results."
   },
  {
    name: "Allison",
    company: "Grand Party Rental",
    image: AllisonImage,
    text: "As a student, finding the right platform for focused preparation can be overwhelming. MICR gave me not just the tools but the motivation to keep going. I passed my fellowship entrance thanks to their detailed modules!"
   },
];

const Testimonials = () => {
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
             Join a vibrant network of professionals and peers. Share insights, exchange ideas, and collaborate to achieve more together. Whether you're just starting out or well-established, there's always someone to connect with and learn from.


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
              <div key={index} className="px-4">
                <div className="bg-white text-[#001428]  shadow-lg overflow-hidden flex flex-col items-center text-center p-6 md:flex-row">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-70 h-70 rounded-full object-cover border-4 border-blue-200 mb-4"
                  />
                  <div className="relative w-80 ml:30 md:ml-0 flex flex-col items-center justify-center">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-500 text-white p-2 rounded-full shadow text-2xl">
                      <FaQuoteLeft />
                    </div>
                    <p className=" mt-8 mb-4">{testimonial.text}</p>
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
