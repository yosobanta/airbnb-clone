'use client';

import React, { createContext, useContext, useState } from 'react';
import { SearchFilters } from '@/types';

export type SearchSegment = 'where' | 'dates' | 'guests' | null;

interface SearchContextType {
  filters: SearchFilters;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  updateFilter: (key: keyof SearchFilters, value: any) => void;
  resetFilters: () => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  activeSearchSegment: SearchSegment;
  setActiveSearchSegment: (segment: SearchSegment) => void;
  isFilterModalOpen: boolean;
  setIsFilterModalOpen: (open: boolean) => void;
  isSearchView: boolean;
  setIsSearchView: (inSearch: boolean) => void;
  activeAmenities: Set<string>;
  toggleAmenity: (amenity: string) => void;
  guestCounts: {
    adults: number;
    children: number;
    infants: number;
    pets: number;
  };
  setGuestCounts: React.Dispatch<React.SetStateAction<{
    adults: number;
    children: number;
    infants: number;
    pets: number;
  }>>;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [filters, setFilters] = useState<SearchFilters>({
    category: 'All',
  });
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [activeSearchSegment, setActiveSearchSegment] = useState<SearchSegment>(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isSearchView, setIsSearchView] = useState(false);
  const [activeAmenities, setActiveAmenities] = useState<Set<string>>(new Set());

  const [guestCounts, setGuestCounts] = useState({
    adults: 0,
    children: 0,
    infants: 0,
    pets: 0,
  });

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      category: 'All',
    });
    setIsSearchView(false);
    setActiveAmenities(new Set());
    setActiveSearchSegment(null);
    setGuestCounts({ adults: 0, children: 0, infants: 0, pets: 0 });
  };

  const toggleAmenity = (amenity: string) => {
    setActiveAmenities(prev => {
      const next = new Set(prev);
      if (next.has(amenity)) {
        next.delete(amenity);
      } else {
        next.add(amenity);
      }
      return next;
    });
  };

  return (
    <SearchContext.Provider
      value={{
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        isSearchModalOpen,
        setIsSearchModalOpen,
        activeSearchSegment,
        setActiveSearchSegment,
        isFilterModalOpen,
        setIsFilterModalOpen,
        isSearchView,
        setIsSearchView,
        activeAmenities,
        toggleAmenity,
        guestCounts,
        setGuestCounts,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch must be used within SearchProvider');
  return context;
}
