"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function OurStory() {
    return (
        <section id="about" className="py-24 bg-[var(--color-primary)] overflow-hidden relative">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Images Grid */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4 md:gap-6 relative z-10">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="space-y-4 md:space-y-6 mt-12 md:mt-16"
                            >
                                <div className="relative h-64 md:h-80 w-full rounded-sm overflow-hidden">
                                    <Image
                                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop"
                                        alt="Restaurant Interior"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="relative h-48 md:h-56 w-full rounded-sm overflow-hidden">
                                    <Image
                                        src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop"
                                        alt="Chef cooking"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                                className="space-y-4 md:space-y-6 mb-12 md:mb-16"
                            >
                                <div className="relative h-48 md:h-56 w-full rounded-sm overflow-hidden">
                                    <Image
                                        src="https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1000&auto=format&fit=crop"
                                        alt="Plated steak"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="relative h-64 md:h-80 w-full rounded-sm overflow-hidden">
                                    <Image
                                        src="https://images.unsplash.com/photo-1505826759037-ea0625c27711?q=80&w=1000&auto=format&fit=crop"
                                        alt="Elegant table setup"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </div>
                        {/* Background decorative blob */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--color-accent-gold)]/10 rounded-full blur-3xl -z-0" />
                    </div>

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="w-full lg:w-1/2 text-center lg:text-left"
                    >
                        <span className="text-[var(--color-accent-gold)] font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
                            Our Story
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-8 leading-tight">
                            A Culinary Journey of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-gold)] to-[var(--color-accent-brown)]">
                                Taste & Elegance
                            </span>
                        </h2>

                        <div className="space-y-6 text-gray-400 font-light leading-relaxed mb-10 text-lg">
                            <p>
                                Thyme & Whisk is a modern dining destination where culinary creativity meets a warm and inviting atmosphere.
                            </p>
                            <p>
                                Inspired by the luxury cafes of Hyderabad, our chefs craft each dish with fresh, locally-sourced ingredients and artistic presentation to deliver a memorable botanical experience. Every plate tells a story of passion, tradition, and modern innovation.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-10 border-t border-white/10 pt-10">
                            <div>
                                <h4 className="text-3xl font-heading font-bold text-white mb-2">15+</h4>
                                <p className="text-sm text-[var(--color-accent-gold)] uppercase tracking-wider">Years Exp.</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-heading font-bold text-white mb-2">50+</h4>
                                <p className="text-sm text-[var(--color-accent-gold)] uppercase tracking-wider">Signature Dishes</p>
                            </div>
                            <div className="hidden md:block">
                                <h4 className="text-3xl font-heading font-bold text-white mb-2">10k+</h4>
                                <p className="text-sm text-[var(--color-accent-gold)] uppercase tracking-wider">Happy Guests</p>
                            </div>
                        </div>

                        <a
                            href="#reservations"
                            className="inline-block px-8 py-4 bg-transparent border border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] hover:bg-[var(--color-accent-gold)] hover:text-[var(--color-primary)] font-semibold text-sm uppercase tracking-widest transition-all duration-300 rounded-sm"
                        >
                            Book Your Table
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
