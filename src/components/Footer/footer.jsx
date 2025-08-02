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
    <footer className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white px-4 md:px-12 py-6 text-sm">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between gap-8 border-b border-white/10 pb-6">
        {/* Logo + Description */}
        <div className="md:w-1/3 space-y-2">
          <img src={Logo} alt="MICR Logo" className="h-12" />
          <p className="text-xs text-gray-300 leading-snug">
            MICR is a prestigious academic qualification by the Indian College
            of Radiology and Imaging (ICRI), setting global standards in Radiology
            education and clinical excellence.
          </p>
        </div>

        {/* Links */}
        <div>
          <p className="text-base font-semibold mb-2 text-cyan-400">Quick Links</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {[
              { to: "/contact", label: "Contact Us" },
              { to: "/about", label: "About" },
              { to: "/whymicr", label: "Why MICR" },
              { to: "/blog", label: "Blog" },
              { to: "/testimonials", label: "Testimonials" },
            ].map((item, i) => (
              <li key={i}>
                <Link to={item.to} className="hover:text-white transition">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="md:w-1/3 space-y-2">
          <p className="text-base font-semibold text-cyan-400">Stay Updated</p>
          <div className="flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="w-full px-3 py-1.5 rounded-l-full bg-white/10 text-xs text-white placeholder:text-gray-300 focus:outline-none"
            />
            <button
              onClick={handleSubscribe}
              className="bg-cyan-500 hover:bg-cyan-600 px-4 text-xs rounded-r-full text-white transition"
            >
              Subscribe
            </button>
          </div>
          <div className="flex gap-3 text-lg text-gray-400 mt-1">
            <a href="https://x.com/MicrExam" target="_blank" rel="noopener noreferrer"><FaTwitter className="hover:text-cyan-400" /></a>
            <a href="https://www.instagram.com/micr.exam/" target="_blank" rel="noopener noreferrer"><FaInstagram className="hover:text-pink-500" /></a>
            <a href="https://www.youtube.com/@micrexam" target="_blank" rel="noopener noreferrer"><FaYoutube className="hover:text-red-500" /></a>
            <a href="https://www.linkedin.com/in/micrexam/" target="_blank" rel="noopener noreferrer"><FaLinkedinIn className="hover:text-blue-400" /></a>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {[
          {
            icon: <FaPhoneAlt className="text-blue-400" />,
            text: "+91 88262 32045",
            link: "tel:+918826232045",
          },
          {
            icon: <FaWhatsapp className="text-green-400" />,
            text: "+91 88262 32045",
            link: "https://wa.me/918826232045",
          },
          {
            icon: <FaEnvelope className="text-orange-400" />,
            text: "micrexamreg@gmail.com",
            link: "mailto:micrexamreg@gmail.com",
          },
          {
            icon: <FaEnvelope className="text-orange-400" />,
            text: "info@icri.org.in",
            link: "mailto:info@icri.org.in",
          },
        ].map((item, idx) => (
          <a
            href={item.link}
            key={idx}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/10 p-3 rounded-md text-white hover:bg-white/20 transition"
          >
            {item.icon}
            <span>{item.text}</span>
          </a>
        ))}
      </div>

      {/* Footer Bottom */}
      <div className="mt-6 pt-4 border-t border-white/10 text-center text-xs text-gray-400">
        © 2025 MICR. All rights reserved. Designed by{" "}
        <a
          href="https://inspirythemes.com"
          className="text-cyan-400 hover:underline"
          target="_blank"
        >
          CIPL
        </a>
      </div>
    </footer>
  );
};

export default Footer;
