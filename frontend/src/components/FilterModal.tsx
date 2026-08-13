'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSearch } from '@/context/SearchContext';
import { X, Check } from 'lucide-react';

const PROPERTY_TYPES = ['All', 'House', 'Apartment', 'Villa', 'Cabin', 'Treehouse', 'Dome'];
const AMENITIES = [
  'Wifi',
  'Pool',
  'Hot tub',
  'Kitchen',
  'Free parking',
  'Air conditioning',
  'EV charger',
  'Fireplace',
  'Ocean view',
  'Dedicated workspace'
];

export default function FilterModal() {
  const router = useRouter();
  const { filters, setFilters, isFilterModalOpen, setIsFilterModalOpen, setIsSearchView } = useSearch();

  const [minPrice, setMinPrice] = useState<number | ''>(filters.minPrice ?? '');
  const [maxPrice, setMaxPrice] = useState<number | ''>(filters.maxPrice ?? '');
  const [bedrooms, setBedrooms] = useState<number | ''>(filters.bedrooms ?? '');
  const [propertyType, setPropertyType] = useState<string>(filters.propertyType || 'All');
  const [selectedAmenity, setSelectedAmenity] = useState<string>(filters.amenity || '');

  if (!isFilterModalOpen) return null;

  const handleApply = () => {
    setFilters(prev => ({
      ...prev,
      minPrice: minPrice !== '' ? Number(minPrice) : undefined,
      maxPrice: maxPrice !== '' ? Number(maxPrice) : undefined,
      bedrooms: bedrooms !== '' ? Number(bedrooms) : undefined,
      propertyType: propertyType !== 'All' ? propertyType : undefined,
      amenity: selectedAmenity || undefined,
    }));
    setIsSearchView(true);
    setIsFilterModalOpen(false);
    router.push('/');
  };

  const handleReset = () => {
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('');
    setPropertyType('All');
    setSelectedAmenity('');
    setFilters(prev => ({
      ...prev,
      minPrice: undefined,
      maxPrice: undefined,
      bedrooms: undefined,
      propertyType: undefined,
      amenity: undefined,
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-modal overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-airbnb-black">Filters</h2>
          <button
            onClick={() => setIsFilterModalOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Price Range */}
          <div>
            <h3 className="text-sm font-bold text-airbnb-black mb-1">Price Range per night</h3>
            <p className="text-xs text-gray-500 mb-3">Nightly prices before taxes and fees</p>
            <div className="flex items-center gap-4">
              <div className="flex-1 border border-gray-300 rounded-2xl p-3">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Minimum</label>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-gray-500">$</span>
                  <input
                    type="number"
                    placeholder="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                    className="w-full text-sm font-bold text-airbnb-black focus:outline-none"
                  />
                </div>
              </div>
              <span className="text-gray-400 font-bold">-</span>
              <div className="flex-1 border border-gray-300 rounded-2xl p-3">
                <label className="block text-[10px] font-bold text-gray-500 uppercase">Maximum</label>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-gray-500">$</span>
                  <input
                    type="number"
                    placeholder="1500+"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                    className="w-full text-sm font-bold text-airbnb-black focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Property Type */}
          <div>
            <h3 className="text-sm font-bold text-airbnb-black mb-3">Property Type</h3>
            <div className="flex flex-wrap gap-2">
              {PROPERTY_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setPropertyType(type)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                    propertyType === type
                      ? 'border-airbnb-black bg-airbnb-black text-white'
                      : 'border-gray-300 bg-white text-airbnb-black hover:border-gray-400'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Bedrooms */}
          <div>
            <h3 className="text-sm font-bold text-airbnb-black mb-3">Minimum Bedrooms</h3>
            <div className="flex gap-2">
              {['Any', '1', '2', '3', '4+'].map((num, i) => {
                const val = i === 0 ? '' : i === 4 ? 4 : i;
                const isSelected = bedrooms === val;
                return (
                  <button
                    key={num}
                    onClick={() => setBedrooms(val)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition ${
                      isSelected
                        ? 'border-airbnb-black bg-airbnb-black text-white'
                        : 'border-gray-300 bg-white text-airbnb-black hover:border-gray-400'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Amenities */}
          <div>
            <h3 className="text-sm font-bold text-airbnb-black mb-3">Amenities</h3>
            <div className="grid grid-cols-2 gap-3">
              {AMENITIES.map((amenity) => {
                const isChecked = selectedAmenity === amenity;
                return (
                  <button
                    key={amenity}
                    onClick={() => setSelectedAmenity(isChecked ? '' : amenity)}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition text-xs font-medium ${
                      isChecked
                        ? 'border-airbnb-black bg-rose-50/50 text-airbnb-black'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded border flex items-center justify-center ${isChecked ? 'bg-airbnb-black border-airbnb-black text-white' : 'border-gray-400'}`}>
                      {isChecked && <Check className="w-3 h-3" />}
                    </div>
                    <span>{amenity}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50">
          <button
            onClick={handleReset}
            className="text-sm font-semibold underline text-airbnb-black hover:opacity-80"
          >
            Clear all
          </button>
          <button
            onClick={handleApply}
            className="bg-airbnb-black hover:bg-black text-white font-bold py-3 px-6 rounded-2xl transition shadow-md text-sm"
          >
            Show Places
          </button>
        </div>
      </div>
    </div>
  );
}
