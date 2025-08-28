"use client"
import { useNavigate } from "react-router-dom"
import { GiStethoscope, GiBrain, GiMedicines, GiHeartOrgan, GiMicroscope } from "react-icons/gi"
import { MdLocalHospital, MdBiotech } from "react-icons/md"
import { FaXRay, FaUserNurse } from "react-icons/fa"
import { useState, useEffect } from "react"

function ExploreCourses() {
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("explore-courses")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const courses = [
    {
      icon: FaXRay,
      title: "Radiology",
      gradient: "from-blue-50 to-blue-100",
      iconColor: "text-blue-600",
      hoverColor: "group-hover:text-blue-700",
      delay: "delay-100",
    },
    {
      icon: GiMicroscope,
      title: "Pathology",
      gradient: "from-emerald-50 to-emerald-100",
      iconColor: "text-emerald-600",
      hoverColor: "group-hover:text-emerald-700",
      delay: "delay-200",
    },
    {
      icon: FaUserNurse,
      title: "Nursing",
      gradient: "from-pink-50 to-pink-100",
      iconColor: "text-pink-600",
      hoverColor: "group-hover:text-pink-700",
      delay: "delay-300",
    },
    {
      icon: GiBrain,
      title: "Neurology",
      gradient: "from-purple-50 to-purple-100",
      iconColor: "text-purple-600",
      hoverColor: "group-hover:text-purple-700",
      delay: "delay-[400ms]",
    },
    {
      icon: GiHeartOrgan,
      title: "Cardiology",
      gradient: "from-red-50 to-red-100",
      iconColor: "text-red-600",
      hoverColor: "group-hover:text-red-700",
      delay: "delay-500",
    },
    {
      icon: MdBiotech,
      title: "Biotechnology",
      gradient: "from-amber-50 to-amber-100",
      iconColor: "text-amber-600",
      hoverColor: "group-hover:text-amber-700",
      delay: "delay-[600ms]",
    },
    {
      icon: GiMedicines,
      title: "Pharmacy",
      gradient: "from-indigo-50 to-indigo-100",
      iconColor: "text-indigo-600",
      hoverColor: "group-hover:text-indigo-700",
      delay: "delay-[700ms]",
    },
    {
      icon: MdLocalHospital,
      title: "Hospital Management",
      gradient: "from-teal-50 to-teal-100",
      iconColor: "text-teal-600",
      hoverColor: "group-hover:text-teal-700",
      delay: "delay-[800ms]",
    },
  ]

  return (
    <section
      id="explore-courses"
      className="w-full min-h-screen lg:min-h-[50vh] py-16 lg:py-20 relative overflow-hidden professional-gradient"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/3 via-transparent to-primary/3"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-accent/8 rounded-full blur-3xl animate-medical-pulse"></div>
      <div
        className="absolute bottom-20 right-10 w-40 h-40 bg-primary/8 rounded-full blur-3xl animate-medical-pulse"
        style={{ animationDelay: "1.5s" }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-1">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
          {/* Left Content Section */}
          <div
            className={`w-full lg:w-auto lg:max-w-md flex flex-col items-start justify-center space-y-6 ${isVisible ? "animate-slide-in-professional" : "opacity-0"}`}
          >
            <div className="space-y-2">
              <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent leading-tight">
                Explore
              </h2>
              <h2 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">Medical Courses</h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-md text-balance">
              Learn from expert doctors and healthcare professionals in specialized fields like Radiology, Pathology,
              Nursing, and more. Stay ahead in the medical industry with practical and updated knowledge.
            </p>

            <button
              onClick={() => navigate("/allcourses")}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-2xl text-lg font-semibold overflow-hidden transition-all duration-300 hover:scale-105 medical-card-hover animate-professional-glow"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-1">Explore Courses</span>
              <GiStethoscope className="w-6 h-6 relative z-1 group-hover:rotate-12 transition-transform duration-300 animate-icon-bounce" />
            </button>
          </div>

          {/* Right Courses Grid Section */}
          <div className="w-full max-w-4xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
              {courses.map((course, index) => {
                const IconComponent = course.icon
                return (
                  <div
                    key={index}
                    className={`flex flex-col items-center space-y-4 group cursor-pointer ${isVisible ? `animate-stagger-fade-in ${course.delay}` : "opacity-0"}`}
                  >
                    <div
                      className={`relative w-28 h-28 lg:w-32 lg:h-32 bg-gradient-to-br ${course.gradient} medical-glassmorphism rounded-3xl flex items-center justify-center medical-card-hover overflow-hidden border border-white/20 shadow-lg`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <IconComponent
                        className={`w-14 h-14 lg:w-16 lg:h-16 ${course.iconColor} ${course.hoverColor} relative z-1 group-hover:scale-110 transition-all duration-300`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                    </div>
                    <span className="text-sm lg:text-base font-semibold text-foreground text-center leading-tight max-w-[120px] group-hover:text-accent transition-colors duration-300 text-balance">
                      {course.title}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExploreCourses
