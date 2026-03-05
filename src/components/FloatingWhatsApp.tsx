"use client";

import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
    const phoneNumber = "919876543210";
    const message = "Hi! I'd like to reserve a table at Thyme & Whisk.";

    return (
        <a
            href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 rounded-full text-white shadow-[0_10px_30px_rgba(34,197,94,0.4)] hover:shadow-[0_10px_40px_rgba(34,197,94,0.6)] hover:-translate-y-1 hover:scale-105 transition-all duration-300 group"
            aria-label="Chat on WhatsApp"
        >
            <div className="absolute inset-0 bg-green-400 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
            <MessageCircle className="w-6 h-6 z-10 relative" />

            {/* Tooltip on hover */}
            <div className="absolute right-full mr-4 bg-[#111] text-white text-xs font-semibold py-2 px-4 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-white/10 border-r-green-500/50">
                Chat with us
                {/* Triangle pointer */}
                <div className="absolute top-1/2 -right-1 -translate-y-1/2 border-y-4 border-y-transparent border-l-4 border-l-[#111]" />
            </div>
        </a>
    );
}
