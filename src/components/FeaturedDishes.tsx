"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const featuredDishes = [
    {
        id: 1,
        name: "Truffle Mushroom Pasta",
        description: "Handmade fettuccine, wild mushrooms, creamy truffle sauce, aged parmesan.",
        price: "₹650",
        image: "https://images.unsplash.com/photo-1626844131082-256783844137?q=80&w=1000&auto=format&fit=crop",
    },
    {
        id: 2,
        name: "Paneer Steak",
        description: "Grilled cottage cheese steak, herb mash, roasted vegetables, pepper jus.",
        price: "₹550",
        image: "https://plus.unsplash.com/premium_photo-1669830509618-2ecbe73bbbc2?q=80&w=1000&auto=format&fit=crop",
    },
    {
        id: 3,
        name: "Loaded Nachos",
        description: "Crispy corn tortillas, melted cheddar, jalapenos, fresh salsa, sour cream.",
        price: "₹450",
        image: "https://images.unsplash.com/photo-1549488344-c6a65df19f07?q=80&w=1000&auto=format&fit=crop",
    },
    {
        id: 4,
        name: "Signature Mocktails",
        description: "Our signature blend of fresh tropical fruits, mint, and sparkling soda.",
        price: "₹350",
        image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=1000&auto=format&fit=crop",
    },
];

export default function FeaturedDishes() {
    return (
        <section className="py-24 bg-[var(--color-primary)] relative">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent-gold)]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-accent-brown)]/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[var(--color-accent-gold)] font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
                    >
                        Chef's Recommendations
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
                    >
                        Signature Dishes
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-24 h-1 bg-[var(--color-accent-gold)] mx-auto"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredDishes.map((dish, index) => (
                        <motion.div
                            key={dish.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative h-80 mb-6 overflow-hidden rounded-t-sm">
                                {/* Image */}
                                <Image
                                    src={dish.image}
                                    alt={dish.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                                {/* Price tag */}
                                <div className="absolute top-4 right-4 bg-[var(--color-primary)]/90 backdrop-blur-sm px-4 py-2 border border-[var(--color-accent-gold)]/30 rounded-full">
                                    <span className="text-[var(--color-accent-gold)] font-semibold">{dish.price}</span>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-[var(--color-accent-gold)] transition-colors">
                                    {dish.name}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                    {dish.description}
                                </p>
                                <div className="flex items-center gap-2 text-[var(--color-accent-gold)] text-sm font-semibold uppercase tracking-wider group-hover:gap-4 transition-all">
                                    <span>Discover</span>
                                    <span>→</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
