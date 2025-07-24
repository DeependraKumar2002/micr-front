import React from "react";

const features = [
  {
    icon: "🎓",
    title: "MICR Digital Practice Packs",
    description:
      "Anatomy, Physics, Rapid Reporting & Long Cases — All Online Access structured practice sets 15 Anatomy , 10 Physics , 80 Rapid Reporting , 30 Long Case packets All aligned with MICRs globally benchmarked assessment standards."


  },
  {
    icon: "🪙",
    title: "Real Exam Simulation",
    description:
      "Train like it's the real exam Practice in an environment modeled on the actual MICR interface — including keyboard shortcuts, case navigation, and timing — to improve speed and accuracy under exam conditions."},
  {
    icon: "🧠",
    title: "Performance Analytics",
    description:
    "Understand your strengths and weaknesses Get instant feedback after each session. Track progress over time, pinpoint weak areas, and join live MICR webinars to discuss challenging cases with expert mentors."},
  {
    icon: "📜",
    title: " Vivas, Lectures & Mentorship",
    description:
      "Stay connected with expert guidance Participate in regular online viva sessions, coaching calls, and expert-led lectures. All sessions are recorded so you can review your performance and feedback anytime.",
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
