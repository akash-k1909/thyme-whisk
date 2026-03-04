"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Menu", href: "#menu" },
        { name: "About", href: "#about" },
        { name: "Gallery", href: "#gallery" },
        { name: "Reviews", href: "#reviews" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled
                    ? "bg-[var(--color-primary)]/95 backdrop-blur-md py-4 shadow-lg"
                    : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl font-bold tracking-wider font-heading text-[var(--color-accent-gold)]">
                        THYME & WHISK
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-[var(--color-text-light)] hover:text-[var(--color-accent-gold)] transition-colors uppercase tracking-widest"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="#reservations"
                        className="px-6 py-2.5 bg-[var(--color-accent-gold)] text-[var(--color-primary)] font-semibold text-sm uppercase tracking-widest hover:bg-[var(--color-text-light)] transition-colors duration-300 rounded-sm"
                    >
                        Reserve Table
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-[var(--color-text-light)] focus:outline-none"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <div
                className={`md:hidden absolute w-full bg-[var(--color-primary)]/95 backdrop-blur-xl transition-all duration-300 ease-in-out ${isMobileMenuOpen
                        ? "max-h-[400px] opacity-100 py-6 border-t border-white/10"
                        : "max-h-0 opacity-0 overflow-hidden"
                    }`}
            >
                <div className="flex flex-col items-center gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-medium text-[var(--color-text-light)] hover:text-[var(--color-accent-gold)] transition-colors uppercase tracking-widest"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="#reservations"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="px-8 py-3 w-3/4 text-center bg-[var(--color-accent-gold)] text-[var(--color-primary)] font-semibold text-sm uppercase tracking-widest hover:bg-[var(--color-text-light)] transition-colors duration-300 rounded-sm mt-2"
                    >
                        Reserve Table
                    </a>
                </div>
            </div>
        </nav>
    );
}
