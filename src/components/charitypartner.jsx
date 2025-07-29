import React from "react";
import { useNavigate } from "react-router-dom";
import aboutImg from "../assets/images/about-image.png";
import { FaPenFancy, FaBookOpen } from "react-icons/fa";

const micrReasons = [
  "MICR is modeled on global radiology standards, ensuring international-level credibility.",
  "It focuses purely on assessment, empowering candidates to learn independently while using ICRI’s extensive academic support.",
  "ICRI ensures that MICR stays up to date through expert academic reviews and audits.",
];

const CharityPartner = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white text-gray-800 font-sans">

      {/* WHY MICR SECTION */}
      <section className="bg-gradient-to-br from-[#FDF8F1] to-[#ffffff] py-20 px-6 md:px-20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-extrabold text-[#1a1a1a] leading-tight mb-6">
            Why Choose <span className="text-orange-500">MICR?</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-16">
            MICR is not just an exam — it's a benchmark qualification crafted for the modern radiologist.
          </p>

          <div className="grid md:grid-cols-3 gap-10 text-left">
            {micrReasons.map((reason, index) => (
              <div
                key={index}
                className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition duration-300 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-3xl font-bold text-white bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                    {index + 1}
                  </div>
                  
                </div>
                <p className="text-gray-600 text-base leading-relaxed">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section className="py-20 bg-[#FAFAFA] px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* IMAGE */}
          <div className="rounded-2xl overflow-hidden shadow-lg group">
            <img
              src={aboutImg}
              alt="About MICR"
              className="w-full h-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* CONTENT */}
          <div>
            <h2 className="text-5xl font-bold text-[#0B1C39] leading-tight mb-6">
              Learning with <span className="text-orange-500">Purpose</span> <br />
              Guided by <span className="text-purple-500">Passion</span>
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              MICR brings together rigor, mentorship, and innovation to prepare radiologists for global success.
              Our resources are thoughtfully structured to balance independent learning and expert guidance.
            </p>

            <ul className="space-y-5 text-lg text-gray-700 mb-10">
              <li className="flex items-start gap-3 hover:text-orange-600 transition">
                <FaPenFancy className="text-orange-500 mt-1 text-xl" />
                Tailored coaching with real-time case feedback and performance reviews.
              </li>
              <li className="flex items-start gap-3 hover:text-purple-600 transition">
                <FaBookOpen className="text-purple-500 mt-1 text-xl" />
                Comprehensive support materials and updated learning pathways.
              </li>
            </ul>

            <button
              onClick={() => navigate("/whymicr")}
              className="bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-white font-semibold text-lg px-8 py-4 rounded-full shadow-md hover:scale-105 transition-all duration-300"
            >
              Learn More About MICR
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CharityPartner;
