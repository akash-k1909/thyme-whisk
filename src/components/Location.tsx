"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Location() {
    return (
        <section id="contact" className="py-24 bg-[var(--color-primary)] relative border-t border-white/5">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[var(--color-accent-gold)] font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
                    >
                        Find Us
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
                    >
                        Location & Contact
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-24 h-1 bg-[var(--color-accent-gold)] mx-auto"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5 space-y-10"
                    >
                        <div className="bg-[#1A1A1A] p-8 md:p-10 rounded-sm border border-white/5 space-y-8">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[var(--color-accent-gold)]/10 flex items-center justify-center text-[var(--color-accent-gold)] shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-xl mb-2">Address</h4>
                                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                                        Thyme & Whisk<br />
                                        Benz Circle, Vijayawada<br />
                                        Andhra Pradesh, 520010
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[var(--color-accent-gold)]/10 flex items-center justify-center text-[var(--color-accent-gold)] shrink-0">
                                    <Clock size={24} />
                                </div>
                                <div className="w-full">
                                    <h4 className="text-white font-bold text-xl mb-2">Hours</h4>
                                    <div className="flex justify-between text-gray-400 text-sm md:text-base border-b border-white/10 pb-2 mb-2">
                                        <span>Monday - Sunday</span>
                                        <span>11:00 AM - 11:00 PM</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 rounded-full bg-[var(--color-accent-gold)]/10 flex items-center justify-center text-[var(--color-accent-gold)] shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-xl mb-2">Contact</h4>
                                    <p className="text-gray-400 text-sm md:text-base mb-1">+91 98765 43210</p>
                                    <p className="text-gray-400 text-sm md:text-base">hello@thymewhisk.com</p>
                                </div>
                            </div>
                        </div>

                        <a
                            href="https://wa.me/919876543210"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-5 bg-[#25D366] text-white hover:bg-[#128C7E] font-bold text-sm uppercase tracking-[0.2em] transition-all duration-300 rounded-sm flex justify-center items-center gap-2"
                        >
                            Message on WhatsApp
                        </a>
                    </motion.div>

                    {/* Map Embed */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-7 h-[500px] w-full bg-gray-900 rounded-sm overflow-hidden border border-white/10 filter grayscale hover:grayscale-0 transition-all duration-700"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15319.462704043694!2d80.64819779313437!3d16.49576852336829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35f0a2a7d81943%3A0x8ba5d78f65df94b8!2sBenz%20Circle%2C%20Vijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1709569733475!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
