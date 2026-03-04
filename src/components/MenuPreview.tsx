"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menuCategories = ["Starters", "Main Course", "Desserts", "Beverages"];

const menuItems = {
    "Starters": [
        { name: "Avocado Crostini", description: "Toasted sourdough, smashed avocado, cherry tomatoes, balsamic glaze", price: "₹380" },
        { name: "Mushroom Arancini", description: "Crispy risotto balls stuffed with wild mushrooms and mozzarella", price: "₹420" },
        { name: "Spicy Edamame", description: "Steamed soybeans tossed in chili garlic soy sauce", price: "₹350" },
        { name: "Truffle Fries", description: "Crispy skin-on fries tossed in truffle oil and parmesan", price: "₹320" },
        { name: "Paneer Tikka Cigars", description: "Spiced paneer rolled in crispy phyllo pastry with mint chutney", price: "₹390" },
        { name: "Stuffed Mushroom Caps", description: "Button mushrooms filled with spinach, pine nuts, and feta", price: "₹410" },
    ],
    "Main Course": [
        { name: "Truffle Mushroom Pasta", description: "Handmade fettuccine, creamy truffle sauce, aged parmesan", price: "₹650" },
        { name: "Paneer Steak", description: "Grilled cottage cheese, herb mash, roasted vegetables, pepper jus", price: "₹550" },
        { name: "Thai Green Curry", description: "Assorted exotic vegetables in fragrant coconut curry with jasmine rice", price: "₹580" },
        { name: "Gourmet Margherita", description: "San Marzano tomatoes, fresh mozzarella, sweet basil, olive oil", price: "₹520" },
        { name: "Risotto Cacio e Pepe", description: "Arborio rice, pecorino romano, black pepper, roasted garlic", price: "₹620" },
        { name: "Mediterranean Bowl", description: "Quinoa, falafel, hummus, tzatziki, pickled vegetables, pita bread", price: "₹480" },
    ],
    "Desserts": [
        { name: "Classic Tiramisu", description: "Espresso-soaked ladyfingers, mascarpone cream, cocoa dust", price: "₹380" },
        { name: "Molten Chocolate Lava", description: "Warm chocolate cake with a gooey center, vanilla bean ice cream", price: "₹420" },
        { name: "Pistachio Baklava", description: "Crispy layers of phyllo dough filled with chopped nuts and honey syrup", price: "₹350" },
        { name: "Lemon Panna Cotta", description: "Silky Italian dessert with mixed berry compote and mint", price: "₹360" },
    ],
    "Beverages": [
        { name: "Signature Mocktails", description: "Tropical fruit blends with mint and sparkling soda", price: "₹350" },
        { name: "Artisanal Coffee", description: "Locally roasted beans: Espresso, Cappuccino, or Latte", price: "₹220" },
        { name: "Matcha Latte", description: "Premium grade matcha, steamed oat milk, touch of honey", price: "₹280" },
        { name: "Fresh Cold Press", description: "Seasonal fruit juices cold-pressed to order", price: "₹250" },
    ]
};

export default function MenuPreview() {
    const [activeCategory, setActiveCategory] = useState(menuCategories[0]);

    return (
        <section id="menu" className="py-24 bg-[var(--color-secondary)] text-[var(--color-text-dark)] relative">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[var(--color-accent-brown)] font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
                    >
                        Culinary Experience
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-primary)] mb-6"
                    >
                        Our Menu
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-24 h-1 bg-[var(--color-accent-brown)] mx-auto"
                    />
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
                    {menuCategories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`text-sm md:text-lg font-heading tracking-widest uppercase pb-2 transition-all duration-300 relative ${activeCategory === category
                                    ? "text-[var(--color-accent-brown)] font-bold"
                                    : "text-gray-500 hover:text-[var(--color-primary)]"
                                }`}
                        >
                            {category}
                            {activeCategory === category && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-accent-brown)]"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Menu Items Grid */}
                <div className="min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12"
                        >
                            {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
                                <motion.div
                                    key={item.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group relative flex flex-col sm:flex-row justify-between border-b border-gray-300 pb-6 hover:border-[var(--color-accent-brown)] transition-colors duration-300"
                                >
                                    <div className="sm:pr-8 mb-2 sm:mb-0">
                                        <h3 className="text-xl font-heading font-bold text-[var(--color-primary)] mb-2 group-hover:text-[var(--color-accent-brown)] transition-colors">
                                            {item.name}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                    <div className="shrink-0 flex items-start sm:justify-end mt-1 sm:mt-0">
                                        <span className="text-lg font-semibold text-[var(--color-accent-brown)]">
                                            {item.price}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="#"
                        className="inline-block px-10 py-4 bg-transparent border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white font-semibold text-sm uppercase tracking-widest transition-all duration-300 rounded-sm"
                    >
                        Download Full Menu
                    </a>
                </div>
            </div>
        </section>
    );
}
