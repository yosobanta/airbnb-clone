'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Listing } from '@/types';
import { useUser } from '@/context/UserContext';
import { createBooking } from '@/lib/api';
import { X, CreditCard, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

interface CheckoutModalProps {
  listing: Listing;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalNights: number;
  totalPrice: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({
  listing,
  checkIn,
  checkOut,
  guestsCount,
  totalNights,
  totalPrice,
  isOpen,
  onClose,
}: CheckoutModalProps) {
  const { currentUser, showToast } = useUser();
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay' | 'paypal'>('card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvc, setCardCvc] = useState('321');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleConfirmAndPay = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await createBooking({
        listing_id: listing.id,
        user_id: currentUser.id,
        check_in: checkIn,
        check_out: checkOut,
        guests_count: guestsCount,
        total_price: totalPrice,
      });

      showToast("Booking Confirmed! Enjoy your trip! 🎉");
      onClose();
      router.push('/trips');
    } catch (err: any) {
      alert(err.message || 'Failed to complete reservation');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-modal overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-airbnb-red" />
            <h2 className="text-lg font-bold text-airbnb-black">Request to book</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleConfirmAndPay} className="p-6 overflow-y-auto space-y-6">
          {/* Trip Summary Header Card */}
          <div className="flex gap-4 p-4 border border-gray-200 rounded-2xl bg-gray-50">
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-24 h-20 object-cover rounded-xl shrink-0"
            />
            <div>
              <h3 className="text-sm font-bold text-airbnb-black line-clamp-1">{listing.title}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{listing.city}, {listing.country}</p>
              <div className="mt-2 text-xs font-semibold text-airbnb-black">
                ★ {listing.rating.toFixed(2)} ({listing.review_count} reviews)
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-airbnb-black">Your trip</h4>
            <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
              <div>
                <p className="font-bold text-airbnb-black">Dates</p>
                <p className="text-xs text-gray-600">{checkIn} to {checkOut} ({totalNights} night{totalNights > 1 ? 's' : ''})</p>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-3">
              <div>
                <p className="font-bold text-airbnb-black">Guests</p>
                <p className="text-xs text-gray-600">{guestsCount} guest{guestsCount > 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>

          {/* Payment Options (Mocked) */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-airbnb-black">Pay with</h4>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-3 px-2 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                  paymentMethod === 'card' ? 'border-airbnb-black bg-rose-50/40 text-airbnb-black' : 'border-gray-200 text-gray-600'
                }`}
              >
                <CreditCard className="w-5 h-5" />
                <span>Credit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('applepay')}
                className={`py-3 px-2 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                  paymentMethod === 'applepay' ? 'border-airbnb-black bg-rose-50/40 text-airbnb-black' : 'border-gray-200 text-gray-600'
                }`}
              >
                <span className="text-base font-bold"> Pay</span>
                <span>Apple Pay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('paypal')}
                className={`py-3 px-2 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                  paymentMethod === 'paypal' ? 'border-airbnb-black bg-rose-50/40 text-airbnb-black' : 'border-gray-200 text-gray-600'
                }`}
              >
                <span className="text-base italic font-extrabold text-blue-700">PayPal</span>
                <span>PayPal</span>
              </button>
            </div>

            {paymentMethod === 'card' && (
              <div className="p-4 border border-gray-300 rounded-2xl space-y-3 bg-gray-50">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full text-sm font-bold text-airbnb-black bg-white px-3 py-2 border rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Expiration</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full text-sm font-bold text-airbnb-black bg-white px-3 py-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">CVV</label>
                    <input
                      type="password"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full text-sm font-bold text-airbnb-black bg-white px-3 py-2 border rounded-xl"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Price Breakdown */}
          <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
            <h4 className="font-bold text-airbnb-black mb-2">Price Details</h4>
            <div className="flex justify-between text-gray-600">
              <span>${listing.price_per_night} x {totalNights} nights</span>
              <span>${listing.price_per_night * totalNights}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Cleaning fee</span>
              <span>${listing.cleaning_fee}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Airbnb service fee</span>
              <span>${listing.service_fee}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-airbnb-black border-t border-gray-200 pt-3">
              <span>Total (USD)</span>
              <span className="text-airbnb-red">${totalPrice}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-100 p-3 rounded-xl">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>AirCover protection included. Your booking is protected against host cancellations and listing inaccuracies.</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-airbnb-red hover:bg-airbnb-darkRed text-white font-bold py-4 rounded-2xl transition shadow-lg text-base disabled:opacity-50"
          >
            {isSubmitting ? 'Confirming Reservation...' : `Confirm and Pay • $${totalPrice}`}
          </button>
        </form>
      </div>
    </div>
  );
}
