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
    alert(`Thank you for subscribing, ${email}!`);
    setEmail("");
  };

  return (
    <footer className="bg-[#e8f9ff] text-gray-700 px-4 md:px-10 lg:px-16 py-6">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between gap-6">
        {/* Logo + Description */}
        <div className="md:w-1/3 space-y-2">
          <img
            src={Logo}
            alt="MICR Logo"
            className="h-14 object-contain"
          />
          <p className="text-xs leading-relaxed">
            MICR is a prestigious academic qualification by the Indian College of Radiology and Imaging (ICRI). It sets global standards in Radiology education, recognizing clinical excellence.
          </p>
        </div>

        {/* Navigation */}
        <div className="text-sm">
          <p className="font-semibold mb-1">Pages</p>
          <ul className="space-y-1">
            <li><Link to="/contact" className="hover:text-blue-500">Contact Us</Link></li>
            <li><Link to="/about" className="hover:text-blue-500">About</Link></li>
            <li><Link to="/whymicr" className="hover:text-blue-500">Why MICR</Link></li>
            <li><Link to="/blog" className="hover:text-blue-500">Blog</Link></li>
            <li><Link to="/testimonials" className="hover:text-blue-500">Testimonials</Link></li>
          </ul>
        </div>

        {/* Newsletter + Social */}
        <div className="md:w-1/3 space-y-2">
          <p className="font-semibold text-sm">Subscribe to our Newsletter</p>
          <div className="flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-l-full focus:outline-none"
            />
            <button
              onClick={handleSubscribe}
              className="bg-blue-500 text-white px-4 text-sm rounded-r-full hover:bg-blue-600"
            >
              Subscribe
            </button>
          </div>
          <div className="flex gap-3 mt-2 text-lg">
            <a href="https://x.com/MicrExam" target="_blank" rel="noopener noreferrer"><FaTwitter className="hover:text-blue-400" /></a>
            <a href="https://www.instagram.com/micr.exam/" target="_blank" rel="noopener noreferrer"><FaInstagram className="hover:text-pink-500" /></a>
            <a href="https://www.youtube.com/@micrexam" target="_blank" rel="noopener noreferrer"><FaYoutube className="hover:text-red-500" /></a>
            <a href="https://www.linkedin.com/in/micrexam/" target="_blank" rel="noopener noreferrer"><FaLinkedinIn className="hover:text-blue-400" /></a>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="bg-white mt-6 rounded-xl shadow-sm p-4 flex flex-col lg:flex-row justify-between items-center gap-4 text-sm">
        <span className="font-medium">Need Help?</span>
        <div className="flex flex-wrap gap-2 justify-center">
          <div className="flex items-center bg-[#f0faff] px-3 py-1.5 rounded-full">
            <FaPhoneAlt className="text-blue-500 mr-2" />
            <a href="tel:+918826232045" className="hover:underline">+91 88262 32045</a>
          </div>
          <div className="flex items-center bg-[#f0faff] px-3 py-1.5 rounded-full">
            <FaWhatsapp className="text-green-500 mr-2" />
            <a href="https://wa.me/918826232045" target="_blank" rel="noopener noreferrer" className="hover:underline">+91 88262 32045</a>
          </div>
          <div className="flex items-center bg-[#f0faff] px-3 py-1.5 rounded-full">
            <FaEnvelope className="text-orange-500 mr-2" />
            <a href="mailto:micrexamreg@gmail.com" className="hover:underline">micrexamreg@gmail.com</a>
          </div>
          <div className="flex items-center bg-[#f0faff] px-3 py-1.5 rounded-full">
            <FaEnvelope className="text-orange-500 mr-2" />
            <a href="mailto:info@icri.org.in" className="hover:underline">info@icri.org.in</a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-xs text-gray-500 mt-6">
        © 2025. All rights reserved. Designed by{" "}
        <a href="https://inspirythemes.com" className="text-blue-500 hover:underline">
          CIPL
        </a>
      </div>
    </footer>
  );
};

export default Footer;
