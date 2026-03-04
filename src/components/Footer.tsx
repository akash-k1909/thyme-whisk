import Link from "next/link";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[var(--color-primary)] pt-20 pb-10 border-t border-white/5 relative z-10">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <h3 className="text-3xl font-heading font-bold tracking-wider text-[var(--color-accent-gold)]">
                            THYME & WHISK
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                            Experience modern vegetarian cuisine crafted with fresh ingredients and creative presentation in the heart of Hyderabad.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-accent-gold)] hover:text-[var(--color-primary)] transition-all duration-300">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-accent-gold)] hover:text-[var(--color-primary)] transition-all duration-300">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-accent-gold)] hover:text-[var(--color-primary)] transition-all duration-300">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold mb-6 text-white uppercase tracking-wider">
                            Quick Links
                        </h4>
                        <ul className="space-y-4">
                            {["Home", "Our Menu", "Story", "Gallery", "Reservations"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`#${item.toLowerCase().replace(" ", "-")}`}
                                        className="text-gray-400 hover:text-[var(--color-accent-gold)] transition-colors text-sm uppercase tracking-wider"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold mb-6 text-white uppercase tracking-wider">
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-4 text-gray-400 text-sm">
                                <MapPin size={18} className="text-[var(--color-accent-gold)] shrink-0 mt-1" />
                                <span>Benz Circle, Vijayawada<br />Andhra Pradesh</span>
                            </li>
                            <li className="flex items-center gap-4 text-gray-400 text-sm">
                                <Phone size={18} className="text-[var(--color-accent-gold)] shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-4 text-gray-400 text-sm">
                                <Mail size={18} className="text-[var(--color-accent-gold)] shrink-0" />
                                <span>hello@thymewhisk.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div>
                        <h4 className="text-lg font-heading font-semibold mb-6 text-white uppercase tracking-wider">
                            Opening Hours
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-4 text-gray-400 text-sm">
                                <Clock size={18} className="text-[var(--color-accent-gold)] shrink-0 mt-1" />
                                <div className="w-full">
                                    <div className="flex justify-between border-b border-white/10 pb-2 mb-2">
                                        <span>Monday - Friday</span>
                                        <span>11 AM - 11 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday - Sunday</span>
                                        <span>11 AM - 11 PM</span>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Thyme & Whisk. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
