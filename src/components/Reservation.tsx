"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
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

    // 3D Parallax logic for mouse hover
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth out the animation
    const smoothX = useSpring(mouseX, { damping: 20, stiffness: 100 });
    const smoothY = useSpring(mouseY, { damping: 20, stiffness: 100 });

    // Map mouse position to rotation
    const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
    const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        // Normalize mouse position between -0.5 and 0.5
        const x = (e.clientX - rect.left) / width - 0.5;
        const y = (e.clientY - rect.top) / height - 0.5;

        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <section
            id="reservations"
            className="relative min-h-screen py-24 bg-[#0B0B0B] flex items-center justify-center overflow-hidden"
        >
            {/* Background Ambience */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#C89B3C]/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#7A5C3E]/5 rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">

                {/* Left Side Text */}
                <div className="w-full lg:w-5/12 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-[#C89B3C] font-medium tracking-[0.3em] uppercase text-sm mb-6 block drop-shadow-md">
                            Exclusive Access
                        </span>
                        <h2 className="text-5xl md:text-7xl font-heading font-bold text-white mb-8 leading-tight drop-shadow-2xl">
                            Reserve Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C89B3C] to-[#7A5C3E]">
                                Experience
                            </span>
                        </h2>

                        <p className="text-gray-400 font-body text-lg leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0">
                            Step into the future of dining. Secure your table at Thyme & Whisk for an immersive, unforgettable culinary journey.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-8">
                            <div className="flex items-center gap-4 group cursor-pointer">
                                <div className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-[#C89B3C] group-hover:bg-[#C89B3C] group-hover:text-black transition-all duration-300">
                                    <Phone size={20} />
                                </div>
                                <div className="text-left">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 mb-1">Direct Call</p>
                                    <p className="text-white text-lg font-heading tracking-wider">+91 98765 43210</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* 3D Floating Glass Panel Form */}
                <div
                    className="w-full lg:w-6/12 perspective-1000"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                >
                    <motion.div
                        style={{
                            rotateX,
                            rotateY,
                            transformStyle: "preserve-3d"
                        }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        {/* Glowing Backdrop */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#C89B3C]/20 to-[#7A5C3E]/20 blur-3xl rounded-[2rem] -z-10" />

                        <div className="bg-[#1A1A1A]/40 backdrop-blur-2xl p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-[0_0_50px_rgba(200,155,60,0.1)] relative overflow-hidden">
                            {/* Highlight flare top edge */}
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C89B3C]/50 to-transparent" />

                            <h3
                                className="text-2xl md:text-3xl font-heading font-bold text-white mb-8 border-b border-white/10 pb-6"
                                style={{ transform: "translateZ(40px)" }} // Add 3D depth to the title
                            >
                                Booking Details
                            </h3>

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6"
                                style={{ transform: "translateZ(20px)" }} // Add 3D depth to the form
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name Input */}
                                    <div className="relative group">
                                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-[0.2em] mb-2">Name</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-[#C89B3C] transition-colors" />
                                            <input
                                                type="text"
                                                required
                                                placeholder="Your full name"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full bg-black/60 border border-white/5 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-[#C89B3C] focus:bg-black/80 transition-all placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {/* Phone Input */}
                                    <div className="relative group">
                                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-[0.2em] mb-2">Phone</label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-[#C89B3C] transition-colors" />
                                            <input
                                                type="tel"
                                                required
                                                placeholder="Your phone number"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full bg-black/60 border border-white/5 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-[#C89B3C] focus:bg-black/80 transition-all placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {/* Date Input */}
                                    <div className="relative group">
                                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-[0.2em] mb-2">Date</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-[#C89B3C] transition-colors" />
                                            <input
                                                type="date"
                                                required
                                                value={formData.date}
                                                min={new Date().toISOString().split('T')[0]}
                                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                className="w-full bg-black/60 border border-white/5 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-[#C89B3C] focus:bg-black/80 transition-all [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>

                                    {/* Time Input */}
                                    <div className="relative group">
                                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-[0.2em] mb-2">Time</label>
                                        <div className="relative">
                                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-[#C89B3C] transition-colors" />
                                            <input
                                                type="time"
                                                required
                                                value={formData.time}
                                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                                className="w-full bg-black/60 border border-white/5 text-white px-12 py-4 rounded-xl focus:outline-none focus:border-[#C89B3C] focus:bg-black/80 transition-all [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>

                                    {/* Guests */}
                                    <div className="relative group md:col-span-2">
                                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-[0.2em] mb-2">Guests</label>
                                        <div className="relative">
                                            <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-[#C89B3C] transition-colors" />
                                            <select
                                                required
                                                value={formData.guests}
                                                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                                                className="w-full bg-black/60 border border-white/5 text-white pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-[#C89B3C] focus:bg-black/80 transition-all appearance-none outline-none"
                                            >
                                                {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map(num => (
                                                    <option key={num} value={num} className="bg-[#1A1A1A]">{num} Guest{num !== 1 && 's'}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6">
                                    <button
                                        type="submit"
                                        disabled={status === "submitting" || status === "success"}
                                        style={{ transform: "translateZ(30px)" }} // Make button float up more
                                        className="w-full py-5 bg-gradient-to-r from-[#C89B3C] to-[#7A5C3E] text-black hover:opacity-90 font-bold text-sm uppercase tracking-[0.2em] transition-all duration-300 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center relative overflow-hidden shadow-[0_10px_30px_rgba(200,155,60,0.3)] hover:shadow-[0_15px_40px_rgba(200,155,60,0.5)]"
                                    >
                                        {status === "idle" && "Confirm Reservation"}
                                        {status === "submitting" && (
                                            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                                        )}
                                        {status === "success" && "Table Booked!"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
