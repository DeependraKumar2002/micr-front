import React, { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Auto-reset after 20 seconds
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          mobile: "",
          subject: "",
          message: "",
        });
      }, 20000); // 20 seconds
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-[#0e1e42] text-white py-16 text-center px-4 mt-20">
        <h2 className="text-3xl font-bold mb-2">Contact Us </h2>
       
      </div>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto mt-[-4rem] bg-white shadow-lg rounded-lg p-6 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
        {/* Contact Info */}
        <div>
          <h3 className="text-2xl font-semibold mb-4 text-[#0e1e42]">Get in touch</h3>
          <p className="text-sm text-gray-600 mb-6">
            Sociosqu viverra lectus placerat sem efficitur molestie vehicula cubilia leo etiam nam.
          </p>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-blue-500 text-xl" />
              <div>
                <p className="font-medium">Head Office</p>
                <p className="text-sm text-gray-600">
                  Indian Radiological & Imaging Association,<br />
                  IRIA House, C-5, Qutab Institutional Area,<br />
                  New Delhi-110016 India.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaEnvelope className="text-blue-500 text-xl" />
              <div>
                <p className="font-medium">Email Us</p>
                <p className="text-sm text-gray-600">
                  <a href="mailto:micrexamreg@gmail.com" className="hover:underline">micrexamreg@gmail.com</a><br />
                  <a href="mailto:info@icri.org.in" className="hover:underline">info@icri.org.in</a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhone className="text-blue-500 text-xl" />
              <div>
                <p className="font-medium">Call Us</p>
                <p className="text-sm text-gray-600">
                  Phone: <a href="tel:+918826232045" className="text-blue-600 hover:underline">+91 88262 32045</a><br />
                  WhatsApp: <a href="https://wa.me/918826232045" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">+91 88262 32045</a>
                </p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-8">
            <p className="mb-2 text-sm text-gray-600">Follow our social media</p>
            <div className="flex space-x-4 text-blue-500 text-lg">
              <a href="https://www.linkedin.com/in/micrexam/" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
              <a href="https://x.com/MicrExam" target="_blank" rel="noreferrer"><FaTwitter /></a>
              <a href="https://www.instagram.com/micr.exam/" target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="https://www.youtube.com/@micrexam" target="_blank" rel="noreferrer"><FaYoutube /></a>
            </div>
          </div>
        </div>

        {/* Envelope Form */}
        <div className="flex justify-center items-center w-full">
          <div className="relative w-full max-w-md transition-all duration-700">
            {!submitted ? (
              <div className="relative bg-gray-100 rounded-b-xl shadow-lg overflow-hidden">
                {/* Envelope Flap */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[150px] border-l-transparent border-r-[150px] border-r-transparent border-b-[70px] border-b-blue-600"></div>
                
                {/* Form */}
                <form onSubmit={handleSubmit} className="pt-20 px-6 pb-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full mb-3 p-2 border rounded"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full mb-3 p-2 border rounded"
                  />
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile No. (e.g., +91 8826200045)"
                    pattern="^\+?[0-9]*$"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    className="w-full mb-3 p-2 border rounded"
                  />
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full mb-3 p-2 border rounded"
                  />
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full mb-3 p-2 border rounded resize-none"
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                  >
                    Submit
                  </button>
                </form>
              </div>
            ) : (
              <div className="relative bg-blue-600 text-white rounded-b-xl shadow-lg overflow-hidden pt-24 pb-12 px-6 text-center">
                {/* Closed Flap */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[150px] border-l-transparent border-r-[150px] border-r-transparent border-b-[70px] border-b-blue-800"></div>
                <p className="text-xl font-semibold">Thanks for your submission!</p>
                <p className="text-sm mt-1 opacity-80">We will get back to you soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="mt-10">
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3505.1153531205414!2d77.1887539!3d28.536252299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjjCsDMyJzE0LjciTiA3N8KwMTEnMTUuNiJF!5e0!3m2!1sen!2sin!4v1752387360674!5m2!1sen!2sin"
          width="100%"
          height="400"
          allowFullScreen=""
          loading="lazy"
          className="border-0"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
