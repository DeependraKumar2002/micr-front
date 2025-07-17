import React from "react";
import aboutImage from "../assets/images/navlogo.png";
// import MissionImg from "../assets/images/mission.png";
import visionImage from "../assets/images/vision.png";
import { FaPhoneAlt, FaQuestionCircle } from "react-icons/fa";

const AboutUs = () => {
  return (
    <>
      {/* About MICR Section */}
      <section className="group bg-[#f9f9f9] py-10 sm:py-12 transform transition duration-500 hover:scale-[1.02]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left Text */}
          <div className="flex-1 text-center lg:text-left mt-20">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001428] mb-3">
              About MICR
            </h2>
            <div className="text-gray-800 text-xs sm:text-sm space-y-3">
              <h3 className="text-sm font-semibold">
                Masters In Clinical Radiology (MICR)
              </h3>
              <h4 className="italic font-medium text-xs">
                An initiative by the Indian College of Radiology and Imaging (ICRI)
              </h4>
              <p>
                The <strong>Masters In Clinical Radiology (MICR)</strong> is a prestigious academic degree awarded by the
                <strong> Indian College of Radiology and Imaging (ICRI)</strong> — the academic wing of the
                <strong> Indian Radiological and Imaging Association (IRIA)</strong>. It is a hallmark of academic and clinical excellence in Radiology and Imaging.
              </p>
              <p>
                MICR is not just a qualification; it is a benchmark of
                <strong> academic rigor, international standards, and clinical competence</strong>. The degree is awarded after a multi-stage exam conducted by ICRI. While not recognized by any government body yet, MICR aspires for national and international acclaim.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="/whymicr"
                className="flex items-center justify-center gap-1 bg-teal-700 text-white px-4 py-2 rounded-full text-xs shadow hover:bg-teal-800 transition"
              >
                <FaQuestionCircle className="text-sm" />
                Why MICR?
              </a>
              <a
                href="/contact"
                className="flex items-center justify-center gap-1 bg-[#fb573f] text-white px-4 py-2 rounded-full text-xs shadow hover:bg-[#e4472d] transition"
              >
                <FaPhoneAlt className="text-sm" />
                Free Consultation
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 overflow-hidden rounded-xl">
            <img
              src={aboutImage}
              alt="MICR About"
              className="w-32 sm:w-44 md:w-48 lg:w-full max-w-xs mx-auto transform transition duration-500 group-hover:scale-125"
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="group bg-white py-10 sm:py-12 transform transition duration-500 hover:scale-[1.02]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left Image */}
          <div className="flex-1 overflow-hidden rounded-xl">
            <img
               src="/images/mission.png"
              alt="Our Mission"
              className="w-32 sm:w-44 md:w-48 lg:w-full max-w-xs mx-auto transform transition duration-500 group-hover:scale-125"
            />
          </div>

          {/* Right Text */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001428] mb-3">
              Our Mission
            </h2>
            <ul className="text-gray-800 text-xs sm:text-sm list-disc list-inside space-y-3 max-w-2xl mx-auto lg:mx-0">
              <li>
                To develop and deliver a Radiology examination of international standard, tailored to the needs of modern-day radiologists.
              </li>
              <li>
                To set a uniform, advanced benchmark for radiological evaluation in India and abroad.
              </li>
              <li>
                To ensure continuous improvement in content, delivery, and assessment by routine academic audits and peer review.
              </li>
              <li>
                To support lifelong learning and foster a culture of academic excellence and clinical reasoning among radiologists.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="group bg-[#f9f9f9] py-10 sm:py-12 transform transition duration-500 hover:scale-[1.02]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left Text */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001428] mb-3">
              Our Vision
            </h2>
            <p className="text-gray-800 text-xs sm:text-sm max-w-2xl mx-auto lg:mx-0">
              To Establish MICR as a globally respected academic qualification in Radiology and Imaging by promoting excellence, consistency, and innovation in radiological education and assessment.
            </p>
          </div>

          {/* Right Image */}
          <div className="flex-1 overflow-hidden rounded-xl">
            <img
              src={visionImage}
              alt="Our Vision"
              className="w-32 sm:w-44 md:w-48 lg:w-full max-w-xs mx-auto transform transition duration-500 group-hover:scale-125"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
