'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Globe, ChevronDown, ChevronUp, Facebook, Twitter, Instagram } from 'lucide-react';
import { useUser } from '@/context/UserContext';

const INSPIRATION_DATA: Record<string, Array<{ title: string; subtitle: string }>> = {
  Popular: [
    { title: 'Port Aransas', subtitle: 'Flat rentals' },
    { title: 'Kauai', subtitle: 'House rentals' },
    { title: 'Ocean City', subtitle: 'House rentals' },
    { title: 'Brooklyn', subtitle: 'House rentals' },
    { title: 'Detroit', subtitle: 'House rentals' },
    { title: 'Albuquerque', subtitle: 'Apartment rentals' },
    { title: 'Dallas', subtitle: 'Holiday rentals' },
    { title: 'Raleigh', subtitle: 'Holiday rentals' },
    { title: 'Charleston', subtitle: 'Apartment rentals' },
    { title: 'Pittsburgh', subtitle: 'Flat rentals' },
    { title: 'Tampa', subtitle: 'Flat rentals' },
    { title: 'Wilmington', subtitle: 'House rentals' },
    { title: 'Key West', subtitle: 'Holiday rentals' },
    { title: 'Portland', subtitle: 'Cabin rentals' },
    { title: 'Minneapolis', subtitle: 'Flat rentals' },
    { title: 'Cleveland', subtitle: 'House rentals' },
    { title: 'Oahu', subtitle: 'House rentals' },
  ],
  'Arts & culture': [
    { title: 'Paris', subtitle: 'Art stay rentals' },
    { title: 'Florence', subtitle: 'Historic villa rentals' },
    { title: 'London', subtitle: 'Museum flat rentals' },
    { title: 'New York', subtitle: 'Gallery loft rentals' },
    { title: 'Vienna', subtitle: 'Classical apartment rentals' },
    { title: 'Kyoto', subtitle: 'Traditional machiya rentals' },
    { title: 'Rome', subtitle: 'Heritage apartment rentals' },
    { title: 'Barcelona', subtitle: 'Architecture stay rentals' },
    { title: 'Berlin', subtitle: 'Creative studio rentals' },
    { title: 'Amsterdam', subtitle: 'Canal house rentals' },
    { title: 'Prague', subtitle: 'Old town rentals' },
    { title: 'Athens', subtitle: 'Acropolis view rentals' },
  ],
  Beach: [
    { title: 'Malibu', subtitle: 'Oceanfront house rentals' },
    { title: 'Santorini', subtitle: 'Cliffside villa rentals' },
    { title: 'Miami Beach', subtitle: 'Beachfront condo rentals' },
    { title: 'Maui', subtitle: 'Coastal bungalow rentals' },
    { title: 'Cancun', subtitle: 'Resort villa rentals' },
    { title: 'Phuket', subtitle: 'Tropical beach rentals' },
    { title: 'Mykonos', subtitle: 'Seaside house rentals' },
    { title: 'Bondi Beach', subtitle: 'Surfer flat rentals' },
    { title: 'Gold Coast', subtitle: 'High-rise apartment rentals' },
    { title: 'Bahamas', subtitle: 'Island villa rentals' },
    { title: 'Bora Bora', subtitle: 'Overwater bungalow rentals' },
    { title: 'Ibiza', subtitle: 'Sunset villa rentals' },
  ],
  Mountains: [
    { title: 'Aspen', subtitle: 'Ski chalet rentals' },
    { title: 'Banff', subtitle: 'Alpine cabin rentals' },
    { title: 'Chamonix', subtitle: 'Mountain view lodge rentals' },
    { title: 'Zermatt', subtitle: 'Ski-in ski-out rentals' },
    { title: 'Lake Tahoe', subtitle: 'Lakeside cabin rentals' },
    { title: 'Whistler', subtitle: 'Resort suite rentals' },
    { title: 'Gstaad', subtitle: 'Luxury chalet rentals' },
    { title: 'Innsbruck', subtitle: 'Tyrolean apartment rentals' },
    { title: 'Vail', subtitle: 'Mountain condo rentals' },
    { title: 'Queenstown', subtitle: 'Fjord view house rentals' },
  ],
  Outdoors: [
    { title: 'Yosemite', subtitle: 'Cabin & lodge rentals' },
    { title: 'Yellowstone', subtitle: 'Nature retreat rentals' },
    { title: 'Sedona', subtitle: 'Desert dome rentals' },
    { title: 'Zion', subtitle: 'Glamping tent rentals' },
    { title: 'Grand Canyon', subtitle: 'Ranch stay rentals' },
    { title: 'Joshua Tree', subtitle: 'Stargazing cabin rentals' },
    { title: 'Smoky Mountains', subtitle: 'Rustic log cabin rentals' },
    { title: 'Iceland', subtitle: 'Aurora lodge rentals' },
  ],
  'Things to do': [
    { title: 'Wine Tasting', subtitle: 'Napa Valley experiences' },
    { title: 'Cooking Class', subtitle: 'Tuscany culinary tours' },
    { title: 'Surfing Lessons', subtitle: 'Hawaii beach activities' },
    { title: 'Guided Hikes', subtitle: 'Swiss Alps trekking' },
    { title: 'Scuba Diving', subtitle: 'Great Barrier Reef tours' },
    { title: 'Photography Walks', subtitle: 'Tokyo street experiences' },
    { title: 'Yoga Retreats', subtitle: 'Bali wellness stays' },
  ],
};

