"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function OurStory() {
    const containerRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Background slow zoom effect based on scroll
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const bgOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 0.6, 0.6, 0.3]);

    // First text block animations
    const text1Y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);
    const text1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.3, 0.4], [0, 1, 1, 0]);

    // Second text block animations
    const text2Y = useTransform(scrollYProgress, [0.3, 0.6], [100, 0]);
    const text2Opacity = useTransform(scrollYProgress, [0.3, 0.45, 0.6, 0.7], [0, 1, 1, 0]);

    // Third text block animations
    const text3Y = useTransform(scrollYProgress, [0.6, 0.9], [100, 0]);
    const text3Opacity = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);

    return (
        <section
            ref={containerRef}
            id="about"
            className="relative w-full h-[300vh] bg-[#0B0B0B]"
        >
            {/* Sticky Background Image Container */}
            <div className="sticky top-0 w-full h-screen overflow-hidden">
                <motion.div
                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://picsum.photos/seed/storybg/2070/1380')",
                        scale: bgScale,
                        opacity: bgOpacity
                    }}
                />
                {/* Dark vignettes for blending with adjacent sections */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B] via-transparent to-[#0B0B0B] opacity-90" />
            </div>

            {/* Parallax Scrolling Content Overlay */}
            <div className="absolute top-0 left-0 w-full h-[300vh] pointer-events-none">

                {/* Step 1 */}
                <div className="absolute top-[50vh] w-full flex justify-center px-4">
                    <motion.div
                        style={{ y: text1Y, opacity: text1Opacity }}
                        className="max-w-4xl text-center"
                    >
                        <span className="text-[#C89B3C] font-medium tracking-[0.3em] uppercase text-sm mb-6 block drop-shadow-lg">
                            The Essence
                        </span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight drop-shadow-2xl">
                            At Thyme & Whisk, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                                every dish is crafted
                            </span> <br />
                            like a piece of art.
                        </h2>
                    </motion.div>
                </div>

                {/* Step 2 */}
                <div className="absolute top-[150vh] w-full flex justify-center px-4">
                    <motion.div
                        style={{ y: text2Y, opacity: text2Opacity }}
                        className="max-w-3xl text-center"
                    >
                        <p className="text-2xl md:text-4xl font-heading font-light leading-relaxed text-gray-200 drop-shadow-lg">
                            "Our chefs combine fresh ingredients with boundless creativity to create unforgettable dining moments that linger long after the last bite."
                        </p>
                    </motion.div>
                </div>

                {/* Step 3 */}
                <div className="absolute top-[250vh] w-full flex flex-col items-center px-4">
                    <motion.div
                        style={{ y: text3Y, opacity: text3Opacity }}
                        className="max-w-2xl text-center flex flex-col items-center pointer-events-auto"
                    >
                        <h3 className="text-3xl md:text-5xl font-heading text-white mb-8 drop-shadow-xl">
                            Elevate Your Senses
                        </h3>
                        <div className="w-1px h-24 bg-gradient-to-b from-[#C89B3C] to-transparent mb-10 mx-auto" style={{ width: '1px' }} />
                        <a
                            href="#reservations"
                            className="inline-block px-10 py-4 bg-transparent border border-[#C89B3C] text-[#C89B3C] hover:bg-[#C89B3C] hover:text-black font-semibold text-sm uppercase tracking-[0.2em] transition-all duration-500 rounded-none backdrop-blur-sm"
                        >
                            Discover More
                        </a>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
