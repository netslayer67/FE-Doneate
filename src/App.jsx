// App.jsx
import React, { useState, useEffect } from "react";
import { Toaster } from "./components/ui/toaster";
import Header from "./components/layout/Header";
import CampaignList from "./components/campaigns/CampaignList";
import DonationForm from "./components/donations/DonationForm";
import PaymentStatus from "./components/donations/PaymentStatus";
import { motion } from "framer-motion";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function App() {
  const [campaigns, setCampaigns] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [paymentResult, setPaymentResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch campaigns
  useEffect(() => {
    axios.get(`${API}/campaigns`).then(res => {
      setCampaigns(res.data);
      if (res.data.length > 0) setSelectedCampaign(res.data[0]);
    });
    axios.get(`${API}/payment-methods`).then(res => setPaymentMethods(res.data));
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-neutral-100 via-emerald-50 to-teal-100 overflow-hidden">
      {/* Background Layer 2: Effects */}
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b981_1px,transparent_1px),linear-gradient(to_bottom,#10b981_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>


      <Header />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="container mx-auto px-4 py-10 relative z-10"
      >
        {paymentResult ? (
          <PaymentStatus
            paymentResult={paymentResult}
            setPaymentResult={setPaymentResult}
            selectedCampaign={selectedCampaign}
          />
        ) : (
          <div className="grid lg:grid-cols-2 gap-10">
            <DonationForm
              selectedCampaign={selectedCampaign}
              paymentMethods={paymentMethods}
              setPaymentResult={setPaymentResult}
              loading={loading}
              setLoading={setLoading}
              API={API}
            />
            <CampaignList
              campaigns={campaigns}
              selectedCampaign={selectedCampaign}
              setSelectedCampaign={setSelectedCampaign}
              loading={loading}
            />
          </div>
        )}
      </motion.main>

      <Toaster />
    </div>
  );
}
