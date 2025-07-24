import React, { useState, useEffect, useRef } from "react";
import {
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaUser,
} from "react-icons/fa";
import logo from "../../assets/images/navlogo.png";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import UserProfile from "../UserProfile";
import { useLocation } from "react-router-dom";


const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState({
    exams: false,
    providers: false,
    step1: false,
    step3: false,
  });
  const [isOnLightSection, setIsOnLightSection] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [home ,setHome] = useState(true)




  const location = useLocation();
  const isHomePage = location.pathname === "/";
  useEffect(()=>{    

      isHomePage ? (
        setHome(true)
      ) : (
        setHome(false)
      )

},[isHomePage])
console.log(home)


  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnLightSection(entry.isIntersecting);
      },
      { root: null, threshold: 0.1 }
    );
    const sentinel = document.querySelector("#light-section-sentinel");
    if (sentinel) observer.observe(sentinel);

    return () => {
      if (sentinel) observer.unobserve(sentinel);
    };
  }, []);

  // Close menu when clicking outside (for tablet/desktop)
  useEffect(() => {
    const handleClickOutside = (event) => {
      // if (
      //   isMobileMenuOpen &&
      //   menuRef.current &&
      //   !menuRef.current.contains(event.target) &&
      //   window.innerWidth > 768
      // ) {
      //   setMobileMenuOpen(false);
      // }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  const toggleDropdown = (key) => {
    setDropdownOpen((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleLogoClick = () => {
    navigate("/");
    setMobileMenuOpen(false);
  };

  const handleAuthClick = () => {
    if (isAuthenticated) {
      // User is logged in, profile dropdown will handle logout
      return;
    } else {
      navigate("/signin");
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-transparent transition-colors duration-300 ${
        isOnLightSection ? "text-black" : "text-cyan-400"
      }`}
    >
     <div className={`flex justify-between items-center px-6 py-4 shadow-md ${!home ? "bg-white/80 backdrop-blur-md" : "bg-transparent"} z-[100]`}>
  <div
    className="flex items-center  cursor-pointer"
    onClick={handleLogoClick}
  >
    {/* Logo Section */}
    <img src={logo} alt="MICR Logo" className="h-12 w-auto sm:h-16 md:h-45 transition-all duration-300 ease-in-out -my-15 ml-10" />

        </div>

        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <UserProfile />
          ) : (
            <FaUser
              className="text-xl cursor-pointer hover:text-blue-600"
              onClick={handleAuthClick}
            />
          )}
          <button
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            className="text-2xl font-bold focus:outline-none"
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Slide-in Menu */}
      {isMobileMenuOpen && (
        <div
          className={`fixed z-40 ${
            window.innerWidth <= 768 ? "inset-0" : "top-16 right-4"
          }`}
        >
          <div
            ref={menuRef}
            className={`${
              window.innerWidth <= 768
                ? "h-full w-full rounded-none"
                : "w-[90vw] max-w-xs rounded-xl"
            } bg-white text-black shadow-lg p-6 transition-all duration-300 ease-in-out`}
          >
            {/* Close button inside menu (for mobile too) */}
            {window.innerWidth <= 768 && (
              <div className="flex justify-end">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bold text-gray-700"
                >
                  ✕
                </button>
              </div>
            )}

            <ul className="space-y-4 text-base font-medium mt-2">
              <li>
                <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={() => setMobileMenuOpen(false)}>
                  About
                </Link>
              </li>

              {/* Exams Dropdown */}
              <li
                onClick={() => toggleDropdown("exams")}
                className="cursor-pointer flex justify-between items-center"
              >
                <span>Exams</span>
                <span>{dropdownOpen.exams ? "▲" : "▼"}</span>
              </li>
              {dropdownOpen.exams && (
                <ul className="ml-4 space-y-2 text-sm">
                  <li
                    onClick={() => toggleDropdown("step1")}
                    className="cursor-pointer flex justify-between items-center"
                  >
                    <span>MICR Step 1</span>
                    <span>{dropdownOpen.step1 ? "▲" : "▼"}</span>
                  </li>
                  {dropdownOpen.step1 && (
                    <ul className="ml-4 space-y-1">
                      <li>
                        <Link
                          to="/Radiologyt"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Radiological Anatomy
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/Radiologyp"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Radiological Physics
                        </Link>
                      </li>
                    </ul>
                  )}
                  <li>
                    <Link
                      to="/micr2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      MICR Step 2 - Clinically Oriented Reasoning
                    </Link>
                  </li>
                  <li
                    onClick={() => toggleDropdown("step3")}
                    className="cursor-pointer flex justify-between items-center"
                  >
                    <span>MICR Step 3 (A & B)</span>
                    <span>{dropdownOpen.step3 ? "▲" : "▼"}</span>
                  </li>
                  {dropdownOpen.step3 && (
                    <ul className="ml-4 space-y-1">
                      <li>
                        <Link
                          to="/essential"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          (A) - Essential Radiology
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/viva"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          (B) - Viva and OSCE
                        </Link>
                      </li>
                    </ul>
                  )}
                </ul>
              )}

              {/* Providers Dropdown */}
              {/* <li
                onClick={() => toggleDropdown("providers")}
                className="cursor-pointer flex justify-between items-center"
              >
                <span>Course Providers</span>
                <span>{dropdownOpen.providers ? "▲" : "▼"}</span>
              </li>
              {dropdownOpen.providers && (
                <ul className="ml-4 space-y-1 text-sm">
                  <li>
                    <Link
                      to="/radiology-prep"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Radiology Prep
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/frcr-training"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      FRCR Training
                    </Link>
                  </li>
                </ul>
              )} */}

              <li>
                <Link to="/testimonials" onClick={() => setMobileMenuOpen(false)}>
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/events" onClick={() => setMobileMenuOpen(false)}>
                  Events
                </Link>
              </li>
              <li>
                <Link to="/whymicr" onClick={() => setMobileMenuOpen(false)}>
                  Why MICR
                </Link>
              </li>

              {/* Authentication Links */}
              {!isAuthenticated ? (
                <li>
                  <Link to="/signin" onClick={() => setMobileMenuOpen(false)}>
                    Sign In
                  </Link>
                </li>
              ) : (
                <li>
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
                    Profile
                  </Link>
                </li>
              )}
            </ul>

            {/* Social Media Links */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-center space-x-4">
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
            <FaLinkedinIn className="cursor-pointer hover:text-blue-400"/>
          </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
