'use client';

import React, { useState, useEffect } from 'react';
import { useSearch } from '@/context/SearchContext';
import {
  SlidersHorizontal,
  Sparkles,
  Waves,
  Trees,
  Castle,
  Mountain,
  Flame,
  Gem,
  Palmtree,
  Home,
  Sun,
  Compass
} from 'lucide-react';

const CATEGORIES = [
  { name: 'All', icon: Compass },
  { name: 'Beachfront', icon: Waves },
  { name: 'Cabins', icon: Trees },
  { name: 'Mansions', icon: Castle },
  { name: 'Icons', icon: Sparkles },
  { name: 'Countryside', icon: Mountain },
  { name: 'Trending', icon: Flame },
  { name: 'Luxe', icon: Gem },
  { name: 'Tropical', icon: Palmtree },
  { name: 'Tiny homes', icon: Home },
  { name: 'Amazing pools', icon: Sun },
];

export default function CategoryRow() {
  const { filters, updateFilter, setIsFilterModalOpen } = useSearch();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`bg-white border-b border-gray-100 px-4 sm:px-8 lg:px-12 py-2.5 sticky z-30 transition-all duration-300 shadow-sm ${isScrolled ? 'top-[65px]' : 'top-[140px]'
        }`}
    >
      <div className="max-w-[1720px] mx-auto flex items-center justify-between gap-4">
        {/* Scrollable Categories List */}
        <div className="flex items-center gap-8 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = (filters.category || 'All') === cat.name;

            return (
              <button
                key={cat.name}
                onClick={() => updateFilter('category', cat.name)}
                className={`flex flex-col items-center gap-2 min-w-max pb-2 text-xs font-semibold transition border-b-2 ${isActive
                    ? 'border-airbnb-black text-airbnb-black font-bold'
                    : 'border-transparent text-gray-500 hover:text-airbnb-black hover:border-gray-300'
                  }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'text-airbnb-black' : 'text-gray-500'}`} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Modal Button */}
        <div className="pl-2 border-l border-gray-200 hidden sm:block">
          <button
            onClick={() => setIsFilterModalOpen(true)}
            className="flex items-center gap-2 border border-gray-300 rounded-xl px-4 py-2 text-xs font-semibold text-airbnb-black hover:border-airbnb-black hover:shadow-sm transition bg-white"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
}
