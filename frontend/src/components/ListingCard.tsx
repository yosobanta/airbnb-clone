'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Listing } from '@/types';
import { useUser } from '@/context/UserContext';
import { Heart, ChevronLeft, ChevronRight, Trophy } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  isWishlisted?: boolean;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const { wishlistIds, toggleFavorite, selectedCurrency } = useUser();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const isFavorite = wishlistIds.has(listing.id);
  const isGuestFavourite = listing.rating >= 4.9 || listing.id % 2 === 0;

  const getConvertedPrice = (priceInUSD: number) => {
    const code = selectedCurrency?.code || 'USD';
    const symbol = selectedCurrency?.symbol || '$';
    let rate = 1;
    if (code === 'INR') rate = 83;
    else if (code === 'EUR') rate = 0.92;
    else if (code === 'GBP') rate = 0.79;
    else if (code === 'CAD') rate = 1.36;
    else if (code === 'AUD') rate = 1.52;
    else if (code === 'JPY') rate = 150;
    else if (code === 'SGD') rate = 1.35;
    else if (code === 'AED') rate = 3.67;
    else if (code === 'CHF') rate = 0.88;

    const amount = Math.round(priceInUSD * rate);
    return `${symbol}${amount.toLocaleString()}`;
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(prev => (prev === 0 ? listing.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(prev => (prev === listing.images.length - 1 ? 0 : prev + 1));
  };

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleFavorite(listing.id);
  };

  return (
    <div className="group relative flex flex-col cursor-pointer">
      {/* Image Carousel Container */}
      <div className="relative aspect-[20/19] w-full overflow-hidden rounded-xl bg-gray-200">
        <Link href={`/listings/${listing.id}`}>
          <img
            src={listing.images[currentImageIndex] || listing.images[0]}
            alt={listing.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Guest favourite badge (Photo 3 detail) */}
        {isGuestFavourite && (
          <div className="absolute left-3 top-3 z-10 bg-white text-airbnb-black px-2.5 py-1 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.12)] text-xs font-semibold flex items-center gap-1.5 leading-none">
            <Trophy className="w-3 h-3 text-amber-600 fill-amber-500" />
            <span>Guest favourite</span>
          </div>
        )}

        {/* Favorite Heart Button */}
        <button
          onClick={handleToggleFavorite}
          className="absolute right-3 top-3 z-10 p-2 text-white drop-shadow-md hover:scale-110 active:scale-95 transition"
        >
          <Heart
            className={`w-6 h-6 transition ${
              isFavorite ? 'fill-airbnb-red text-airbnb-red' : 'fill-black/40 text-white stroke-[1.5]'
            }`}
          />
        </button>

        {/* Carousel Arrow Controls */}
        {listing.images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 p-1.5 text-black shadow-md opacity-0 group-hover:opacity-100 hover:bg-white transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/80 p-1.5 text-black shadow-md opacity-0 group-hover:opacity-100 hover:bg-white transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex gap-[5px]">
              {listing.images.slice(0, 5).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-[6px] h-[6px] rounded-full transition-all ${
                    idx === currentImageIndex ? 'bg-white scale-100' : 'bg-white/60 scale-[0.85]'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Info matching Photo 3 */}
      <Link href={`/listings/${listing.id}`} className="mt-2 flex flex-col gap-0">
        <p className="font-medium text-[15px] text-airbnb-black truncate leading-5">
          {listing.property_type === 'Apartment' || listing.property_type === 'Dome' ? listing.property_type : 'Home'} in {listing.city}
        </p>
        <p className="text-sm text-airbnb-gray truncate leading-5">
          {getConvertedPrice(listing.price_per_night * 2)}<span className="font-normal"> for 2 nights</span>
          {' · '}
          <span className="inline-flex items-center gap-0.5">★ {listing.rating % 1 === 0 ? listing.rating.toFixed(1) : listing.rating.toFixed(2)}</span>
        </p>
      </Link>
    </div>
  );
}
