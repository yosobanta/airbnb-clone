'use client';

import React, { useState, useEffect } from 'react';
import { Listing } from '@/types';
import { checkAvailability } from '@/lib/api';
import CheckoutModal from './CheckoutModal';
import { Star, ChevronDown, Calendar, Users, AlertCircle } from 'lucide-react';

interface BookingWidgetProps {
  listing: Listing;
}

export default function BookingWidget({ listing }: BookingWidgetProps) {
  // Default check-in tomorrow, check-out in 4 days
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 5);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(formatDate(tomorrow));
  const [checkOut, setCheckOut] = useState(formatDate(nextWeek));
  const [guestsCount, setGuestsCount] = useState(1);
  const [isAvailable, setIsAvailable] = useState(true);
  const [availabilityMessage, setAvailabilityMessage] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Calculate nights
  const dIn = new Date(checkIn);
  const dOut = new Date(checkOut);
  const diffTime = dOut.getTime() - dIn.getTime();
  const totalNights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const basePrice = listing.price_per_night * totalNights;
  const totalPrice = Math.round(basePrice + listing.cleaning_fee + listing.service_fee);

  // Validate dates whenever checkIn/checkOut changes
  useEffect(() => {
    if (checkIn && checkOut && new Date(checkOut) > new Date(checkIn)) {
      setIsChecking(true);
      checkAvailability(listing.id, checkIn, checkOut)
        .then((res) => {
          setIsAvailable(res.available);
          setAvailabilityMessage(res.available ? null : res.message);
        })
        .catch(() => {
          setIsAvailable(true);
        })
        .finally(() => {
          setIsChecking(false);
        });
    } else {
      setIsAvailable(false);
      setAvailabilityMessage("Check-out date must be after check-in date.");
    }
  }, [listing.id, checkIn, checkOut]);

  const handleReserveClick = () => {
    if (!isAvailable) return;
    setIsCheckoutOpen(true);
  };

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-3xl shadow-modal p-6 sticky top-28 space-y-6">
        {/* Price & Rating Header */}
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-2xl font-bold text-airbnb-black">${listing.price_per_night}</span>
            <span className="text-sm text-gray-500 font-normal"> / night</span>
          </div>

          <div className="flex items-center gap-1 text-sm font-semibold text-airbnb-black">
            <Star className="w-4 h-4 fill-airbnb-black text-airbnb-black" />
            <span>{listing.rating.toFixed(2)}</span>
            <span className="text-gray-400 font-normal">({listing.review_count})</span>
          </div>
        </div>

        {/* Date & Guest Picker Inputs Container */}
        <div className="border border-gray-300 rounded-2xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-2 border-b border-gray-300">
            <div className="p-3 border-r border-gray-300 bg-gray-50/50 hover:bg-gray-100/50 transition">
              <label className="block text-[10px] font-extrabold uppercase text-airbnb-black">CHECK-IN</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full text-xs font-semibold text-airbnb-black bg-transparent focus:outline-none cursor-pointer"
              />
            </div>
            <div className="p-3 bg-gray-50/50 hover:bg-gray-100/50 transition">
              <label className="block text-[10px] font-extrabold uppercase text-airbnb-black">CHECKOUT</label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full text-xs font-semibold text-airbnb-black bg-transparent focus:outline-none cursor-pointer"
              />
            </div>
          </div>

          <div className="p-3 bg-gray-50/50 hover:bg-gray-100/50 transition">
            <label className="block text-[10px] font-extrabold uppercase text-airbnb-black">GUESTS</label>
            <select
              value={guestsCount}
              onChange={(e) => setGuestsCount(Number(e.target.value))}
              className="w-full text-xs font-semibold text-airbnb-black bg-transparent focus:outline-none cursor-pointer"
            >
              {Array.from({ length: listing.max_guests }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num}>
                  {num} guest{num > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Availability Warning */}
        {!isAvailable && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl text-xs font-medium">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>{availabilityMessage || "Selected dates are unavailable."}</span>
          </div>
        )}

        {/* Reserve Button */}
        <button
          disabled={!isAvailable || isChecking}
          onClick={handleReserveClick}
          className="w-full bg-airbnb-red hover:bg-airbnb-darkRed text-white font-bold py-3.5 rounded-2xl transition shadow-md text-base disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isChecking ? 'Checking dates...' : 'Reserve Stay'}
        </button>

        <p className="text-center text-xs text-gray-500 font-light">You won't be charged yet</p>

        {/* Price Breakdown List */}
        <div className="space-y-3 pt-2 text-sm border-t border-gray-100">
          <div className="flex justify-between text-gray-600">
            <span className="underline">${listing.price_per_night} x {totalNights} nights</span>
            <span>${basePrice}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span className="underline">Cleaning fee</span>
            <span>${listing.cleaning_fee}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span className="underline">Airbnb service fee</span>
            <span>${listing.service_fee}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-airbnb-black pt-3 border-t border-gray-200">
            <span>Total before taxes</span>
            <span>${totalPrice}</span>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <CheckoutModal
        listing={listing}
        checkIn={checkIn}
        checkOut={checkOut}
        guestsCount={guestsCount}
        totalNights={totalNights}
        totalPrice={totalPrice}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </>
  );
}
