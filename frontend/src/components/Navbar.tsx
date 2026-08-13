'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSearch } from '@/context/SearchContext';
import { useUser } from '@/context/UserContext';
import {
  Search,
  Globe,
  Menu,
  Heart,
  Luggage,
  Home,
  Sparkles,
  SlidersHorizontal,
  Wifi,
  Car,
  Utensils,
  Wind,
  Coffee,
  Dog,
  Waves,
  Zap,
  Flame,
  Shirt
} from 'lucide-react';

import { WherePopover, WhenPopover, WhoPopover } from '@/components/SearchPopovers';

const AMENITIES_LIST = [
  { id: 'wifi', label: 'Wifi' },
  { id: 'freeParking', label: 'Free parking' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'washingMachine', label: 'Washing machine' },
  { id: 'airConditioning', label: 'Air conditioning' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'allowsPets', label: 'Allows pets' },
  { id: 'pool', label: 'Pool' },
  { id: 'hotTub', label: 'Hot tub' },
  { id: 'instantBook', label: 'Instant Book' },
];

export default function Navbar() {
  const router = useRouter();
  const {
    filters,
    setIsSearchModalOpen,
    setIsFilterModalOpen,
    isSearchView,
    setIsSearchView,
    activeAmenities,
    toggleAmenity,
    activeSearchSegment,
    setActiveSearchSegment,
  } = useSearch();

  const { currentUser, isHostMode, setIsHostMode, switchUser, availableUsers, openGlobeModal } = useUser();

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'homes' | 'experiences' | 'services'>('all');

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

  const handleExecuteSearch = () => {
    setActiveSearchSegment(null);
    setIsSearchView(true);
    router.push('/');
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveSearchSegment(null);
    setIsSearchView(false);
    router.push('/');
  };

  const activeFilterCount =
    (filters.minPrice !== undefined || filters.maxPrice !== undefined ? 1 : 0) +
    (filters.bedrooms !== undefined ? 1 : 0) +
    (filters.propertyType ? 1 : 0) +
    (filters.location ? 1 : 0) +
    activeAmenities.size;

  return (
    <>
      {/* Backdrop for open segment popover */}
      {activeSearchSegment !== null && (
        <div
          onClick={() => setActiveSearchSegment(null)}
          className="fixed inset-0 bg-black/25 z-30 transition-opacity animate-in fade-in duration-150"
        />
      )}

      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 transition-all duration-300">
        <div className={`max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 transition-all duration-300 ${isScrolled ? 'py-3.5 space-y-0' : 'pt-3 pb-5 space-y-3'}`}>
          {/* ROW 1: Logo, Center Section, Right Controls */}
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <button
              onClick={handleLogoClick}
              className="flex items-center gap-2 cursor-pointer text-airbnb-red hover:opacity-90 transition shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 48 48">
                <path fill="#FF385C" d="M42.459,32.519c-1.037-3.336-9.539-19.596-12.12-24.5l-0.026-0.048C29.153,5.559,26.676,4,24,4 s-5.153,1.559-6.291,3.929L17.661,8.02C15.08,12.923,6.578,29.183,5.542,32.518C5.261,33.421,5,34.407,5,35.5 c0,4.687,3.813,8.5,8.5,8.5c4.654,0,7.612-1.949,10.5-5.184C26.888,42.051,29.846,44,34.5,44c4.687,0,8.5-3.813,8.5-8.5 C43,34.407,42.739,33.421,42.459,32.519z M23.999,34.662C22.33,32.515,20,28.881,20,26c0-2.206,1.794-4,4-4s4,1.794,4,4 C28,28.872,25.668,32.511,23.999,34.662z M34.5,41c-3.287,0-5.521-1.107-8.325-4.258C27.878,34.596,31,30.104,31,26 c0-3.86-3.141-7-7-7s-7,3.14-7,7c0,4.104,3.122,8.596,4.825,10.742C19.021,39.893,16.787,41,13.5,41C10.468,41,8,38.533,8,35.5 c0-0.653,0.162-1.308,0.406-2.09C9.17,30.95,15.3,18.948,20.316,9.417l0.076-0.146C21.055,7.891,22.471,7,24,7 s2.945,0.891,3.615,2.285l0.068,0.132C32.7,18.948,38.83,30.95,39.595,33.411C39.838,34.192,40,34.847,40,35.5 C40,38.533,37.532,41,34.5,41z"></path>
              </svg>
              <span className="text-lg font-bold tracking-tight hidden sm:inline text-airbnb-red">airbnb</span>
            </button>

            {/* CENTER SECTION */}
            {/* A) Home View Mode - Nav Tabs when NOT scrolled */}
            {!isSearchView && !isScrolled && (
              <div className="hidden md:flex items-center gap-6 transition-all duration-300 animate-in fade-in">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`flex items-center gap-2 pb-1 border-b-2 text-[15px] transition ${activeTab === 'all'
                    ? 'border-airbnb-black text-airbnb-black font-semibold'
                    : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300 font-normal'
                    }`}
                >
                  <span className="text-sm">🌐</span>
                  <span>All</span>
                </button>

                <button
                  onClick={() => setActiveTab('homes')}
                  className={`flex items-center gap-2 pb-1 border-b-2 text-[15px] transition ${activeTab === 'homes'
                    ? 'border-airbnb-black text-airbnb-black font-semibold'
                    : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300 font-normal'
                    }`}
                >
                  <span className="text-sm">🏡</span>
                  <span>Homes</span>
                </button>

                <button
                  onClick={() => setActiveTab('experiences')}
                  className={`flex items-center gap-2 pb-1 border-b-2 text-[15px] transition ${activeTab === 'experiences'
                    ? 'border-airbnb-black text-airbnb-black font-semibold'
                    : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300 font-normal'
                    }`}
                >
                  <span className="text-sm">🎈</span>
                  <span>Experiences</span>
                </button>

                <button
                  onClick={() => setActiveTab('services')}
                  className={`flex items-center gap-2 pb-1 border-b-2 text-[15px] transition ${activeTab === 'services'
                    ? 'border-airbnb-black text-airbnb-black font-semibold'
                    : 'border-transparent text-gray-500 hover:text-black hover:border-gray-300 font-normal'
                    }`}
                >
                  <span className="text-sm">🛎️</span>
                  <span>Services</span>
                </button>
              </div>
            )}

            {/* B) Search Results View Mode OR Scrolled Mode - Compact Search Pill */}
            {(isSearchView || isScrolled) && (
              <div className="flex items-center border border-gray-200 rounded-full shadow-sm hover:shadow-md transition py-1.5 pl-4 pr-1.5 text-xs sm:text-sm font-semibold bg-white animate-in fade-in duration-200">
                <button
                  onClick={() => {
                    setIsSearchView(false);
                    setIsScrolled(false);
                    setActiveSearchSegment('where');
                  }}
                  className="hover:text-airbnb-red transition text-airbnb-black font-bold px-2.5 py-1 rounded-full hover:bg-gray-100 cursor-pointer"
                >
                  {filters.location ? filters.location : 'Anywhere'}
                </button>
                <span className="h-4 w-px bg-gray-200 hidden sm:block"></span>
                <button
                  onClick={() => {
                    setIsSearchView(false);
                    setIsScrolled(false);
                    setActiveSearchSegment('dates');
                  }}
                  className="hidden sm:inline hover:text-airbnb-red transition text-airbnb-black font-semibold px-2.5 py-1 rounded-full hover:bg-gray-100 cursor-pointer"
                >
                  {filters.checkIn && filters.checkOut
                    ? `${filters.checkIn} - ${filters.checkOut}`
                    : 'Any week'}
                </button>
                <span className="h-4 w-px bg-gray-200 hidden md:block"></span>
                <button
                  onClick={() => {
                    setIsSearchView(false);
                    setIsScrolled(false);
                    setActiveSearchSegment('guests');
                  }}
                  className="hidden md:inline hover:text-airbnb-red transition text-gray-500 font-normal px-2.5 py-1 rounded-full hover:bg-gray-100 cursor-pointer"
                >
                  {filters.guests && filters.guests > 0 ? `${filters.guests} guest${filters.guests > 1 ? 's' : ''}` : 'Add guests'}
                </button>
                <button
                  onClick={handleExecuteSearch}
                  className="bg-airbnb-red text-white p-2.5 rounded-full shrink-0 ml-1 hover:bg-airbnb-darkRed transition cursor-pointer"
                  title="Search"
                >
                  <Search className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            )}

            {/* RIGHT MENU CONTROLS */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setIsHostMode(!isHostMode)}
                className="hidden md:flex items-center gap-2 hover:bg-gray-100 py-2 px-3 rounded-full text-sm font-medium transition text-airbnb-black"
              >
                {isHostMode ? (
                  <>
                    <Sparkles className="w-4 h-4 text-airbnb-red" />
                    <span>Hosting</span>
                  </>
                ) : (
                  <span>Switch to host</span>
                )}
              </button>

              {/* Globe Icon Button */}
              <button
                onClick={() => openGlobeModal('language')}
                className="p-2.5 hover:bg-gray-100 rounded-full transition text-gray-700 flex items-center justify-center"
                title="Choose language and currency"
                aria-label="Language & Currency settings"
              >
                <Globe className="w-4 h-4 text-gray-800" />
              </button>

              {/* User Menu Dropdown Button */}
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-3 border border-gray-300 rounded-full p-1.5 pl-3 hover:shadow-md transition bg-white"
                >
                  <Menu className="w-4 h-4 text-gray-600" />
                  {currentUser.avatar_url ? (
                    <div className="w-7 h-7 rounded-full overflow-hidden relative">
                      <img
                        src={currentUser.avatar_url}
                        alt={currentUser.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-gray-500 text-white flex items-center justify-center text-xs font-bold">
                      {currentUser.name.charAt(0)}
                    </div>
                  )}
                </button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div
                    className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-modal border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-gray-100">
                      <p className="text-sm font-semibold text-airbnb-black">{currentUser.name}</p>
                      <p className="text-xs text-gray-500">{currentUser.email}</p>
                      <span className={`mt-1 inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${currentUser.is_host ? 'bg-rose-50 text-airbnb-red' : 'bg-blue-50 text-blue-600'}`}>
                        {currentUser.is_host ? 'Host Account' : 'Guest Account'}
                      </span>
                    </div>

                    <div className="py-1">
                      <Link
                        href="/trips"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition text-airbnb-black"
                      >
                        <Luggage className="w-4 h-4 text-gray-500" />
                        <span>My Trips</span>
                      </Link>

                      <Link
                        href="/wishlist"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition text-airbnb-black"
                      >
                        <Heart className="w-4 h-4 text-gray-500" />
                        <span>Wishlists</span>
                      </Link>

                      <Link
                        href="/host"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-gray-50 transition text-airbnb-black"
                      >
                        <Home className="w-4 h-4 text-gray-500" />
                        <span>Host Dashboard</span>
                      </Link>
                    </div>

                    <div className="border-t border-gray-100 pt-2 pb-1">
                      <p className="px-4 text-[11px] font-bold uppercase text-gray-400 mb-1">Switch Persona</p>
                      {availableUsers.map((user) => (
                        <button
                          key={user.id}
                          onClick={() => switchUser(user.id)}
                          className={`w-full text-left px-4 py-2 text-xs flex items-center justify-between hover:bg-gray-50 transition ${currentUser.id === user.id ? 'font-bold text-airbnb-red bg-rose-50/50' : 'text-gray-700'}`}
                        >
                          <span>{user.name} ({user.is_host ? 'Host' : 'Guest'})</span>
                          {currentUser.id === user.id && <span className="w-1.5 h-1.5 rounded-full bg-airbnb-red"></span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ROW 2: Expanded Search Bar (Visible on Home View when NOT scrolled) */}
          {!isSearchView && !isScrolled && (
            <div className="pt-1 animate-in fade-in duration-200">
              <div
                className={`max-w-[760px] mx-auto rounded-full transition-all duration-150 flex items-center h-[66px] relative z-40 ${activeSearchSegment !== null
                  ? 'bg-gray-100 border border-gray-200 shadow-lg'
                  : 'bg-white border border-gray-300 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)]'
                  }`}
              >
                {/* Where Section */}
                <button
                  onClick={() => setActiveSearchSegment(activeSearchSegment === 'where' ? null : 'where')}
                  className={`flex-[1.2] flex flex-col justify-center text-left pl-8 pr-5 h-full rounded-full transition-colors duration-150 group cursor-pointer min-w-0 border-0 outline-none ${activeSearchSegment === 'where'
                    ? 'bg-white shadow-[0_3px_12px_rgba(0,0,0,0.15)]'
                    : activeSearchSegment !== null
                      ? 'hover:bg-gray-200/70 bg-transparent'
                      : 'hover:bg-gray-100 bg-transparent'
                    }`}
                >
                  <span className="text-[12px] font-bold text-airbnb-black tracking-[0.02em] leading-none mb-1">Where</span>
                  <span className="text-[14px] text-airbnb-gray font-normal truncate leading-tight group-hover:text-black">
                    {filters.location ? filters.location : 'Search destinations'}
                  </span>
                </button>

                {/* Vertical Divider 1 */}
                {activeSearchSegment !== 'where' && activeSearchSegment !== 'dates' && (
                  <div className="w-[1px] h-8 bg-gray-200 shrink-0 my-auto hidden sm:block" />
                )}

                {/* When Section */}
                <button
                  onClick={() => setActiveSearchSegment(activeSearchSegment === 'dates' ? null : 'dates')}
                  className={`flex-1 flex flex-col justify-center text-left px-6 h-full rounded-full transition-colors duration-150 group cursor-pointer min-w-0 border-0 outline-none hidden sm:flex ${activeSearchSegment === 'dates'
                    ? 'bg-white shadow-[0_3px_12px_rgba(0,0,0,0.15)]'
                    : activeSearchSegment !== null
                      ? 'hover:bg-gray-200/70 bg-transparent'
                      : 'hover:bg-gray-100 bg-transparent'
                    }`}
                >
                  <span className="text-[12px] font-bold text-airbnb-black tracking-[0.02em] leading-none mb-1">When</span>
                  <span className="text-[14px] text-airbnb-gray font-normal truncate leading-tight group-hover:text-black">
                    {filters.checkIn && filters.checkOut
                      ? `${filters.checkIn} - ${filters.checkOut}`
                      : 'Add dates'}
                  </span>
                </button>

                {/* Vertical Divider 2 */}
                {activeSearchSegment !== 'dates' && activeSearchSegment !== 'guests' && (
                  <div className="w-[1px] h-8 bg-gray-200 shrink-0 my-auto hidden sm:block" />
                )}

                {/* Who Section + Search Button */}
                <div
                  onClick={() => setActiveSearchSegment(activeSearchSegment === 'guests' ? null : 'guests')}
                  className={`flex-[1.3] flex items-center justify-between pl-6 pr-2 h-full rounded-full transition-colors duration-150 group cursor-pointer min-w-0 border-0 outline-none ${activeSearchSegment === 'guests'
                    ? 'bg-white shadow-[0_3px_12px_rgba(0,0,0,0.15)]'
                    : activeSearchSegment !== null
                      ? 'hover:bg-gray-200/70 bg-transparent'
                      : 'hover:bg-gray-100 bg-transparent'
                    }`}
                >
                  <div className="flex flex-col justify-center min-w-0 pr-2">
                    <span className="text-[12px] font-bold text-airbnb-black tracking-[0.02em] leading-none mb-1">Who</span>
                    <span className="text-[14px] text-airbnb-gray font-normal truncate leading-tight group-hover:text-black">
                      {filters.guests && filters.guests > 0 ? `${filters.guests} guest${filters.guests > 1 ? 's' : ''}` : 'Add guests'}
                    </span>
                  </div>

                  {/* Red Search Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExecuteSearch();
                    }}
                    className="w-12 h-12 rounded-full bg-airbnb-red hover:bg-airbnb-darkRed text-white flex items-center justify-center transition-transform active:scale-95 shrink-0 shadow-sm cursor-pointer"
                    title="Search stays"
                  >
                    <Search className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* ATTACHED FLOATING POPOVERS DIRECTLY BELOW THE PILL BAR */}
              {activeSearchSegment !== null && (
                <div className="max-w-[760px] mx-auto relative mt-3 z-40">
                  {activeSearchSegment === 'where' && (
                    <div className="absolute left-0 top-0">
                      <WherePopover />
                    </div>
                  )}
                  {activeSearchSegment === 'dates' && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-0">
                      <WhenPopover />
                    </div>
                  )}
                  {activeSearchSegment === 'guests' && (
                    <div className="absolute right-0 top-0">
                      <WhoPopover />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* SUB-ROW: Amenity Filter Pills Bar (Matching Photo 3!) - Visible on Search View */}
          {isSearchView && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-gray-100">
              {/* Filters Button */}
              <button
                onClick={() => setIsFilterModalOpen(true)}
                className="flex items-center gap-2 border border-gray-300 rounded-full px-4 py-2 text-xs font-semibold text-airbnb-black hover:border-airbnb-black hover:shadow-sm transition bg-white shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-gray-700" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-airbnb-black text-white text-[10px] flex items-center justify-center font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Quick Amenity Pills */}
              {AMENITIES_LIST.map((item) => {
                const isActive = activeAmenities.has(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleAmenity(item.id)}
                    className={`px-4 py-2 rounded-full border text-xs font-semibold whitespace-nowrap transition shrink-0 ${isActive
                      ? 'border-2 border-airbnb-black bg-gray-100 text-airbnb-black font-bold'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-black'
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>
    </>
  );
}
