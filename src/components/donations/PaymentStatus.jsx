// components/donations/PaymentStatus.jsx
import React from "react";
import { Button } from "../ui/button";
import { AlertCircle, Copy, Clock } from "lucide-react";
import { motion } from "framer-motion";

const formatCurrency = (a) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(a);

export default function PaymentStatus({
    paymentResult,
    setPaymentResult,
    selectedCampaign,
}) {
    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert("Nomor Virtual Account disalin!");
    };

    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto backdrop-blur-xl bg-white/70 rounded-2xl shadow-xl p-8 space-y-6"
        >
            <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <Clock className="w-8 h-8 text-emerald-600" />
                </div>
                <h2 className="font-serif text-2xl text-gray-900">
                    Menunggu Pembayaran
                </h2>
                <p className="text-gray-700">
                    Donasi untuk: {selectedCampaign?.title}
                </p>
            </div>

            <div className="p-5 bg-white/80 rounded-xl shadow-inner space-y-2">
                <p className="text-gray-600 text-sm">Jumlah:</p>
                <p className="font-semibold text-lg">
                    {formatCurrency(paymentResult.amount)}
                </p>
                <p className="text-gray-600 text-sm">Metode:</p>
                <p className="font-medium">{paymentResult.payment_method}</p>
            </div>

            {paymentResult.va_number && (
                <div className="p-5 bg-blue-50 rounded-xl flex justify-between items-center">
                    <div>
                        <p className="text-sm text-blue-800 font-medium">
                            Nomor Virtual Account
                        </p>
                        <p className="font-mono text-xl text-blue-900">
                            {paymentResult.va_number}
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={() => copyToClipboard(paymentResult.va_number)}
                    >
                        <Copy className="w-4 h-4 mr-1" /> Salin
                    </Button>
                </div>
            )}

            {paymentResult.qr_code && (
                <div className="text-center">
                    <img
                        src={paymentResult.qr_code}
                        alt="QR"
                        className="w-52 h-52 mx-auto rounded-xl border shadow"
                    />
                </div>
            )}

            {paymentResult.expires_at && (
                <div className="flex items-center space-x-2 text-sm bg-yellow-50 p-3 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <span>
                        Berlaku hingga{" "}
                        {new Date(paymentResult.expires_at).toLocaleString("id-ID")}
                    </span>
                </div>
            )}

            <Button
                variant="outline"
                className="w-full"
                onClick={() => setPaymentResult(null)}
            >
                Buat Donasi Baru
            </Button>
        </motion.div>
    );
}
