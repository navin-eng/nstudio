'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const REVIEWS = [
  {
    quote: "NStudio completely transformed our visual brand. Their attention to design details is comparable to Apple's minimalism. The website they developed in Next.js load in less than a second, and our sign-ups increased by 40% in two months.",
    name: "Saurav Rijal",
    role: "CEO, Himalayan Trekking Group",
    stars: 5,
  },
  {
    quote: "Excellent communication and absolute professionalism. The client portal they provided let us review mockups, upload assets, track the development sprint status, and pay our deposit directly. Highly recommended digital studio in Nepal.",
    name: "Anjali Shrestha",
    role: "Director of Marketing, AeroBank Ltd",
    stars: 5,
  },
  {
    quote: "Their video production team was stellar. They delivered high-production value commercials, clean color grading, and animations that matched our brand guidelines. NStudio is our long-term partner.",
    name: "Pradip Karki",
    role: "Founder, Karki Tech Solutions",
    stars: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section className="relative py-24 bg-brand-dark px-6 border-t border-white/5">
      <div className="mx-auto max-w-5xl text-center">
        {/* Quote Icon */}
        <div className="inline-flex p-4 rounded-full bg-white/5 text-primary-blue mb-8">
          <Quote className="w-8 h-8 fill-primary-blue" />
        </div>

        {/* Carousel Window */}
        <div className="relative min-h-[260px] sm:min-h-[220px] flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl"
            >
              {/* Stars */}
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(REVIEWS[index].stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-orange text-accent-orange" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="text-xl sm:text-2xl text-white font-medium leading-relaxed mb-6 italic">
                &ldquo;{REVIEWS[index].quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div>
                <cite className="not-italic font-bold text-white text-base block mb-0.5">
                  {REVIEWS[index].name}
                </cite>
                <span className="text-xs text-light-gray/50 uppercase tracking-widest font-semibold">
                  {REVIEWS[index].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center space-x-4">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-light-gray hover:text-white transition-all hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex space-x-1.5">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === i ? 'bg-primary-blue w-6' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-light-gray hover:text-white transition-all hover:scale-105"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
