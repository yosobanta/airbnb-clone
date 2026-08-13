'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useUser } from '@/context/UserContext';
import { fetchUserBookings, cancelBooking } from '@/lib/api';
import { Booking } from '@/types';
import { Luggage, Calendar, Users, MapPin, AlertCircle, XCircle } from 'lucide-react';

export default function TripsPage() {
  const { currentUser, showToast } = useUser();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadBookings = async () => {
    setIsLoading(true);
    try {
      const data = await fetchUserBookings(currentUser.id);
      setBookings(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [currentUser.id]);

  const handleCancelBooking = async (bookingId: number) => {
    if (!confirm("Are you sure you want to cancel this booking reservation?")) return;

    try {
      await cancelBooking(bookingId, currentUser.id);
      showToast("Booking cancelled successfully.");
      loadBookings();
    } catch (e: any) {
      alert("Failed to cancel booking: " + (e.message || 'Error occurred'));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-airbnb-black">Trips</h1>
        <p className="text-sm text-gray-500 mt-1">
          Viewing bookings for <span className="font-bold text-airbnb-black">{currentUser.name}</span>
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="border border-dashed border-gray-300 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-rose-50 text-airbnb-red rounded-full flex items-center justify-center mx-auto">
            <Luggage className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-airbnb-black">No trips booked yet</h2>
          <p className="text-sm text-gray-500 max-w-sm mx-auto">
            Time to dust off your bags and start planning your next vacation adventure.
          </p>
          <Link
            href="/"
            className="inline-block bg-airbnb-red text-white font-bold text-sm py-3 px-6 rounded-2xl hover:bg-airbnb-darkRed transition shadow-md"
          >
            Start searching stays
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookings.map((b) => {
            const isConfirmed = b.status === 'confirmed';
            const listing = b.listing;

            return (
              <div
                key={b.id}
                className="border border-gray-200 rounded-3xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4 bg-white"
              >
                <div className="flex gap-4">
                  {listing?.images?.[0] && (
                    <img
                      src={listing.images[0]}
                      alt={listing.title}
                      className="w-28 h-24 object-cover rounded-2xl shrink-0"
                    />
                  )}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                        isConfirmed ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
                      }`}>
                        {b.status}
                      </span>
                      <span className="text-xs text-gray-400">Booking #{b.id}</span>
                    </div>

                    <h3 className="text-base font-bold text-airbnb-black line-clamp-1">
                      {listing?.title || `Listing #${b.listing_id}`}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>{listing?.city}, {listing?.country}</span>
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-400 block font-medium">Dates</span>
                    <span className="font-bold text-airbnb-black">{b.check_in} → {b.check_out}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block font-medium">Total Paid</span>
                    <span className="font-bold text-airbnb-red text-sm">${b.total_price}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Link
                    href={`/listings/${b.listing_id}`}
                    className="text-xs font-bold text-airbnb-black hover:underline"
                  >
                    View Listing Details →
                  </Link>

                  {isConfirmed && (
                    <button
                      onClick={() => handleCancelBooking(b.id)}
                      className="text-xs font-bold text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1.5 rounded-xl transition flex items-center gap-1"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Cancel Stay</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
