"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";

export default function Location() {
    return (
        <section id="location" className="relative py-24 bg-[#0B0B0B] border-t border-white/5 overflow-hidden flex justify-center items-center min-h-[80vh]">

            {/* Background glow for map area */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[800px] h-[800px] bg-[#C89B3C]/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">

                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[#C89B3C] font-medium tracking-[0.3em] uppercase text-sm mb-4 block"
                    >
                        Find Us
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 drop-shadow-xl"
                    >
                        The Destination
                    </motion.h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C89B3C] to-transparent mx-auto" />
                </div>

                {/* Abstract Map UI */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative w-full max-w-4xl h-[400px] md:h-[500px] bg-[#111111] rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex items-center justify-center p-4 md:p-12 mb-12 group"
                >
                    {/* Subtle Grid Pattern representing abstract city map */}
                    <div
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                            backgroundSize: '40px 40px'
                        }}
                    />

                    {/* Glowing Target Area */}
                    <div className="relative flex flex-col items-center justify-center">

                        {/* The Glowing Marker Effect */}
                        <div className="relative flex items-center justify-center w-24 h-24 mb-6">
                            <div className="absolute inset-0 bg-[#C89B3C]/20 rounded-full blur-xl animate-pulse" />
                            <div className="absolute inset-0 border border-[#C89B3C]/50 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                            <div className="absolute inset-4 border border-[#C89B3C]/30 rounded-full animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
                            <div className="relative bg-[#C89B3C] w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_30px_#C89B3C] z-10">
                                <MapPin className="text-black w-6 h-6" />
                            </div>
                        </div>

                        <h3 className="text-2xl md:text-4xl font-heading text-white font-bold mb-2">
                            Benz Circle
                        </h3>
                        <p className="text-gray-400 font-body text-lg uppercase tracking-[0.2em] mb-8">
                            Vijayawada, Andhra Pradesh
                        </p>

                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href={`https://maps.google.com/?q=Benz+Circle,Vijayawada`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/20 hover:bg-white/10 hover:border-[#C89B3C] text-white rounded-full transition-all backdrop-blur-md group-hover:shadow-[0_0_20px_rgba(200,155,60,0.2)]"
                        >
                            <Navigation className="w-5 h-5 text-[#C89B3C]" />
                            <span className="font-semibold tracking-wider text-sm uppercase">Get Directions</span>
                        </motion.a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
