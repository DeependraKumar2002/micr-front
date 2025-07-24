import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Import your videos
import video1 from "/video1.mp4";
import video2 from "/video2.mp4";
import video3 from "/video3.mp4";

const Carousel = () => {
  const sliderRef = React.useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 10000,
    arrows: false,
    pauseOnHover: false,
  };

  const slides = [
    {
      video: video1,
      title: "Welcome to the Masters In Clinical Radiology (MICR)",
      subtitle:
        "Advancing Excellence in Radiology Through Rigorous Global-Standard Assessment.",
      buttons: [
        { label: "WHY MICR", variant: "primary", href: "/whymicr" },
        { label: "JOIN NOW", variant: "light", href: "/signin" },
      ],
    },
    {
      video: video2,
      title: "Achieve Excellence in Radiology with MICR",
      subtitle: "A Globally Ambitious Academic Assessment by ICRI.",
      buttons: [
        { label: "EVENTS", variant: "primary", href: "/events" },
        { label: "BLOGS", variant: "light", href: "/blog" },
      ],
    },
    {
      video: video3,
      title: "",
      subtitle: (
       <div className="space-y-8 text-left px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 max-w-4xl mx-auto mt-4 md:mt-8">
        
  {/* Step 1 */}
  <div>
    <h3 className="text-base sm:text-xl md:text-4xl font-semibold text-[#3fb3fb] mb-2">
      Step 1: Foundational Sciences
    </h3>
    <ul className="list-disc list-inside pl-4 space-y-2">
      <li>
        <span className="text-white text-sm sm:text-base md:text-2xl font-light">
          Module 1A: Radiological Anatomy
        </span>
      </li>
      <li>
        <span className="text-white text-sm sm:text-base md:text-2xl font-light">
          Module 1B: Radiological Physics
        </span>
        <p className="ml-4 text-gray-200 text-xs sm:text-sm md:text-base font-light mt-1">
          Gain a strong base in anatomical and physical principles critical for diagnostic imaging.
        </p>
      </li>
    </ul>
    
  </div>

  {/* Step 2 */}
  <div>
    <h3 className="text-base sm:text-xl md:text-4xl font-semibold text-[#3fb3fb] mb-2">
      Step 2: Clinical Reasoning
    </h3>
    <ul className="list-disc list-inside pl-4 space-y-2">
      <li>
        <span className="text-white text-sm sm:text-base md:text-2xl font-light ">
          CORE: Clinically Oriented Reasoning and Evaluation
        </span>
        <p className="ml-4 text-gray-200 text-xs sm:text-sm md:text-base font-light mt-1">
          Sharpen your clinical judgment with case-based problem-solving and applied knowledge.
        </p>
      </li>
    </ul>
  </div>

  {/* Step 3 */}
  <div>
    <h3 className="text-base sm:text-xl md:text-4xl font-semibold text-[#3fb3fb] mb-2">
      Step 3: Advanced Competency
    </h3>
    <ul className="list-disc list-inside pl-4 space-y-2">
      <li>
        <span className="text-white text-sm sm:text-base md:text-2xl font-light ">
          3A: A1 – Essential Radiology & A2 – Long Cases
        </span>
      </li>
      <li>
        <span className="text-white text-sm sm:text-base md:text-2xl font-light">
          3B: Viva and OSCE
        </span>
        <p className="ml-4 text-gray-200 text-xs sm:text-sm md:text-base font-light mt-1">
          Demonstrate advanced understanding and decision-making skills in radiology practice through
          structured long cases and oral assessments.
        </p>
      </li>
    </ul>
    
  </div>
  
</div>

      ),
      buttons: [
      
      ],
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
            className="relative h-screen w-full overflow-hidden"
          >
            {/* Video Background */}
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src={slide.video}
              autoPlay
              loop
              muted
              playsInline
            />

            {/* Dark Overlay + Text */}
            <div className="absolute inset-0 bg-black/60 flex items-center">
              <div className="container mx-auto px-5 md:px-12 lg:px-20">
                <div className="max-w-2xl text-left text-white space-y-4">
                  {slide.title && (
                    <h2 className="text-2xl md:text-8xl md:w-200 font-bold text-[#3fb3fb]">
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
