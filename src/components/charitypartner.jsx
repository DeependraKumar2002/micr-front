import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import this
import aboutImg from "../assets/images/about-image.png";
import { FaPenFancy, FaBookOpen } from "react-icons/fa";

const micrReasons = [
  "Modeled on international benchmarks, MICR delivers a level of academic rigor equivalent to established postgraduate radiology qualifications worldwide.",
  "Unlike traditional degrees, MICR is a pure assessment-based qualification. However, candidates are encouraged to utilize the vast array of academic resources offered by ICRI.",
  "ICRI is committed to continuous review and academic audits to keep the MICR process current with evolving trends in Radiology.",
];

const CharityPartner = () => {
  const navigate = useNavigate(); // ✅ Define the navigate function

  return (
    <div className="transition-transform duration-500 hover:scale-[1.02]">
      {/* MICR Reasons Section */}
      <div className="bg-white text-black hover:bg-linear-to-r from-cyan-100 py-8 px-6 md:px-20 transition-all duration-500">
        <h2 className="text-2xl md:text-4xl font-bold text-center leading-snug mb-6">
          REASONS WHY YOU <br />
          SHOULD GO FOR THE MICR
        </h2>

        <div className="max-w-4xl mx-auto">
          {micrReasons.map((reason, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-start md:items-center py-4 border-b border-gray-300"
            >
              <div className="text-black font-semibold text-xl w-12 mb-2 md:mb-0">{`0${index + 1}`}</div>
              <p className="text-sm md:text-base text-black leading-relaxed">
                {reason}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* About Us Section */}
      <section className="py-16 px-4 md:px-20 bg-gray-100 hover:bg-purple-100 ">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image Left */}
          <div>
            <img src={aboutImg} alt="About Illustration" className="w-full" />
          </div>

          {/* Content Right */}
          <div>
           
            <h2 className="text-4xl font-bold text-[#0b1c39] leading-tight mb-4">
              Learning with Love <br /> and Laughter
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Fifth saying upon divide divide rule for deep their female all hath brind.
              Days and beast greater grass signs abundantly have greater also days years under brought moveth.
            </p>

            <ul className="space-y-4 text-gray-700 mb-6">
              <li className="flex items-start">
                <FaPenFancy className="text-orange-500 mt-1 mr-3" />
                Him lights given i heaven second yielding seas gathered wear
              </li>
              <li className="flex items-start">
                <FaBookOpen className="text-orange-500 mt-1 mr-3" />
                Fly female them whales fly them day deep given night.
              </li>
            </ul>

            <button
              onClick={() => navigate('/whymicr')}
              className="bg-gradient-to-r from-red-500 to-yellow-400 text-white px-6 py-3 rounded-full shadow hover:scale-105 transition-transform"
            >
              WHY MICR
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CharityPartner;
