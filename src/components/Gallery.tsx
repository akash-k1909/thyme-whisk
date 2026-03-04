"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryImages = [
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1576402434033-6fcd00688005?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=800&auto=format&fit=crop",
];

export default function Gallery() {
    return (
        <section id="gallery" className="py-24 bg-[var(--color-primary)] relative border-t border-white/5">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[var(--color-accent-gold)] font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
                    >
                        Capturing Moments
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
                    >
                        Photo Gallery
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-24 h-1 bg-[var(--color-accent-gold)] mx-auto"
                    />
                </div>

                {/* Masonry-style CSS Grid */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {galleryImages.map((src, index) => (
                        <motion.div
                            key={src}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: (index % 3) * 0.1, duration: 0.6 }}
                            className="relative w-full overflow-hidden rounded-sm break-inside-avoid group cursor-pointer"
                        >
                            <div className="relative w-full" style={{ paddingBottom: index % 2 === 0 ? "120%" : "80%" }}>
                                <Image
                                    src={src}
                                    alt={`Gallery image ${index + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="text-[var(--color-accent-gold)] border border-[var(--color-accent-gold)] px-6 py-2 uppercase tracking-widest text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        View
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 flex justify-center">
                    <a
                        href="#"
                        className="text-gray-400 hover:text-[var(--color-accent-gold)] transition-colors text-sm uppercase tracking-widest flex items-center gap-2"
                    >
                        Follow our Instagram for more <span className="text-xl">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
