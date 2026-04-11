"use client";

import { useState, useEffect } from "react";

type Slide = {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
};

type Props = {
  slides: Slide[];
};

export default function StackedSlider({ slides }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);
  
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null; // Avoid hydration mismatch

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const minSwipeDistance = 50;

  const onTouchStartHandler = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMoveHandler = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEndHandler = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto py-16">
      <div 
        className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24"
        onTouchStart={onTouchStartHandler}
        onTouchMove={onTouchMoveHandler}
        onTouchEnd={onTouchEndHandler}
      >
        
        {/* Left: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col z-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-champagne"></div>
            <span className="text-[10px] tracking-[0.3em] font-sans text-champagne uppercase">
              {slides[activeIndex].subtitle}
            </span>
          </div>
          <h3 className="font-serif text-4xl md:text-5xl text-pearl mb-8 leading-tight uppercase transition-all duration-500">
            {slides[activeIndex].title}
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-lg mb-12 h-24 transition-all duration-500">
            {slides[activeIndex].desc}
          </p>

          <div className="flex gap-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 border border-zinc-700 flex items-center justify-center text-pearl hover:bg-champagne hover:text-obsidian hover:border-champagne transition-all group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 group-hover:-translate-x-1 transition-transform">
                <path strokeLinecap="square" strokeLinejoin="miter" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 border border-zinc-700 flex items-center justify-center text-pearl hover:bg-champagne hover:text-obsidian hover:border-champagne transition-all group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 group-hover:translate-x-1 transition-transform">
                <path strokeLinecap="square" strokeLinejoin="miter" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
          
          {/* Progress Indicators */}
          <div className="flex gap-2 mt-12">
            {slides.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 transition-all duration-500 ${i === activeIndex ? 'w-12 bg-champagne' : 'w-4 bg-zinc-800'}`}
              ></div>
            ))}
          </div>
        </div>

        {/* Right: Stacked Images */}
        <div className="w-full lg:w-1/2 relative h-[400px] md:h-[500px] perspective-1000">
          {slides.map((slide, index) => {
            // Calculate relative offset
            let offset = index - activeIndex;
            if (offset < 0) offset += slides.length; // Wrap around

            // Styling based on offset to create stacking effect
            let zIndex = 30 - offset * 10;
            let scale = 1 - offset * 0.05;
            let translateX = offset * 30; // Move right
            let translateY = offset * 20; // Move down
            let opacity = offset === 0 ? 1 : 1 - offset * 0.3;
            let blur = offset === 0 ? "blur(0px)" : `blur(${offset * 2}px)`;

            // Special case for the image that just slid out (going back)
            if (offset === slides.length - 1 && slides.length > 2) {
              opacity = 0; // Hide the one moving behind immediately to prevent weird transitions
              translateX = -50;
            }

            return (
              <div 
                key={slide.id}
                className="absolute top-0 left-0 w-full h-[90%] md:h-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{
                  zIndex,
                  opacity,
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
                  filter: blur,
                }}
              >
                <div className="w-full h-full border border-zinc-800 overflow-hidden relative shadow-2xl shadow-black/80">
                  <div className="absolute inset-0 bg-obsidian/20 z-10 mix-blend-overlay pointer-events-none"></div>
                  <img 
                    src={slide.image} 
                    alt={slide.title}
                    className="w-full h-full object-cover filter brightness-75 contrast-125"
                  />
                  {/* Decorative corner accents */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-champagne z-20 m-4 opacity-50"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-champagne z-20 m-4 opacity-50"></div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
