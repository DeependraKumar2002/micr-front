import React from "react";
import excellenceImage from "../assets/images/commitment.png";
import futureImage from "../assets/images/future.png";

const features = [
  {
    title: "High Standards",
    desc: "Modeled on international benchmarks, MICR delivers a level of academic rigor equivalent to established postgraduate radiology qualifications worldwide.",
    base: "bg-teal-700 text-white",
    hover: "hover:bg-[#00838f]",
  },
  {
    title: "No Training Component",
    desc: "Unlike traditional degrees, MICR is a pure assessment-based qualification. However, candidates are encouraged to utilize the vast array of academic resources offered by ICRI.",
    base: "bg-gray-100 text-gray-800",
    hover: "hover:bg-gray-200",
  },
  {
    title: "Innovative Learning Support",
    desc: "ICRI runs a comprehensive and daily online teaching program 'ICRI Teaching' that includes lectures, case-based discussions, workshops, MCQ-based quizzes, and exam-focused training. This initiative is perhaps the first of its kind in the world, reaching over 20,000 IRIA members and more than 5,000 radiology students annually.",
    base: "bg-white text-gray-900 shadow",
    hover: "hover:bg-pink-100",
  },
  {
    title: "Future-Ready",
    desc: "ICRI is committed to continuous review and academic audits to keep the MICR process current with evolving trends in Radiology.",
    base: "bg-[#fb573f] text-white",
    hover: "hover:bg-[#8d6e63]",
  },
  {
    title: "Global Recognition Ambition",
    desc: "While MICR is currently not a government-recognized qualification, it aspires to achieve national and international recognition through consistent quality, structured assessment, and adherence to global standards in radiology education.",
    base: "bg-teal-700 text-white",
    hover: "hover:bg-[#00b0ff]",
  },
  {
    title: "Ethical & Transparent Process",
    desc: "MICR emphasizes fairness, objectivity, and transparency in its evaluation process. With strict academic protocols and periodic audits, the examination structure ensures credibility and trust within the radiology community.",
    base: "bg-white text-gray-900 shadow",
    hover: "hover:bg-orange-100",
  },
];

const WhyMICR = () => {
  return (
    <>
      {/* Why MICR Section with Gradient BG */}
      <section className="relative py-16 px-4 mt-20 overflow-hidden">
        <div className="absolute inset-0 animated-gradient-bg opacity-20 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <p className="text-xs uppercase font-semibold text-gray-500 mb-2">
            Your partner in success
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#001428] mb-4">
            Why MICR?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            MICR is more than just an assessment—it's a movement toward excellence
            in radiology. Built on fairness, structure, and global relevance, MICR
            equips candidates with the tools they need to succeed at the highest
            academic level.
          </p>
        </div>

        <div className="relative z-10 grid sm:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-6 rounded-lg transform transition duration-300 hover:scale-[1.02] ${feature.base} ${feature.hover}`}
            >
              <h3 className="text-lg sm:text-xl font-bold mb-2">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Commitment to Excellence Section */}
      <section className="relative bg-white py-16 overflow-hidden">
        <div className="absolute inset-0 animated-gradient-bg opacity-10 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-6 lg:gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#001428] mb-6">
              Our Commitment to Excellence
            </h2>
            <p className="text-gray-700 text-base sm:text-lg mb-4 max-w-2xl mx-auto lg:mx-0">
              Though MICR is currently not recognized by Government bodies, we are committed to maintaining
              the highest academic standards and ethical benchmarks. Our long-term goal is to achieve national
              and international accreditation through transparency, quality assurance, and academic integrity.
            </p>
            <p className="text-gray-700 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0">
              ICRI ensures that the MICR exam process remains fair, objective, and comprehensive, allowing the
              brightest minds in Radiology to showcase their expertise on a competitive platform.
            </p>
          </div>
          <div className="flex-1">
            <img
              src={excellenceImage}
              alt="Our Commitment to Excellence"
              className="w-full max-w-md mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Join the Future Section */}
      <section className="relative bg-[#f9f9f9] py-16 overflow-hidden">
        <div className="absolute inset-0 animated-gradient-bg opacity-10 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-6 lg:gap-12">
          <div className="flex-1">
            <img
              src={futureImage}
              alt="Join the Future of Radiology"
              className="w-full max-w-md mx-auto"
            />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#001428] mb-6">
              Join the Future of Radiology
            </h2>
            <p className="text-gray-700 text-base sm:text-lg mb-4 max-w-2xl mx-auto lg:mx-0">
              MICR is more than a degree—it's a movement towards global excellence in Radiology.
              Whether you're a practicing radiologist or a postgraduate student aspiring to validate your skills
              at an international level, MICR offers the credibility, depth, and distinction that sets you apart.
            </p>
            <p className="text-gray-700 text-base sm:text-lg mb-8 max-w-2xl mx-auto lg:mx-0">
              Be part of this ambitious initiative. Elevate your radiology journey with MICR.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyMICR;