export default function Footer() {
  const { openGlobeModal, selectedLanguage, selectedCurrency } = useUser();
  const [activeTab, setActiveTab] = useState<string>('Popular');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const categories = Object.keys(INSPIRATION_DATA);
  const currentItems = INSPIRATION_DATA[activeTab] || [];
  const visibleItems = isExpanded ? currentItems : currentItems.slice(0, 17);

  return (
    <footer className="bg-gray-50 border-t border-gray-200 text-airbnb-black pt-12 pb-8">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
        {/* Inspiration Section */}
        <div className="border-b border-gray-200 pb-10">
          <h2 className="text-xl font-bold text-airbnb-black mb-4">
            Inspiration for future getaways
          </h2>

          {/* Category Tabs */}
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-gray-200 mb-6 pb-2 text-sm font-semibold">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveTab(cat);
                  setIsExpanded(false);
                }}
                className={`pb-2 transition border-b-2 whitespace-nowrap ${
                  activeTab === cat
                    ? 'border-black text-black font-bold'
                    : 'border-transparent text-gray-500 hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Destination Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-4 gap-y-6 text-sm">
            {visibleItems.map((item, idx) => (
              <div key={idx} className="flex flex-col group cursor-pointer">
                <span className="font-semibold text-airbnb-black text-xs group-hover:underline truncate">
                  {item.title}
                </span>
                <span className="text-xs text-gray-500 font-light truncate">
                  {item.subtitle}
                </span>
              </div>
            ))}

            {/* Show More / Show Less Toggle Button */}
            {currentItems.length > 17 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-1 font-semibold text-xs text-black hover:underline cursor-pointer focus:outline-none"
              >
                <span>{isExpanded ? 'Show less' : 'Show more'}</span>
                {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-200 pb-10 text-sm">
          {/* Support */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-airbnb-black">Support</h3>
            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><a href="#" className="hover:underline">Help Centre</a></li>
              <li><a href="#" className="hover:underline">Get help with a safety issue</a></li>
              <li><a href="#" className="hover:underline">AirCover</a></li>
              <li><a href="#" className="hover:underline">Anti-discrimination</a></li>
              <li><a href="#" className="hover:underline">Disability support</a></li>
              <li><a href="#" className="hover:underline">Cancellation options</a></li>
              <li><a href="#" className="hover:underline">Report neighbourhood concern</a></li>
            </ul>
          </div>

          {/* Hosting */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-airbnb-black">Hosting</h3>
            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><a href="#" className="hover:underline">Airbnb your home</a></li>
              <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
              <li><a href="#" className="hover:underline">Hosting resources</a></li>
              <li><a href="#" className="hover:underline">Community forum</a></li>
              <li><a href="#" className="hover:underline">Hosting responsibly</a></li>
              <li><a href="#" className="hover:underline">Airbnb-friendly apartments</a></li>
              <li><a href="#" className="hover:underline">Join a free Hosting class</a></li>
            </ul>
          </div>

          {/* Airbnb */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-airbnb-black">Airbnb</h3>
            <ul className="space-y-2.5 text-xs text-gray-600">
              <li><a href="#" className="hover:underline">Newsroom</a></li>
              <li><a href="#" className="hover:underline">2026 Summer Release</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Investors</a></li>
              <li><a href="#" className="hover:underline">Gift cards</a></li>
              <li><a href="#" className="hover:underline">Airbnb.org emergency stays</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Settings */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600 pt-2">
          {/* Left: Copyright & Legal */}
          <div className="flex flex-wrap items-center gap-2 text-center md:text-left">
            <span>© 2026 Airbnb, Inc.</span>
            <span>·</span>
            <a href="#" className="hover:underline">Privacy</a>
            <span>·</span>
            <a href="#" className="hover:underline">Terms</a>
            <span>·</span>
            <a href="#" className="hover:underline">Sitemap</a>
            <span>·</span>
            <a href="#" className="hover:underline">Company details</a>
          </div>

          {/* Right: Globe / Language / Currency & Social Icons */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 font-semibold text-airbnb-black">
              {/* Language Selector */}
              <button
                onClick={() => openGlobeModal('language')}
                className="flex items-center gap-1.5 hover:underline transition"
              >
                <Globe className="w-4 h-4" />
                <span>{selectedLanguage}</span>
              </button>

              {/* Currency Selector */}
              <button
                onClick={() => openGlobeModal('currency')}
                className="flex items-center gap-1 hover:underline transition"
              >
                <span>{selectedCurrency.symbol}</span>
                <span>{selectedCurrency.code}</span>
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 text-airbnb-black">
              <a href="#" className="hover:opacity-80 transition" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="hover:opacity-80 transition" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="hover:opacity-80 transition" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
