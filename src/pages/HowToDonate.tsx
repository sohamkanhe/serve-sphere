import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CircleDollarSign, Banknote, CheckCircle } from "lucide-react";

const HowToDonate = () => {
  return (
    <div className="container mx-auto px-4 py-12 bg-gray-50">
      <Card className="max-w-4xl mx-auto shadow-lg rounded-lg overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6">
          <CardTitle className="text-4xl font-extrabold text-center flex items-center justify-center gap-3">
            <CircleDollarSign className="w-10 h-10" /> How to Donate
          </CardTitle>
          <CardDescription className="text-center text-white/90 mt-2 text-lg">
            Your generosity fuels positive change. Learn how you can contribute to a better world.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Banknote className="w-7 h-7 text-green-600" /> Ways to Donate
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            Thank you for your interest in supporting our cause! Your donations are crucial in helping these organizations create lasting positive impact worldwide. We use <strong>Razorpay's</strong> secure payment gateway to facilitate a seamless and safe transfer of funds directly to the NGO choosen by you we dont take any fees from you and neither form the NGOs.</p>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <strong>Online Donation via Razorpay:</strong> Our primary and most convenient method. Through Razorpay, you can make the donation using a variety of payment options, including:
                  <ul className="list-disc list-inside ml-6 mt-2 text-base">
                    <li>UPI (Google Pay, PhonePe, Paytm, etc.)</li>
                    <li>Credit/Debit Cards (Visa, Mastercard, RuPay, etc.)</li>
                    <li>Net Banking (all major Indian banks)</li>
                    <li>Wallets (Paytm, MobiKwik, Freecharge, etc.)</li>
                  </ul>
                  <p className="mt-2">All transactions are secured with Razorpay's industry-leading encryption.</p>
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <CheckCircle className="w-7 h-7 text-green-600" /> Your Donation, Directly to NGOs
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              At ServeSphere, transparency and direct impact are our core values. We want you to know that <strong>100% of your donated amount goes directly to the Non-Governmental Organization (NGO) you choose to support.</strong> ServeSphere does not take any cut from your donation. Our platform facilitates the connection, and your funds are transferred securely and directly to the NGO's designated account.
            </p>
            <p className="text-lg text-gray-700 mt-4 leading-relaxed">
              This ensures that your generosity directly benefits the causes and communities you care about most, maximizing the positive change you help create.
            </p>
          </section>

        </CardContent>
        <CardContent className="p-8 pt-0">
          <p className="text-lg text-gray-700">
            For any questions regarding donations or our platform, please feel free to contact us at <a href="mailto:servesphere@gmail.com" className="text-blue-600 hover:underline">servesphere@gmail.com</a>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default HowToDonate;
