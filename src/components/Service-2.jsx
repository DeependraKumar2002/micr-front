import React from "react";

const features = [
  {
    icon: "🎓",
    title: "Online anatomy, physics, rapid reporting and long cases",
    description:
      "15 Anatomy, 10 Physics, 80 Rapid Reporting and 30 Long case packets.",
  },
  {
    icon: "🪙",
    title: "Similar to RCR software",
    description:
      "Simulates the experience of the exam giving you practice with keyboard shortcuts and other features to increase your speed in the exam.",
  },
  {
    icon: "🧠",
    title: "Analyse performance",
    description:
      "Track your performance with immediate feedback and webinar meetups to discuss difficult cases.",
  },
  {
    icon: "📜",
    title: "Online vivas, lectures and coaching",
    description:
      "Regular online vivas and meetings, recorded so you can re-watch your performance and feedback.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-12 px-4 md:px-12 bg-gray-100 text-center">
      <h2 className="text-2xl md:text-3xl font-semibold text-orange-500 mb-2">
        Invest in your professional goals with MICR
      </h2>
      <p className="text-black mb-10 max-w-3xl mx-auto">
        Get unlimited access to over 90% of courses, Projects, Specializations, and Professional Certificates on Coursera, taught by top instructors.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-linear-to-r from-cyan-100  rounded-lg shadow-md p-6 text-center hover:shadow-lg transition hover:bg-purple-200   hover:text-black"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="font-bold text-lg  mb-2">{item.title}</h3>
            <p className=" text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
