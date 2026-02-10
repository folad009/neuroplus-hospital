import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  onNavigate: (page: PageView) => void;
  onBookNow: () => void;
}

const SLIDES = [
  {
    id: 1,
    image: "https://picsum.photos/1920/1080?grayscale&blur=2&random=1",
    title: "Restoring Hope,",
    highlight: "Rebuilding Lives.",
    description: "Expert psychiatric care delivered with compassion. We specialize in treating depression, anxiety, bipolar disorder, and addiction through evidence-based inpatient and outpatient programs.",
  },
  {
    id: 2,
    image: "https://picsum.photos/1920/1080?grayscale&blur=2&random=2",
    title: "Compassionate Care,",
    highlight: "Expert Team.",
    description: "Our multidisciplinary team of psychiatrists, psychologists, and nurses treats each patient as an individual, ensuring a safe and supportive journey to recovery.",
  },
  {
    id: 3,
    image: "https://picsum.photos/1920/1080?grayscale&blur=2&random=3",
    title: "A Safe Space",
    highlight: "For Healing.",
    description: "Experience our state-of-the-art facilities designed to provide peace and tranquility. We offer convenient access to comprehensive mental health services.",
  }
];

export const Hero: React.FC<HeroProps> = ({ onNavigate, onBookNow }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="relative bg-teal-900 text-white overflow-hidden h-[600px] md:h-[700px]" aria-roledescription="carousel" aria-label="Hospital Highlights">
      {/* Slides */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          role="group" 
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${SLIDES.length}`}
          aria-hidden={index !== currentSlide}
        >
          <div className="absolute inset-0">
             <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900 via-teal-900/90 to-transparent"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
            <div className={`max-w-2xl transition-all duration-1000 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
                {slide.title}<br />
                <span className="text-teal-300">{slide.highlight}</span>
              </h1>
              <p className="text-lg md:text-xl text-teal-100 mb-8 leading-relaxed">
                {slide.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onBookNow}
                  className="px-8 py-4 bg-teal-700 hover:bg-teal-600 text-white font-semibold rounded-lg shadow-lg transition-transform transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 focus:ring-offset-teal-900"
                >
                  Book Consultation Today
                </button>
                <button 
                  onClick={() => onNavigate(PageView.SERVICES)}
                  className="px-8 py-4 bg-transparent border-2 border-teal-200 text-teal-100 hover:bg-teal-800/50 hover:text-white font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 focus:ring-offset-teal-900"
                >
                  Our Services
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm transition-colors focus:outline-none focus:ring-2 focus:ring-white hidden md:block"
        aria-label="Previous slide"
      >
        <ChevronLeft size={32} />
      </button>
      
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm transition-colors focus:outline-none focus:ring-2 focus:ring-white hidden md:block"
        aria-label="Next slide"
      >
        <ChevronRight size={32} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-400 ${
              index === currentSlide ? 'bg-teal-400 w-8' : 'bg-white/40 hover:bg-white/60 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide}
          />
        ))}
      </div>
    </div>
  );
};