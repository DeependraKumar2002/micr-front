import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaPenFancy, FaBookOpen } from 'react-icons/fa';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import aboutImg from '../assets/images/about-image.png'; //
import carousel1 from "../assets/images/carousel-1.jpg";
import carousel2 from "../assets/images/carousel-2.jpg";
import carousel3 from "../assets/images/carousel-3.jpg";

const Carousel = () => {
  const sliderRef = React.useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    pauseOnHover: false,
  };

  const slides = [
    {
      image: carousel2,
      title: "Welcome to the Masters In Clinical Radiology (MICR)",
      subtitle:
        "Advancing Excellence in Radiology Through Rigorous Global-Standard Assessment.",
      buttons: [
        { label: "WHY MICR", variant: "primary", href: "/whymicr" },
        { label: "JOIN NOW", variant: "light", href: "/signin" },
      ],
    },
    {
      image: carousel1,
      title: "Achieve Excellence in Radiology with MICR",
      subtitle: "A Globally Ambitious Academic Assessment by ICRI.",
      buttons: [
        { label: "EVENTS", variant: "primary", href: "/events" },
        { label: "BLOGS", variant: "light", href: "/blog" },
      ],
    },
    {
      image: carousel3,
      title: "",
      subtitle: (
        <div className="space-y-5 text-xs sm:text-sm md:text-base leading-relaxed">
         

          <div>
            <h3 className="font-semibold text-xl text-[#3fb3fb]">Step 1: Foundational Sciences</h3>
            <ul className="list-disc list-inside pl-4 space-y-1">
              <li>
                <span className="font-semibold text-white">Module 1A: Radiological Anatomy</span>
              </li>
              <li>
                <span className="font-semibold text-white">Module 1B: Radiological Physics</span>
                <p className="ml-4 text-xs sm:text-sm ">
                  Gain a strong base in anatomical and physical principles critical for diagnostic imaging.
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-xl text-[#3fb3fb]">Step 2: Clinical Reasoning</h3>
            <ul className="list-disc list-inside pl-4 space-y-1">
              <li>
                <span className="font-semibold white">
                  CORE: Clinically Oriented Reasoning and Evaluation
                </span>
                <p className="ml-4 text-xs sm:text-sm">
                  Sharpen your clinical judgment with case-based problem-solving and applied knowledge.
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-xl  text-[#3fb3fb]">Step 3: Advanced Competency</h3>
            <ul className="list-disc list-inside pl-4 space-y-1">
              <li>
                <span className="font-semibold text-white">
                  3A: A1 – Essential Radiology & A2 – Long Cases
                </span>
              </li>
              <li>
                <span className="font-semibold  text-white">3B: Viva and OSCE</span>
                <p className="ml-4 text-xs sm:text-sm">
                  Demonstrate advanced understanding and decision-making skills in radiology practice through
                  structured long cases and oral assessments.
                </p>
              </li>
            </ul>
          </div>
        </div>
      ),
      buttons: [],
    },
  ];

  return (
    <div className="relative w-full ">
      {/* Left Arrow */}
      <button
        onClick={() => sliderRef.current?.slickPrev()}
        className="hidden md:block absolute left-4 top-1/2 transform -translate-y-1/2 z-10 text-white p-2 rounded-full hover:bg-white hover:text-black transition border border-white bg-transparent"
      >
        <FaChevronLeft size={18} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => sliderRef.current?.slickNext()}
        className="hidden md:block absolute right-4 top-1/2 transform -translate-y-1/2 z-10 text-white p-2 rounded-full hover:bg-white hover:text-black transition border border-white bg-transparent"
      >
        <FaChevronRight size={18} />
      </button>

      <Slider ref={sliderRef} {...settings}>
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className="relative h-[500px] sm:h-[500px] md:h-[650px] lg:h-[620px] w-full overflow-hidden"
          >
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={`Slide ${idx + 1}`}
                className="w-full h-full object-cover scale-105 opacity-60"
              />
            </div>

            <div className="absolute inset-0 bg-black/70 flex items-center">
              <div className="container mx-auto px-5 md:px-12 lg:px-20">
                <div className="max-w-2xl text-left text-white space-y-4 font-serif">
                  {slide.title && (
                    <h2 className="text-2xl md:text-5xl font-bold text-[#3fb3fb]">
                      {slide.title}
                    </h2>
                  )}

                  {typeof slide.subtitle === "string" ? (
                    <p className="text-sm md:text-lg">{slide.subtitle}</p>
                  ) : (
                    slide.subtitle
                  )}

                  {slide.buttons.length > 0 && (
                    <div className="flex flex-wrap gap-3 mt-4">
                      {slide.buttons.map((btn, bIdx) => (
                        <a
                          key={bIdx}
                          href={btn.href}
                          className={`py-2 px-5 rounded font-medium border transition duration-300 ${
                            btn.variant === "primary"
                              ? "border-blue-600 text-white bg-blue-600 hover:bg-blue-700"
                              : "border-white text-white bg-transparent hover:bg-white hover:text-[#00142a]"
                          }`}
                        >
                          {btn.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
  
          </div>
        ))}
      </Slider>
      
    </div>
  );
};

export default Carousel;
