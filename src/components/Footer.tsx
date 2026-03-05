"use client";

import { Instagram, Facebook, Twitter, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black text-white py-16 border-t border-white/10 relative overflow-hidden">
            {/* Background abstract glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#C89B3C]/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                    {/* Brand Col */}
                    <div className="lg:col-span-1">
                        <h3 className="text-3xl font-heading font-bold text-white mb-6 tracking-wide drop-shadow-md">
                            THYME <span className="text-[#C89B3C]">&</span> WHISK
                        </h3>
                        <p className="text-gray-400 font-light leading-relaxed mb-8">
                            Where Flavor Meets Art. Elevating vegetarian cuisine to new heights in a luxurious, futuristic dining space.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-[#C89B3C] hover:border-[#C89B3C] transition-all duration-300 hover:bg-[#C89B3C]/10">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-[#C89B3C] hover:border-[#C89B3C] transition-all duration-300 hover:bg-[#C89B3C]/10">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:text-[#C89B3C] hover:border-[#C89B3C] transition-all duration-300 hover:bg-[#C89B3C]/10">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold text-white mb-6 uppercase tracking-widest border-l-2 border-[#C89B3C] pl-3">Explore</h4>
                        <ul className="space-y-4">
                            {['Home', 'Our Story', 'Menu', 'Gallery', 'Reservations'].map((link) => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-[#C89B3C] transition-colors relative group inline-block font-body text-sm uppercase tracking-wider">
                                        {link}
                                        <span className="absolute left-0 bottom-0 w-0 h-px bg-[#C89B3C] transition-all duration-300 group-hover:w-full" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Col */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold text-white mb-6 uppercase tracking-widest border-l-2 border-[#C89B3C] pl-3">Contact</h4>
                        <ul className="space-y-5 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-[#C89B3C] shrink-0 mt-1" size={18} />
                                <span className="leading-relaxed font-body text-sm">
                                    Benz Circle,<br />
                                    Vijayawada, Andhra Pradesh
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-[#C89B3C] shrink-0" size={18} />
                                <span className="font-body text-sm">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-[#C89B3C] shrink-0" size={18} />
                                <span className="font-body text-sm">hello@thymewhisk.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold text-white mb-6 uppercase tracking-widest border-l-2 border-[#C89B3C] pl-3">Newsletter</h4>
                        <p className="text-gray-400 mb-4 font-body text-sm leading-relaxed">Subscribe to receive updates on exclusive events and seasonal menus.</p>
                        <form className="relative mt-2 group">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 rounded-md focus:outline-none focus:border-[#C89B3C] transition-colors font-body text-sm placeholder:text-gray-600"
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#C89B3C] font-semibold text-xs tracking-widest uppercase hover:text-white transition-colors"
                            >
                                Join
                            </button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                    <p className="text-gray-500 font-body text-xs tracking-wider uppercase">
                        &copy; {new Date().getFullYear()} Thyme & Whisk. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-gray-500 font-body tracking-wider uppercase">
                        <a href="#" className="hover:text-[#C89B3C] transition-colors">Privacy</a>
                        <a href="#" className="hover:text-[#C89B3C] transition-colors">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
