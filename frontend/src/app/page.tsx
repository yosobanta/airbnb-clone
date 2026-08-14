'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useSearch } from '@/context/SearchContext';
import { fetchListings } from '@/lib/api';
import { Listing } from '@/types';
import ListingCard from '@/components/ListingCard';
import MapView from '@/components/MapView';
import { Map, List, SearchX, ChevronLeft, ChevronRight, Tag } from 'lucide-react';

import SeeAllCard from '@/components/SeeAllCard';

export default function HomePage() {
  const { filters, resetFilters, isSearchView, updateFilter, setIsSearchView } = useSearch();
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showMapMobile, setShowMapMobile] = useState(false);

  // Scroll refs for home page section carousels
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row3Ref = useRef<HTMLDivElement>(null);
  const row4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    fetchListings(filters)
      .then((data) => {
        setListings(data);
        setError(null);
      })
      .catch((err) => {
        console.error('Fetch listings error:', err);
        setError(err.message || 'Failed to connect to backend server');
      })
      .finally(() => setIsLoading(false));
  }, [filters]);

  const scrollCarousel = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleSeeAll = (location: string) => {
    updateFilter('location', location);
    setIsSearchView(true);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-8 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse space-y-3">
              <div className="bg-gray-200 aspect-[20/19] rounded-xl w-full" />
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
              <div className="h-4 bg-gray-200 rounded w-1/4" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 px-4">
        <div className="p-4 bg-rose-50 rounded-full text-airbnb-red">
          <SearchX className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-bold text-airbnb-black">Unable to connect to backend server</h2>
        <p className="text-sm text-gray-500 max-w-md">
          {error}. If you deployed on Vercel, ensure <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">NEXT_PUBLIC_API_URL</code> environment variable is set to your Render backend URL (e.g. <span className="font-mono text-xs text-black">https://your-backend.onrender.com/api</span>).
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setIsLoading(true);
              setError(null);
              fetchListings(filters)
                .then((data) => setListings(data))
                .catch((err) => setError(err.message || 'Failed to fetch'))
                .finally(() => setIsLoading(false));
            }}
            className="bg-airbnb-red text-white font-bold text-xs py-3 px-6 rounded-xl hover:bg-airbnb-darkRed transition"
          >
            Retry Connection
          </button>
          <button
            onClick={resetFilters}
            className="bg-gray-100 text-airbnb-black font-bold text-xs py-3 px-6 rounded-xl hover:bg-gray-200 transition"
          >
            Clear all filters
          </button>
        </div>
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="p-4 bg-gray-100 rounded-full text-gray-500">
          <SearchX className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-bold text-airbnb-black">No exact matches found</h2>
        <p className="text-sm text-gray-500 max-w-sm">
          Try changing or clearing some of your filters or searching a different location.
        </p>
        <button
          onClick={resetFilters}
          className="bg-airbnb-black text-white font-bold text-xs py-3 px-6 rounded-xl hover:bg-black transition"
        >
          Clear all filters
        </button>
      </div>
    );
  }

  // SEARCH RESULTS VIEW MODE
  if (isSearchView) {
    return (
      <div className="w-full min-h-screen flex flex-col bg-white">
        {/* Header line: Result Count + Prices include all fees pill */}
        <div className="px-4 sm:px-8 lg:px-12 py-4 border-b border-gray-100 flex items-center justify-between max-w-[1720px] mx-auto w-full">
          <h1 className="text-xl font-bold text-airbnb-black">
            {listings.length * 20}+ homes
          </h1>
          <div className="hidden sm:flex items-center gap-2 border border-gray-200 rounded-2xl px-4 py-2 text-xs font-semibold text-airbnb-black shadow-sm bg-white cursor-pointer hover:border-black transition">
            <Tag className="w-4 h-4 text-airbnb-red fill-rose-100" />
            <span>Prices include all fees</span>
          </div>
        </div>

        {/* Split Screen Layout */}
        <div className="flex-1 flex flex-col lg:flex-row max-w-[1720px] mx-auto w-full">
          {/* Left Side: Listing Cards Grid */}
          <div className="w-full lg:w-1/2 xl:w-7/12 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-8">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </div>

          {/* Right Side: Sticky Interactive Map */}
          <div className="w-full lg:w-1/2 xl:w-5/12 h-[500px] lg:h-[calc(100vh-140px)] sticky top-[140px] p-4 lg:p-6">
            <MapView listings={listings} />
          </div>
        </div>
      </div>
    );
  }

  // Filter specific listings for each section
  const chandigarhListings = listings.filter(
    l => l.city === 'Chandigarh' || l.city === 'Sahibzada Ajit Singh Nagar' || l.city === 'Mohali'
  );
  const zirakpurListings = listings.filter(
    l => l.city === 'Zirakpur' || l.city === 'Panchkula'
  );
  const himachalListings = listings.filter(
    l => l.city === 'Kasauli' || l.city === 'Shimla' || l.city === 'Manali' || l.city === 'Jibhi'
  );
  const trendingListings = listings.filter(
    l => l.city === 'Goa' || l.city === 'Jaipur' || l.city === 'Udaipur' || l.city === 'Rishikesh'
  );

  // For the bottom grid, show a clean slice of 24 listings so 6-column grid fills completely (4 full rows of 6)
  const gridListings = listings.slice(0, 24);

  // HOME PAGE VIEW MODE
  return (
    <div className="flex flex-col min-h-screen space-y-8 py-6 px-6 sm:px-10 lg:px-20 max-w-[1920px] mx-auto w-full">
      {/* Section 1: Popular homes in Chandigarh */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span
            onClick={() => handleSeeAll('Chandigarh')}
            className="text-[22px] font-semibold text-airbnb-black flex items-center gap-1.5 cursor-pointer group"
          >
            <span>Popular homes in Chandigarh</span>
            <span className="text-base group-hover:translate-x-1 transition">→</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollCarousel(row1Ref, 'left')}
              className="p-1.5 rounded-full border border-gray-300 hover:border-black hover:shadow-sm transition text-gray-600 bg-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollCarousel(row1Ref, 'right')}
              className="p-1.5 rounded-full border border-gray-300 hover:border-black hover:shadow-sm transition text-gray-600 bg-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={row1Ref}
          className="flex items-start gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1"
        >
          {chandigarhListings.map((listing) => (
            <div key={listing.id} className="w-[155px] sm:w-[165px] md:w-[175px] lg:w-[180px] shrink-0 flex-none">
              <ListingCard listing={listing} />
            </div>
          ))}
          <SeeAllCard
            title="Chandigarh"
            images={chandigarhListings.slice(0, 3).map(l => l.images[0])}
            onClick={() => handleSeeAll('Chandigarh')}
          />
        </div>
      </div>

      {/* Section 2: Available in Zirakpur this weekend */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span
            onClick={() => handleSeeAll('Zirakpur')}
            className="text-[22px] font-semibold text-airbnb-black flex items-center gap-1.5 cursor-pointer group"
          >
            <span>Available in Zirakpur this weekend</span>
            <span className="text-base group-hover:translate-x-1 transition">→</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollCarousel(row2Ref, 'left')}
              className="p-1.5 rounded-full border border-gray-300 hover:border-black hover:shadow-sm transition text-gray-600 bg-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollCarousel(row2Ref, 'right')}
              className="p-1.5 rounded-full border border-gray-300 hover:border-black hover:shadow-sm transition text-gray-600 bg-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={row2Ref}
          className="flex items-start gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1"
        >
          {zirakpurListings.map((listing) => (
            <div key={listing.id} className="w-[155px] sm:w-[165px] md:w-[175px] lg:w-[180px] shrink-0 flex-none">
              <ListingCard listing={listing} />
            </div>
          ))}
          <SeeAllCard
            title="Zirakpur"
            images={zirakpurListings.slice(0, 3).map(l => l.images[0])}
            onClick={() => handleSeeAll('Zirakpur')}
          />
        </div>
      </div>

      {/* Section 3: Past guests' favourite homes in Himachal Pradesh */}
      {himachalListings.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span
              onClick={() => handleSeeAll('Himachal Pradesh')}
              className="text-[22px] font-semibold text-airbnb-black flex items-center gap-1.5 cursor-pointer group"
            >
              <span>Past guests' favourite homes in Himachal Pradesh</span>
              <span className="text-base group-hover:translate-x-1 transition">→</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollCarousel(row3Ref, 'left')}
                className="p-1.5 rounded-full border border-gray-300 hover:border-black hover:shadow-sm transition text-gray-600 bg-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollCarousel(row3Ref, 'right')}
                className="p-1.5 rounded-full border border-gray-300 hover:border-black hover:shadow-sm transition text-gray-600 bg-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={row3Ref}
            className="flex items-start gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1"
          >
            {himachalListings.map((listing) => (
              <div key={listing.id} className="w-[155px] sm:w-[165px] md:w-[175px] lg:w-[180px] shrink-0 flex-none">
                <ListingCard listing={listing} />
              </div>
            ))}
            <SeeAllCard
              title="Himachal"
              images={himachalListings.slice(0, 3).map(l => l.images[0])}
              onClick={() => handleSeeAll('Himachal')}
            />
          </div>
        </div>
      )}

      {/* Section 4: Trending weekend getaways */}
      {trendingListings.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span
              onClick={() => handleSeeAll('India')}
              className="text-[22px] font-semibold text-airbnb-black flex items-center gap-1.5 cursor-pointer group"
            >
              <span>Trending weekend getaways</span>
              <span className="text-base group-hover:translate-x-1 transition">→</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollCarousel(row4Ref, 'left')}
                className="p-1.5 rounded-full border border-gray-300 hover:border-black hover:shadow-sm transition text-gray-600 bg-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollCarousel(row4Ref, 'right')}
                className="p-1.5 rounded-full border border-gray-300 hover:border-black hover:shadow-sm transition text-gray-600 bg-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={row4Ref}
            className="flex items-start gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1"
          >
            {trendingListings.map((listing) => (
              <div key={listing.id} className="w-[155px] sm:w-[165px] md:w-[175px] lg:w-[180px] shrink-0 flex-none">
                <ListingCard listing={listing} />
              </div>
            ))}
            <SeeAllCard
              title="Getaways"
              images={trendingListings.slice(0, 3).map(l => l.images[0])}
              onClick={() => handleSeeAll('Getaways')}
            />
          </div>
        </div>
      )}

      {/* Section 5: All Top Stays - Full Complete Rows */}
      <div className="space-y-4 pt-2">
        <h2 className="text-[22px] font-semibold text-airbnb-black">All Top Stays</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-7">
          {gridListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>

      {/* Floating Prices Include All Fees Pill (Matches Photo 2 of Real Airbnb) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
        <div className="bg-white border border-gray-200 text-airbnb-black text-xs font-semibold px-4 py-2.5 rounded-full shadow-[0_2px_12px_rgba(0,0,0,0.12)] flex items-center gap-2 cursor-pointer hover:shadow-[0_2px_16px_rgba(0,0,0,0.18)] transition">
          <Tag className="w-4 h-4 text-airbnb-red fill-rose-100" />
          <span>Prices include all fees</span>
        </div>
      </div>
    </div>
  );
}
