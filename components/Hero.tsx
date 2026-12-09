"use client";

import { useState, useEffect } from "react";
import SlideZero from "./hero-slides/SlideZero";
import SlideOne from "./hero-slides/SlideOne";
import SlideTwo from "./hero-slides/SlideTwo";
import SlideThree from "./hero-slides/SlideThree";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [resetTick, setResetTick] = useState(0);
  const totalSlides = 4;

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => clearTimeout(timer);
  }, [currentSlide, resetTick]);

  const handleSelectSlide = (idx: number) => {
    setCurrentSlide(idx);
    setResetTick((prev) => prev + 1);
  };

  return (
    <section className="flex flex-col justify-center relative pt-0 md:pt-1 overflow-hidden">
      {/*
        All slides are stacked in the same grid cell (row 1 / col 1).
        The container therefore always takes the height of the TALLEST slide,
        so every slide has the same height on every device and the layout
        never jumps when slides change.
      */}
      <div className="relative grid w-full xl:min-h-[460px] 2xl:min-h-[500px]">
        <SlideZero currentSlide={currentSlide} />
        <SlideOne currentSlide={currentSlide} />
        <SlideTwo currentSlide={currentSlide} />
        <SlideThree currentSlide={currentSlide} />
      </div>

      {/* Indicators */}
      <div className="flex items-center gap-2 pt-3 sm:pt-4 relative z-30">
        {[0, 1, 2, 3].map((idx) => (
          <button
            key={idx}
            onClick={() => handleSelectSlide(idx)}
            aria-label={`Slide ${idx + 1}`}
            className="p-2 -m-2 focus:outline-none cursor-pointer group flex items-center justify-center"
          >
            <span
              className={`block transition-all duration-300 rounded-full ${
                currentSlide === idx
                  ? "w-11 h-1.5 bg-slate-900 dark:bg-white"
                  : "w-3 h-1.5 bg-slate-400 dark:bg-zinc-600 group-hover:bg-slate-600 dark:group-hover:bg-zinc-400"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
