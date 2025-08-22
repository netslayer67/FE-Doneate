// components/layout/Header.jsx
import React from "react";
import { Heart } from "lucide-react";

export default function Header() {
    return (
        <header className="sticky top-0 z-20 bg-white/40 backdrop-blur-2xl border-b border-white/30 shadow-lg">
            <div className="container mx-auto px-4 py-5 flex items-center space-x-3">
                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-md">
                    <Heart className="w-7 h-7 text-white" />
                </div>
                <div>
                    <h1 className="font-serif text-2xl font-bold tracking-wide text-gray-900">
                        GiveFast
                    </h1>
                    <p className="text-sm text-gray-700">
                        Elevating Generosity with Trust & Transparency
                    </p>
                </div>
            </div>
        </header>
    );
}
