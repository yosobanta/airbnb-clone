'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { fetchListingById } from '@/lib/api';
import { Listing } from '@/types';
import { useUser } from '@/context/UserContext';
import PhotoGallery from '@/components/PhotoGallery';
import BookingWidget from '@/components/BookingWidget';
import ReviewSection from '@/components/ReviewSection';
import MapView from '@/components/MapView';
import {
  Star,
  Share2,
  Heart,
  ShieldCheck,
  Award,
  Sparkles,
  MapPin,
  Wifi,
  Waves,
  Car,
  Tv,
  Utensils,
  Flame,
  CheckCircle2,
} from 'lucide-react';

export default function ListingDetailPage() {
  const params = useParams();
  const id = Number(params?.id);

  const { wishlistIds, toggleFavorite } = useUser();
  const [listing, setListing] = useState<Listing | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchListingById(id)
        .then((data) => setListing(data))
        .catch((err) => console.error(err))
        .finally(() => setIsLoading(false));
    }
  }, [id]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 animate-pulse space-y-6">
        <div className="h-8 bg-gray-200 rounded w-1/2" />
        <div className="h-4 bg-gray-200 rounded w-1/4" />
        <div className="h-[400px] bg-gray-200 rounded-3xl w-full" />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-20 text-center">
        <h2 className="text-2xl font-bold text-airbnb-black">Listing not found</h2>
      </div>
    );
  }

  const isFavorite = wishlistIds.has(listing.id);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-8 space-y-8">
      {/* Title & Top Action Bar */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold text-airbnb-black tracking-tight">{listing.title}</h1>
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2 font-semibold">
            <Star className="w-4 h-4 fill-airbnb-black text-airbnb-black" />
            <span>{listing.rating.toFixed(2)}</span>
            <span>•</span>
            <span className="underline">{listing.review_count} reviews</span>
            <span>•</span>
            <span className="text-gray-500 font-normal">{listing.location}</span>
          </div>

          <div className="flex items-center gap-4 text-sm font-semibold">
            <button className="flex items-center gap-2 hover:bg-gray-100 py-1.5 px-3 rounded-xl transition">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            <button
              onClick={() => toggleFavorite(listing.id)}
              className="flex items-center gap-2 hover:bg-gray-100 py-1.5 px-3 rounded-xl transition"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-airbnb-red text-airbnb-red' : 'text-airbnb-black'}`} />
              <span>{isFavorite ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Photo Gallery Grid */}
      <PhotoGallery images={listing.images} title={listing.title} />

      {/* Main Details & Booking Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-4">
        {/* Left Column (Host Info & Details) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Host Header Banner */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-6">
            <div>
              <h2 className="text-xl font-bold text-airbnb-black">
                {listing.property_type} hosted by {listing.host?.name || 'Superhost'}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {listing.max_guests} guests • {listing.bedrooms} bedrooms • {listing.beds} beds • {listing.baths} baths
              </p>
            </div>
            {listing.host?.avatar_url ? (
              <img
                src={listing.host.avatar_url}
                alt={listing.host.name}
                className="w-14 h-14 rounded-full object-cover shadow-sm border border-gray-200"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-airbnb-red text-white font-bold text-xl flex items-center justify-center">
                {listing.host?.name ? listing.host.name.charAt(0) : 'H'}
              </div>
            )}
          </div>

          {/* Highlights Badges */}
          <div className="space-y-4 border-b border-gray-200 pb-6">
            {listing.host?.is_superhost && (
              <div className="flex items-start gap-4">
                <Award className="w-6 h-6 text-airbnb-black shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-airbnb-black">{listing.host.name} is a Superhost</h3>
                  <p className="text-xs text-gray-500">Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests.</p>
                </div>
              </div>
            )}
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-airbnb-black shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-airbnb-black">Great location</h3>
                <p className="text-xs text-gray-500">95% of recent guests gave the location a 5-star rating.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-airbnb-black shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-airbnb-black">Free cancellation for 48 hours</h3>
                <p className="text-xs text-gray-500">Lock in this price with full flexibility.</p>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="border-b border-gray-200 pb-6 space-y-3">
            <h3 className="text-lg font-bold text-airbnb-black">About this space</h3>
            <p className="text-sm text-gray-700 leading-relaxed font-light">{listing.description}</p>
          </div>

          {/* Amenities Grid */}
          <div className="border-b border-gray-200 pb-6 space-y-4">
            <h3 className="text-lg font-bold text-airbnb-black">What this place offers</h3>
            <div className="grid grid-cols-2 gap-4">
              {listing.amenities.map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-gray-800 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-airbnb-red" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-airbnb-black">Where you'll be</h3>
            <p className="text-sm text-gray-600 font-medium">{listing.location}</p>
            <div className="h-80 rounded-3xl overflow-hidden shadow-sm border border-gray-200">
              <MapView listings={[listing]} />
            </div>
          </div>

          {/* Reviews Section */}
          <ReviewSection listing={listing} />
        </div>

        {/* Right Column (Sticky Reservation Widget) */}
        <div className="lg:col-span-1">
          <BookingWidget listing={listing} />
        </div>
      </div>
    </div>
  );
}
