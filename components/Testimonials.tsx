import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    text: "The compassionate care I received at NeuroPlus changed my life. The staff treated me with such dignity and respect during my darkest times. I finally feel like myself again.",
    author: "Sarah J.",
    role: "Former Patient"
  },
  {
    id: 2,
    text: "I was skeptical about therapy, but the personalized approach here helped me understand my anxiety and gave me real tools to cope. The doctors truly listen.",
    author: "Michael T.",
    role: "Outpatient Program"
  },
  {
    id: 3,
    text: "The addiction recovery program is world-class. It’s not just about detox; it’s about rebuilding your life from the ground up. I am forever grateful for the second chance.",
    author: "David L.",
    role: "Recovery Alumnus"
  },
  {
    id: 4,
    text: "Finding a facility that balances professional medical expertise with genuine human kindness is rare. NeuroPlus provided a safe haven for our family member.",
    author: "Rebecca & Mark",
    role: "Family of Patient"
  }
];

export const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-20 bg-white" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="testimonials-heading" className="text-3xl font-bold text-slate-900 mb-4">Patient Stories</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Read about the experiences of those who have trusted us with their mental health journey.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Card */}
          <div className="bg-teal-50 rounded-2xl p-8 md:p-12 shadow-sm border border-teal-100 min-h-[300px] flex flex-col justify-center items-center text-center transition-all duration-500">
            <div className="mb-6 text-teal-300">
              <Quote size={48} aria-hidden="true" className="mx-auto transform rotate-180" />
            </div>
            
            <div className="relative w-full overflow-hidden">
                <div className="transition-opacity duration-500 ease-in-out">
                    <blockquote className="text-xl md:text-2xl font-medium text-slate-800 leading-relaxed mb-8 font-serif italic">
                        "{TESTIMONIALS[current].text}"
                    </blockquote>
                    <div className="mt-4">
                        <cite className="not-italic font-bold text-slate-900 text-lg block">
                            {TESTIMONIALS[current].author}
                        </cite>
                        <span className="text-teal-700 text-sm font-medium tracking-wide">
                            {TESTIMONIALS[current].role}
                        </span>
                    </div>
                </div>
            </div>
          </div>

          {/* Controls */}
          <button 
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-teal-700 hover:border-teal-300 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-teal-500"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-2 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-teal-700 hover:border-teal-300 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-teal-500"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-400 ${
                  index === current ? 'bg-teal-600 w-8' : 'bg-slate-300 hover:bg-slate-400 w-2'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === current}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};