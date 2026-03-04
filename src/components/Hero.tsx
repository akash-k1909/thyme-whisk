"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop')",
                }}
            >
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-black/60" />
            </div>

            <div className="container relative z-10 mx-auto px-6 max-w-7xl flex flex-col items-center text-center">
                {/* Animated Text Block */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-3xl"
                >
                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 1 }}
                        className="text-[var(--color-accent-gold)] font-medium tracking-[0.2em] uppercase text-sm md:text-base mb-6"
                    >
                        Where Flavors Meet Elegance
                    </motion.h2>

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white leading-tight mb-8 drop-shadow-lg"
                    >
                        THYME & WHISK
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="text-lg md:text-xl text-gray-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md"
                    >
                        Experience modern vegetarian cuisine crafted with fresh ingredients and creative presentation.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.1, duration: 0.8 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <a
                            href="#menu"
                            className="px-8 py-4 bg-transparent border border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] hover:bg-[var(--color-accent-gold)] hover:text-[var(--color-primary)] font-semibold text-sm uppercase tracking-widest transition-all duration-300 rounded-sm w-full sm:w-auto text-center"
                        >
                            View Menu
                        </a>
                        <a
                            href="#reservations"
                            className="px-8 py-4 bg-[var(--color-accent-gold)] text-[var(--color-primary)] hover:bg-white font-semibold text-sm uppercase tracking-widest transition-all duration-300 rounded-sm w-full sm:w-auto text-center"
                        >
                            Reserve Table
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
            >
                <span className="text-white/60 text-xs tracking-widest uppercase">Scroll Explore</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="w-[1px] h-10 bg-gradient-to-b from-[var(--color-accent-gold)] to-transparent"
                />
            </motion.div>
        </section>
    );
}
