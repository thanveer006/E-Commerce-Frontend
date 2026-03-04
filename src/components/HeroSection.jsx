import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroTech from "../assets/hero-tech.png";
import heroFashion from "../assets/hero-fashion.png";
import heroGaming from "../assets/hero-gaming.png";

const slides = [
  {
    id: 1,
    image: heroTech,
    title: "ESSENTIALS",
    subtitle: "The ultimate curated collection.",
  },
  {
    id: 2,
    image: heroFashion,
    title: "MINIMAL",
    subtitle: "Form perfectly meets function.",
  },
  {
    id: 3,
    image: heroGaming,
    title: "PERFORMANCE",
    subtitle: "Engineered for excellence.",
  }
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[65vh] md:h-[85vh] min-h-[400px] w-full overflow-hidden bg-gray-950">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {/* Gradients to ensure text legibility while keeping it clean */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gray-950/90 via-gray-950/40 to-transparent z-10" />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-gray-950/50 to-transparent z-10" />
          
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover object-center grayscale-[0.2]"
          />

          <div className="absolute inset-0 z-20 flex flex-col items-center justify-end text-center pb-20 md:pb-32 px-4">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 md:space-y-6 max-w-7xl mx-auto w-full px-4"
            >
              <h1 className="text-5xl sm:text-7xl md:text-[9rem] leading-none font-black text-white tracking-tighter uppercase drop-shadow-2xl">
                {slides[current].title}
              </h1>

              <p className="text-lg md:text-2xl text-gray-200 font-medium leading-tight tracking-wide drop-shadow-lg">
                {slides[current].subtitle}
              </p>

              <div className="pt-4 md:pt-8">
                <button
                  onClick={() => document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-3 md:px-12 md:py-4 bg-white text-black font-bold rounded-full text-sm md:text-base tracking-widest uppercase hover:bg-gray-200 transition-all hover:scale-105 active:scale-95 shadow-xl"
                >
                  Shop Collection
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Modern minimal slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-700 ease-in-out h-1 md:h-1.5 rounded-full ${index === current
              ? "w-12 md:w-16 bg-white"
              : "w-4 md:w-6 bg-white/30 hover:bg-white/50"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
