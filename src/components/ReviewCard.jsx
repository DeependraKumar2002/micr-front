import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa";

const ReviewCard = ({ text, name, image, rating, role, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animateStars, setAnimateStars] = useState(false);
  const [animateText, setAnimateText] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setTimeout(() => setAnimateStars(true), 300);
      setTimeout(() => setAnimateText(true), 600);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div 
      className={`
        relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl 
        shadow-lg hover:shadow-2xl transition-all duration-700 ease-out
        max-w-sm w-full border border-white/20
        hover:scale-105 hover:-translate-y-2
        before:absolute before:inset-0 before:rounded-2xl 
        before:bg-gradient-to-br before:from-blue-50/50 before:to-purple-50/50
        before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500
        group cursor-pointer overflow-hidden
        ${isVisible ? 'animate-slideInUp opacity-100' : 'opacity-0 translate-y-8'}
      `}
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: 'both'
      }}
    >
      {/* Floating background elements */}
      <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-1000" />
      <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-pink-200/30 to-yellow-200/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-1000 delay-200" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* ⭐ Animated Rating Stars */}
        <div className="flex items-center mb-4 text-yellow-400 text-lg">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <span 
                key={i}
                className={`
                  inline-block transition-all duration-300 hover:scale-125
                  ${animateStars ? 'animate-starPop' : 'opacity-0 scale-0'}
                  hover:drop-shadow-lg hover:text-yellow-300
                `}
                style={{
                  animationDelay: `${i * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                {i < rating ? (
                  <FaStar className="drop-shadow-sm" />
                ) : (
                  <FaRegStar className="text-gray-300" />
                )}
              </span>
            ))}
        </div>

        {/* 💬 Animated Review Text */}
        <div className="mb-6 overflow-hidden">
          <p 
            className={`
              text-gray-700 text-sm leading-relaxed
              ${animateText ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}
              group-hover:text-gray-800 transition-colors duration-300
            `}
            style={{
              animationDelay: '600ms',
              animationFillMode: 'both'
            }}
          >
            {text}
          </p>
        </div>

        {/* 👤 Animated Reviewer Info */}
        <div 
          className={`
            flex items-center gap-4
            ${animateText ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'}
          `}
          style={{
            animationDelay: '800ms',
            animationFillMode: 'both'
          }}
        >
          <div className="relative">
            <img
              src={image || "/placeholder.svg"}
              alt={name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-white/50 
                       group-hover:ring-blue-200/50 transition-all duration-300
                       group-hover:scale-110 shadow-lg"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors duration-300">
              {name}
            </h4>
            <p className="text-xs text-gray-500 group-hover:text-gray-600 transition-colors duration-300">
              {role}
            </p>
          </div>
        </div>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
};

export default ReviewCard;
