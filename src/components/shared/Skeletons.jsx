// components/shared/Skeletons.jsx
import React from "react";

export default function Skeletons({ type = "card", count = 1 }) {
    const shimmer =
        "relative overflow-hidden bg-gray-200 rounded-lg before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent";

    if (type === "campaign") {
        return (
            <div className="space-y-4">
                {Array.from({ length: count }).map((_, i) => (
                    <div key={i} className={`h-40 ${shimmer}`} />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className={`h-6 w-full ${shimmer}`} />
            ))}
        </div>
    );
}
