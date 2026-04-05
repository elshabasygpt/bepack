"use client";

import { useState, useEffect, useCallback } from "react";

const slides = [
  { id: 1, imageSrc: "/slider/slide1.png" },
  { id: 2, imageSrc: "/slider/slide2.png" },
  { id: 3, imageSrc: "/slider/slide3.png" }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="product-showcase" style={{ position: 'relative', overflow: 'hidden', height: '480px' }}>
      
      {/* Slider Track */}
      <div 
        className="slider-wrapper" 
        style={{
          display: 'flex',
          height: '100%',
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: `translateX(${currentSlide * 100}%)`,
          direction: 'ltr' /* RTL forces reverse translate */
        }}
      >
        {slides.map((slide) => (
          <div 
            key={slide.id}
            style={{
               minWidth: '100%',
               height: '450px',
               borderRadius: '8px',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               border: '1px solid #e0e0e0',
               backgroundColor: 'white',
               overflow: 'hidden',
               padding: '1rem'
            }}
          >
            <img 
              src={slide.imageSrc} 
              alt={`Slide ${slide.id}`} 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
            />
          </div>
        ))}
      </div>
      
      {/* Navigation Arrows */}
      <button 
        onClick={nextSlide} /* Logical next slide (right side visually acting as prev in ltr or right arrow) */
        style={{
          position: 'absolute',
          top: '50%',
          right: '15px',
          transform: 'translateY(-50%)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          border: '1px solid #ddd',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 10,
          color: 'var(--primary-dark)'
        }}
        aria-label="التالي"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>

      <button 
        onClick={prevSlide}
        style={{
          position: 'absolute',
          top: '50%',
          left: '15px',
          transform: 'translateY(-50%)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          border: '1px solid #ddd',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 10,
          color: 'var(--primary-dark)'
        }}
        aria-label="السابق"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>

      {/* Pagination Dots */}
      <div style={{
        position: 'absolute',
        bottom: '15px',
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        gap: '0.5rem',
        zIndex: 10
      }}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: currentSlide === index ? 'var(--primary-teal)' : 'rgba(0,0,0,0.2)',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              transition: 'background-color 0.3s'
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
