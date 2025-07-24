import React, { useState } from "react";
import Logo from "../../assets/images/navlogo.png";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address");
      return;
    }

    // Simulate sending email to backend (e.g., Firebase or API)
    alert(`Thank you for subscribing, ${email}!`);
    setEmail("");
  };

  return (
    <footer className="bg-[#e8f9ff] text-gray-700 px-4 md:px-12 lg:px-24 py-10">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between gap-10">
        {/* Logo and Text */}
        <div className="md:w-1/3">
          <img
            src={Logo}
            alt="MICR Logo"
            className="h-10 sm:h-12 md:h-[120px] lg:h-[150px] xl:h-[200px] object-contain md:-my-10 md:-ml-7"
          />
          <p className="text-sm">
            Masters in Clinical Radiology (MICR) is a prestigious academic qualification awarded by 
            the Indian College of Radiology and Imaging (ICRI), the academic wing of IRIA. Designed to set 
            global standards in Radiology education, MICR is a rigorous, 
            examination-based credential aimed at recognizing excellence in clinical radiology.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex gap-8">
          <ul>
            <li className="font-semibold mb-2">Pages</li>
            <li>
              <Link to="/contact" className="hover:text-blue-500">Contact Us</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-500">About</Link>
            </li>
            <li>
              <Link to="/whymicr" className="hover:text-blue-500">Why MICR</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-blue-500">Blog</Link>
            </li>
            <li>
              <Link to="/testimonials" className="hover:text-blue-500">Testimonials</Link>
            </li>
          </ul>
        </div>

        {/* Subscribe Form */}
        <div className="flex flex-col gap-2 w-full md:w-1/3">  
        <h1>Subscribe to Our Newsletter</h1>
          <div className="flex">
         
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-l-full border border-gray-300 focus:outline-none"
            />
            <button
              onClick={handleSubscribe}
              className="bg-blue-500 text-white px-5 rounded-r-full hover:bg-blue-600"
            >
              Subscribe
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-2">
            <a href="https://x.com/MicrExam" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="cursor-pointer hover:text-blue-400" />
            </a>
            <a href="https://www.instagram.com/micr.exam/" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="cursor-pointer hover:text-pink-500" />
            </a>
            <a href="https://www.youtube.com/@micrexam" target="_blank" rel="noopener noreferrer">
              <FaYoutube className="cursor-pointer hover:text-red-500" />
            </a>
            <a href="https://www.linkedin.com/in/micrexam/" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn className="cursor-pointer hover:text-blue-400" />
            </a>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white mt-10 rounded-3xl shadow p-6 flex flex-col lg:flex-row justify-between items-center gap-6">
        <h3 className="text-lg font-semibold text-center">Need Help?</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center bg-[#f0faff] px-4 py-2 rounded-full">
            <FaPhoneAlt className="text-blue-500 mr-2" />
            <a href="tel:+918826232045" className="text-inherit no-underline hover:underline">
              <span>+91 88262 32045</span>
            </a>
          </div>
          <div className="flex items-center bg-[#f0faff] px-4 py-2 rounded-full">
            <FaWhatsapp className="text-green-500 mr-2" />
            <a
              href="https://wa.me/918826232045"
              target="_blank"
              rel="noopener noreferrer"
              className="text-inherit no-underline hover:underline"
            >
              <span>+91 88262 32045</span>
            </a>
          </div>
          <div className="flex items-center bg-[#f0faff] px-4 py-2 rounded-full">
            <FaEnvelope className="text-orange-500 mr-2" />
            <a
              href="mailto:micrexamreg@gmail.com"
              className="text-inherit no-underline hover:underline"
            >
              <span>micrexamreg@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center bg-[#f0faff] px-4 py-2 rounded-full">
            <FaEnvelope className="text-orange-500 mr-2" />
            <a
              href="mailto:info@icri.org.in"
              className="text-inherit no-underline hover:underline"
            >
              <span>info@icri.org.in</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-500 mt-8">
        © 2025. All rights reserved. Designed by{" "}
        <a href="https://inspirythemes.com" className="text-blue-500 hover:underline">
          Deependra Kumar
        </a>
      </div>
    </footer>
  );
};

export default Footer;
