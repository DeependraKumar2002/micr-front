"use client"

import { FaUserMd, FaCertificate, FaHospital, FaStethoscope, FaGraduationCap } from "react-icons/fa"
import { useState, useEffect } from "react"

function Logos() {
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

    const element = document.getElementById("logos-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: FaUserMd,
      text: "Expert Medical Faculty",
      delay: "delay-100",
    },
    {
      icon: FaCertificate,
      text: "Accredited Certification",
      delay: "delay-200",
    },
    {
      icon: FaHospital,
      text: "Clinical Practice Access",
      delay: "delay-300",
    },
    {
      icon: FaStethoscope,
      text: "Hands-on Training",
      delay: "delay-[400ms]",
    },
    {
      icon: FaGraduationCap,
      text: "Continuing Education",
      delay: "delay-500",
    },
  ]

  return (
    <div
      id="logos-section"
      className="w-full min-h-24 flex items-center justify-center flex-wrap gap-4 px-4 py-8 md:mb-12 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-slate-50/50 via-transparent to-slate-50/50"></div>
      <div className="absolute top-0 left-1/4 w-24 h-24 bg-slate-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-slate-300/20 rounded-full blur-3xl"></div>

      {features.map((feature, index) => {
        const IconComponent = feature.icon
        return (
          <div
            key={index}
            className={`group flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-slate-100 hover:bg-slate-200 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md hover:scale-105 relative z-1 ${isVisible ? `animate-stagger-fade-in ${feature.delay}` : "opacity-0"}`}
          >
            <IconComponent className="w-8 h-8 text-slate-700 group-hover:text-slate-800 group-hover:scale-110 transition-all duration-200" />
            <span className="text-slate-700 group-hover:text-slate-800 font-medium text-sm md:text-base transition-colors duration-200 whitespace-nowrap">
              {feature.text}
            </span>

            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-slate-300/20 to-slate-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          </div>
        )
      })}
    </div>
  )
}

export default Logos
