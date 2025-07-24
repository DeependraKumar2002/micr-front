import React from "react";
import RadioGyanLogo from "../assets/images/cat1.png";
import EastEnglandLogo from "../assets/images/cat2.png";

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

const Partners = () => {
  return (
    <div className="py-12 hover:bg-[#F7F0F0] ">
      <div className="max-w-4xl mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-10">
          <h6 className="text-sm font-semibold inline-block hover:bg-amber-200 px-3 text-gray-600 uppercase">
            Partners
          </h6>
          <h1 className="text-3xl font-bold mt-2 text-[#fb873f]">
            Our Education Partners
          </h1>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 ">
          {partnersData.map((partner, idx) => (
            <a
              key={idx}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group overflow-hidden rounded-lg shadow-lg bg-gray-100"
            >
              {/* Logo */}
              <div className="flex justify-center items-center h-40 bg-white transition-transform duration-300 group-hover:translate-y-[-100%]">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-20 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Info on Hover */}
              <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-r from-cyan-100 text-black flex flex-col justify-center items-center px-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-full transition-all duration-500 text-center">
                <h3 className="text-lg font-semibold mb-2">{partner.name}</h3>
                <p className="text-sm">{partner.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partners;
