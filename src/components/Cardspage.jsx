"use client"

import { useEffect, useState } from "react"
import Card from "./Card.jsx"
import { useSelector } from "react-redux"
import { SiViaplay } from "react-icons/si"
import { useNavigate } from "react-router-dom"

function Cardspage() {
  const [visibleCourses, setVisibleCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAll, ] = useState(false)
  const { courseData } = useSelector((state) => state.course)
  const navigate = useNavigate()

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      if (showAll) {
        setVisibleCourses(courseData) // show everything
      } else {
        setVisibleCourses(courseData.slice(0, 3)) // show only first 3
      }
      setIsLoading(false)
    }, 1000)
  }, [courseData, showAll])

  const SkeletonCard = () => (
    <div className="bg-card rounded-xl p-6 shadow-lg animate-pulse course-card-glassmorphism">
      <div className="skeleton-loading h-48 rounded-lg mb-4"></div>
      <div className="skeleton-loading h-6 rounded mb-2"></div>
      <div className="skeleton-loading h-4 rounded mb-4 w-3/4"></div>
      <div className="skeleton-loading h-10 rounded"></div>
    </div>
  )

  return (
    <div className="min-h-screen course-page-bg animate-gradient-shift relative overflow-hidden">
      {/* ... floating shapes code unchanged ... */}

      <div className="relative z-1 flex items-center justify-center flex-col px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto pt-16 pb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent mb-6 animate-slide-in-professional">
            Our Popular Courses
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-text-reveal max-w-3xl mx-auto">
            Explore top-rated courses designed to boost your skills, enhance careers, and unlock opportunities in tech,
            AI, business, and beyond.
          </p>
        </div>

        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {isLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="animate-card-entrance-stagger" style={{ animationDelay: `${index * 0.15}s` }}>
                    <SkeletonCard />
                  </div>
                ))
              : visibleCourses.map((item, index) => (
                  <div key={index} className="animate-card-entrance-stagger course-card-hover-effect" style={{ animationDelay: `${index * 0.15}s` }}>
                    <div className="course-card-glassmorphism rounded-xl p-1 shadow-xl">
                      <Card
                        id={item._id}
                        thumbnail={item.thumbnail}
                        title={item.title}
                        price={item.price}
                        category={item.category}
                        reviews={item.reviews}
                      />
                    </div>
                  </div>
                ))}
          </div>

          <div className="flex justify-center pb-16">
            <button
              className="group bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground px-10 py-5 rounded-2xl text-lg font-semibold flex items-center gap-4 transition-all duration-500 hover:scale-110 hover:shadow-2xl shadow-xl animate-button-pulse relative overflow-hidden"
              onClick={() => navigate("/allcourses")}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative z-1">View All Courses</span>
              <SiViaplay className="w-6 h-6 group-hover:animate-icon-bounce transition-transform duration-300 relative z-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cardspage
