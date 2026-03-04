"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Phone, User } from "lucide-react";

export default function Reservation() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
    });

    const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");
        // Simulate network request
        setTimeout(() => {
            setStatus("success");
            setTimeout(() => setStatus("idle"), 3000);
            setFormData({
                name: "",
                phone: "",
                date: "",
                time: "",
                guests: "2",
            });
        }, 1500);
    };

    return (
        <section id="reservations" className="py-24 bg-[var(--color-primary)] relative border-t border-white/10">
            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

                    {/* Text Content */}
                    <div className="w-full lg:w-5/12">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-[var(--color-accent-gold)] font-medium tracking-[0.2em] uppercase text-sm mb-4 block">
                                Join Us
                            </span>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                                Reserve Your <br /> Experience
                            </h2>

                            <div className="w-24 h-1 bg-[var(--color-accent-gold)] mb-8" />

                            <p className="text-gray-400 font-light leading-relaxed mb-8">
                                Secure your table at Thyme & Whisk for an unforgettable dining experience. Whether it's an intimate dinner, a family gathering, or a special celebration, we look forward to serving you.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full border border-[var(--color-accent-gold)] flex items-center justify-center text-[var(--color-accent-gold)]">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-1">Direct Call</p>
                                        <p className="text-white text-lg">+91 98765 43210</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full border border-[var(--color-accent-gold)] flex items-center justify-center text-[var(--color-accent-gold)]">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-1">Open Daily</p>
                                        <p className="text-white text-lg">11:00 AM - 11:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Form */}
                    <div className="w-full lg:w-7/12">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-[#1A1A1A] p-8 md:p-12 rounded-sm border border-white/5"
                        >
                            <h3 className="text-2xl font-heading font-bold text-white mb-8 border-b border-white/10 pb-4">
                                Booking Details
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name Input */}
                                    <div className="relative">
                                        <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                            <input
                                                type="text"
                                                required
                                                placeholder="Your full name"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full bg-black/50 border border-white/10 text-white px-12 py-4 rounded-sm focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {/* Phone Input */}
                                    <div className="relative">
                                        <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Phone</label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                            <input
                                                type="tel"
                                                required
                                                placeholder="Your phone number"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full bg-black/50 border border-white/10 text-white px-12 py-4 rounded-sm focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {/* Date Input */}
                                    <div className="relative">
                                        <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                                            <input
                                                type="date"
                                                required
                                                value={formData.date}
                                                min={new Date().toISOString().split('T')[0]}
                                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                className="w-full bg-black/50 border border-white/10 text-white px-12 py-4 rounded-sm focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>

                                    {/* Time and Guests */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="relative">
                                            <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Time</label>
                                            <input
                                                type="time"
                                                required
                                                value={formData.time}
                                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                                className="w-full bg-black/50 border border-white/10 text-white px-4 py-4 rounded-sm focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors [color-scheme:dark]"
                                            />
                                        </div>

                                        <div className="relative">
                                            <label className="block text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Guests</label>
                                            <div className="relative">
                                                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 hidden sm:block" />
                                                <select
                                                    required
                                                    value={formData.guests}
                                                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                                                    className="w-full bg-black/50 border border-white/10 text-white pl-4 sm:pl-12 pr-4 py-4 rounded-sm focus:outline-none focus:border-[var(--color-accent-gold)] transition-colors appearance-none"
                                                >
                                                    {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map(num => (
                                                        <option key={num} value={num} className="bg-[#1A1A1A]">{num} Person{num !== 1 && 's'}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        disabled={status === "submitting" || status === "success"}
                                        className="w-full py-5 bg-[var(--color-accent-gold)] text-[var(--color-primary)] hover:bg-white font-bold text-sm uppercase tracking-[0.2em] transition-all duration-300 rounded-sm disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                                    >
                                        {status === "idle" && "Book Table"}
                                        {status === "submitting" && (
                                            <div className="w-5 h-5 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
                                        )}
                                        {status === "success" && "Booking Confirmed!"}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
