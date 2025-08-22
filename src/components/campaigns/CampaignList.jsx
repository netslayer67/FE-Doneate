import React from "react";
import { motion } from "framer-motion";
import { Heart, Users } from "lucide-react";

// Dummy data for donors
const donors = [
    { id: 1, name: "Andi Wijaya", amount: 2500000 },
    { id: 2, name: "Sarah Lestari", amount: 1500000 },
    { id: 3, name: "Michael Tan", amount: 500000 },
    { id: 4, name: "Rina Putri", amount: 1000000 },
    { id: 5, name: "Budi Santoso", amount: 200000 },
];

const formatCurrency = (amount) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(amount);

export default function CampaignList({ loading }) {
    if (loading) {
        return (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {[...Array(3)].map((_, i) => (
                    <div
                        key={i}
                        className="relative overflow-hidden rounded-2xl bg-white/10 p-6 shadow-xl backdrop-blur-2xl"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-transparent animate-[shimmer_2s_infinite]" />
                        <div className="h-6 w-2/3 mb-4 rounded bg-white/20" />
                        <div className="h-4 w-1/2 mb-2 rounded bg-white/20" />
                        <div className="h-4 w-1/3 rounded bg-white/20" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative space-y-12"
        >
            {/* Background Layer 2: Effects */}
            {/* Grid Background Pattern */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_80%)]" />

            <div className="text-center space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
                    Para Donatur Terhormat
                </h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
                    Kami dengan tulus mengapresiasi dukungan dari para donatur yang
                    berkontribusi dalam setiap langkah kebaikan.
                </p>
            </div>

            <div className="flex flex-col space-y-6">
                {donors.map((donor, idx) => (
                    <motion.div
                        key={donor.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.12 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        className="group relative overflow-hidden rounded-2xl bg-white/20 dark:bg-gray-900/20 p-6 shadow-2xl backdrop-blur-2xl border border-white/30 hover:border-emerald-400 transition-all duration-500 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/10 via-transparent to-emerald-500/10 opacity-0 group-hover:opacity-100 transition duration-700" />

                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="h-12 w-12 flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
                                    {donor.name}
                                </h3>
                            </div>
                            <Heart className="h-6 w-6 text-emerald-500 group-hover:scale-110 transition-transform" />
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                                Total Donasi
                            </span>
                            <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                                {formatCurrency(donor.amount)}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

        </motion.div>
    );
}

/* Tailwind keyframes for shimmer */
{/* Add to globals.css if not already present:
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
*/}
