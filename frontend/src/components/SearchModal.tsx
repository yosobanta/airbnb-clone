'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSearch, SearchSegment } from '@/context/SearchContext';
import { WherePopover, WhenPopover, WhoPopover } from '@/components/SearchPopovers';
import { X, Search } from 'lucide-react';

export default function SearchModal() {
  const router = useRouter();
  const {
    filters,
    resetFilters,
    isSearchModalOpen,
    setIsSearchModalOpen,
    setIsSearchView,
  } = useSearch();

  const [activeTab, setActiveTab] = useState<'where' | 'dates' | 'guests'>('where');

  if (!isSearchModalOpen) return null;

  const handleSearch = () => {
    setIsSearchView(true);
    setIsSearchModalOpen(false);
    router.push('/');
  };

  const handleClear = () => {
    resetFilters();
    setIsSearchModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 sm:pt-16 bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-modal overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          {/* Tabs for Where / When / Who */}
          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-full">
            <button
              onClick={() => setActiveTab('where')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                activeTab === 'where'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Where
            </button>
            <button
              onClick={() => setActiveTab('dates')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                activeTab === 'dates'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              When
            </button>
            <button
              onClick={() => setActiveTab('guests')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                activeTab === 'guests'
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Who
            </button>
          </div>

          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Body Segment Component */}
        <div className="p-6 overflow-y-auto flex justify-center">
          {activeTab === 'where' && <WherePopover />}
          {activeTab === 'dates' && <WhenPopover />}
          {activeTab === 'guests' && <WhoPopover />}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50">
          <button
            onClick={handleClear}
            className="text-sm font-semibold underline text-airbnb-black hover:opacity-80"
          >
            Clear all
          </button>
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-airbnb-red hover:bg-airbnb-darkRed text-white font-bold py-3 px-6 rounded-2xl transition shadow-md"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </div>
      </div>
    </div>
  );
}
