"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Priya Sharma",
        role: "Food Blogger",
        content: "An absolute gem! The truffle mushroom pasta is divine, and the ambiance makes you feel like you've stepped into a luxury European cafe right here in Hyderabad.",
        rating: 5,
    },
    {
        id: 2,
        name: "Rahul Verma",
        role: "Regular Customer",
        content: "Amazing ambience and delicious food. Perfect place for family dinners or a quiet evening. The mocktails are incredibly refreshing.",
        rating: 5,
    },
    {
        id: 3,
        name: "Ananya Reddy",
        role: "Design Consultant",
        content: "The aesthetic of this place is breathtaking. Every corner is photogenic, and the attention to detail in presentation elevates the entire dining experience.",
        rating: 5,
    },
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            handleNext();
        }, 5000);

        return () => clearInterval(interval);
    }, [currentIndex, isAutoPlaying]);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="reviews" className="py-24 bg-[var(--color-secondary)] relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-5xl relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[var(--color-accent-brown)] font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
                    >
                        Guest Experiences
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-primary)] mb-6"
                    >
                        What They Say
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-24 h-1 bg-[var(--color-accent-brown)] mx-auto"
                    />
                </div>

                <div
                    className="relative px-4 py-8 md:p-12 bg-white rounded-lg shadow-xl"
                    onMouseEnter={() => setIsAutoPlaying(false)}
                    onMouseLeave={() => setIsAutoPlaying(true)}
                >
                    <Quote className="absolute top-6 left-6 md:top-10 md:left-10 text-[var(--color-accent-brown)]/10 w-16 h-16 md:w-24 md:h-24 -z-0" />

                    <div className="relative z-10 min-h-[250px] flex items-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="w-full text-center"
                            >
                                <div className="flex justify-center gap-1 mb-6">
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <Star key={i} className="text-[var(--color-accent-gold)] fill-[var(--color-accent-gold)] w-5 h-5" />
                                    ))}
                                </div>

                                <p className="text-xl md:text-2xl lg:text-3xl font-heading text-[var(--color-primary)] mb-8 leading-relaxed max-w-3xl mx-auto italic">
                                    "{testimonials[currentIndex].content}"
                                </p>

                                <div>
                                    <h4 className="font-bold text-lg text-[var(--color-primary)]">
                                        {testimonials[currentIndex].name}
                                    </h4>
                                    <p className="text-sm text-[var(--color-accent-brown)] font-medium uppercase tracking-wider mt-1">
                                        {testimonials[currentIndex].role}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Controls */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 md:-mx-6 pointer-events-none">
                        <button
                            onClick={handlePrev}
                            className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[var(--color-primary)] hover:text-white hover:bg-[var(--color-accent-brown)] transition-all duration-300 pointer-events-auto"
                        >
                            <ChevronLeft />
                        </button>
                        <button
                            onClick={handleNext}
                            className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[var(--color-primary)] hover:text-white hover:bg-[var(--color-accent-brown)] transition-all duration-300 pointer-events-auto"
                        >
                            <ChevronRight />
                        </button>
                    </div>

                    {/* Dots */}
                    <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-3">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? "bg-[var(--color-accent-brown)] scale-125"
                                        : "bg-[var(--color-accent-brown)]/20"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
