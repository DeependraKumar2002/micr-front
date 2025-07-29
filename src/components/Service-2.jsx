import React from "react";
import Tilt from "react-parallax-tilt";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faLaptopCode,
  faChartLine,
  faChalkboardTeacher,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import "./FeaturesBubbles.css";

import RadioGyanLogo from "../assets/images/cat1.png";
import EastEnglandLogo from "../assets/images/cat2.png";

const features = [
  {
    icon: faGraduationCap,
    title: "MICR Digital Practice Packs",
    description:
      "Anatomy, Physics, Rapid Reporting & Long Cases — structured practice aligned with MICR’s globally benchmarked standards. Includes 135+ cases across subjects.",
  },
  {
    icon: faLaptopCode,
    title: "Real Exam Simulation",
    description:
      "Practice in an interface modeled on the actual MICR exam — with keyboard shortcuts, case navigation, and timing for realistic preparation.",
  },
  {
    icon: faChartLine,
    title: "Performance Analytics",
    description:
      "Instant feedback after each session. Track your growth, identify weak areas, and access webinars with expert mentors.",
  },
  {
    icon: faChalkboardTeacher,
    title: "Vivas, Lectures & Mentorship",
    description:
      "Join expert-led lectures, coaching calls, and recorded viva sessions to refine your clinical reasoning and exam techniques.",
  },
];

const partnersData = [
  {
    name: "Indian College of Radiology and Imaging (ICRI)",
    logo: RadioGyanLogo,
    url: "https://icri.iria.org.in/",
    description:
      "ICRI is the academic wing of IRIA, offering structured education and training programs to elevate radiology standards across India and beyond.",
  },
  {
    name: "Indian Radiological and Imaging Association (IRIA)",
    logo: EastEnglandLogo,
    url: "https://iria.org.in/",
    description:
      "IRIA is a leading organization representing radiologists across India, dedicated to promoting education, research, and collaboration in the field of radiology and imaging.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.3,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const FeaturesPage = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Animated Bubble Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="bubble w-72 h-72 top-10 left-10"></div>
        <div className="bubble w-40 h-40 top-64 right-20 delay-500"></div>
        <div className="bubble w-60 h-60 bottom-20 left-1/3 delay-1000"></div>
        <div className="bubble w-32 h-32 bottom-10 right-10 delay-200"></div>
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Features Section */}
        <section className="py-20 px-4 md:px-10 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Invest in your{" "}
              <span className="text-orange-500">professional goals</span> with MICR
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-base md:text-lg">
              Access structured practice sets, live mentorship, and simulation tools—
              all designed to elevate your preparation and success in MICR exams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={i}
                variants={cardVariants}
              >
                <Tilt
                  glareEnable={true}
                  glareMaxOpacity={0.2}
                  glareColor="#ffaa00"
                  glarePosition="all"
                  tiltMaxAngleX={10}
                  tiltMaxAngleY={10}
                  transitionSpeed={1500}
                  className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300 group h-full"
                >
                  <div className="flex items-center justify-center w-14 h-14 bg-orange-100 text-orange-600 rounded-full mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <FontAwesomeIcon icon={item.icon} className="text-2xl" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 text-center">
                    {item.description}
                  </p>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-20 bg-gray-50 px-4 md:px-10 lg:px-20">
          <div className="text-center mb-12">
            <h6 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
              Trusted Collaborations
            </h6>
            <h2 className="text-3xl md:text-4xl font-bold text-orange-500">
              Our Education Partners
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {partnersData.map((partner, idx) => (
              <a
                key={idx}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
              >
                <div className="flex items-center justify-center h-40 bg-white p-4 transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-20 object-contain"
                  />
                </div>

                <div className="absolute inset-0 bg-white bg-opacity-95 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center text-center px-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-sm text-gray-600">{partner.description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default FeaturesPage;
