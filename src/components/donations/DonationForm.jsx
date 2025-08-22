// components/donations/DonationForm.jsx
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Separator } from "../ui/separator";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { motion } from "framer-motion";
import axios from "axios";

const PRESET_AMOUNTS = [25000, 50000, 100000, 250000];
const formatCurrency = (a) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(a);

export default function DonationForm({
    selectedCampaign,
    paymentMethods,
    setPaymentResult,
    loading,
    setLoading,
    API,
}) {
    const [formData, setFormData] = useState({
        donor_email: "",
        donor_name: "",
        donor_phone: "",
        amount: "",
        payment_method: "",
        is_anonymous: false,
        notes: "",
    });

    const handleAmountSelect = (amount) =>
        setFormData({ ...formData, amount: amount.toString() });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedCampaign) return;

        if (!formData.amount || parseInt(formData.amount) < 1000) {
            alert("Nominal donasi minimal Rp1.000");
            return;
        }
        if (!formData.payment_method) {
            alert("Silakan pilih metode pembayaran");
            return;
        }

        setLoading(true);
        try {
            // payload untuk backend → di-backend diproses ke Midtrans
            const payload = {
                ...formData,
                campaign_id: selectedCampaign.id,
                amount: parseInt(formData.amount),
            };

            const res = await axios.post(`${API}/api/donations`, payload);

            // response dari backend berisi info pembayaran
            // contoh: { va_numbers, qr_string, expiry_time, redirect_url }
            setPaymentResult(res.data);
        } catch (err) {
            console.error("Gagal membuat donasi:", err);
            alert("Terjadi kesalahan saat membuat donasi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="backdrop-blur-xl bg-white/60 rounded-2xl shadow-xl p-8"
        >
            <h2 className="font-serif text-xl font-semibold text-gray-800 mb-6">
                Form Donasi
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                    <Label htmlFor="donor_name">Nama Lengkap</Label>
                    <Input
                        id="donor_name"
                        value={formData.donor_name}
                        onChange={(e) =>
                            setFormData({ ...formData, donor_name: e.target.value })
                        }
                        required
                    />
                </div>

                {/* Email */}
                <div>
                    <Label htmlFor="donor_email">Email</Label>
                    <Input
                        id="donor_email"
                        type="email"
                        value={formData.donor_email}
                        onChange={(e) =>
                            setFormData({ ...formData, donor_email: e.target.value })
                        }
                        required
                    />
                </div>

                {/* Phone */}
                <div>
                    <Label htmlFor="donor_phone">Nomor Telepon (Opsional)</Label>
                    <Input
                        id="donor_phone"
                        value={formData.donor_phone}
                        onChange={(e) =>
                            setFormData({ ...formData, donor_phone: e.target.value })
                        }
                        placeholder="+62"
                    />
                </div>

                <Separator />

                {/* Amount */}
                <div>
                    <Label>Jumlah Donasi</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                        {PRESET_AMOUNTS.map((a) => (
                            <Button
                                key={a}
                                type="button"
                                variant={formData.amount === a.toString() ? "default" : "outline"}
                                onClick={() => handleAmountSelect(a)}
                                className="h-12 text-sm"
                            >
                                {formatCurrency(a)}
                            </Button>
                        ))}
                    </div>

                    {/* Updated input dengan auto-format */}
                    <Input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="Nominal lain"
                        value={formData.amount
                            ? new Intl.NumberFormat("id-ID").format(Number(formData.amount))
                            : ""}
                        onChange={(e) => {
                            // hapus semua karakter non-angka
                            const rawValue = e.target.value.replace(/\D/g, "");
                            setFormData({ ...formData, amount: rawValue });
                        }}
                        className="mt-3"
                    />

                </div>


                <Separator />

                {/* Payment */}
                <div>
                    <Label>Metode Pembayaran</Label>
                    <Select
                        value={formData.payment_method}
                        onValueChange={(v) =>
                            setFormData({ ...formData, payment_method: v })
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Pilih metode pembayaran" />
                        </SelectTrigger>
                        <SelectContent>
                            {paymentMethods.map((m, idx) => (
                                <SelectItem key={`${m.method_name}-${idx}`} value={m.method_name}>
                                    {m.display_name}
                                </SelectItem>
                            ))}

                        </SelectContent>
                    </Select>
                </div>

                {/* Notes */}
                <div>
                    <Label htmlFor="notes">Pesan (Opsional)</Label>
                    <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) =>
                            setFormData({ ...formData, notes: e.target.value })
                        }
                        rows={3}
                    />
                </div>

                {/* Anonymous */}
                <div className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        id="is_anonymous"
                        checked={formData.is_anonymous}
                        onChange={(e) =>
                            setFormData({ ...formData, is_anonymous: e.target.checked })
                        }
                        className="w-4 h-4 text-emerald-600 border-gray-300 rounded"
                    />
                    <Label htmlFor="is_anonymous" className="text-sm">
                        Donasi sebagai anonim
                    </Label>
                </div>

                {/* Submit */}
                <Button
                    type="submit"
                    disabled={loading || !selectedCampaign}
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 h-12 text-lg shadow-md"
                >
                    {loading ? "Memproses..." : "Lanjutkan Pembayaran"}
                </Button>
            </form>
        </motion.div>
    );
}
