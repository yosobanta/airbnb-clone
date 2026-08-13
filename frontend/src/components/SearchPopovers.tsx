'use client';

import React, { useState } from 'react';
import { useSearch, SearchSegment } from '@/context/SearchContext';
import {
  Navigation,
  Building2,
  Home,
  Mountain,
  Palmtree,
  Trees,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Search,
  Calendar as CalendarIcon
} from 'lucide-react';

// Suggested destinations matching Airbnb screenshot 1
const SUGGESTED_DESTINATIONS = [
  {
    id: 'nearby',
    title: 'Nearby',
    subtitle: "Find what's around you",
    icon: Navigation,
    colorBg: 'bg-blue-50',
    colorText: 'text-blue-500',
    value: 'Nearby',
  },
  {
    id: 'chandigarh',
    title: 'Chandigarh',
    subtitle: 'Near you',
    icon: Building2,
    colorBg: 'bg-emerald-50',
    colorText: 'text-emerald-500',
    value: 'Chandigarh',
  },
  {
    id: 'zirakpur',
    title: 'Zirakpur, Punjab',
    subtitle: 'A hidden gem',
    icon: Home,
    colorBg: 'bg-rose-50',
    colorText: 'text-rose-500',
    value: 'Zirakpur, Punjab',
  },
  {
    id: 'kasauli',
    title: 'Kasauli, Himachal Pradesh',
    subtitle: 'For nature lovers',
    icon: Mountain,
    colorBg: 'bg-amber-50',
    colorText: 'text-amber-600',
    value: 'Kasauli, Himachal Pradesh',
  },
  {
    id: 'goa',
    title: 'North Goa, Goa',
    subtitle: 'Popular beach destination',
    icon: Palmtree,
    colorBg: 'bg-yellow-50',
    colorText: 'text-yellow-600',
    value: 'North Goa, Goa',
  },
  {
    id: 'dehradun',
    title: 'Dehradun, Uttarakhand',
    subtitle: 'For nature lovers',
    icon: Trees,
    colorBg: 'bg-green-50',
    colorText: 'text-green-600',
    value: 'Dehradun, Uttarakhand',
  },
];

// -------------------------------------------------------------
// WHERE POPOVER (Matching Screenshot 1)
// -------------------------------------------------------------
export function WherePopover() {
  const { filters, setFilters, setActiveSearchSegment } = useSearch();
  const [searchTerm, setSearchTerm] = useState(filters.location || '');

  const handleSelectDestination = (destName: string) => {
    setFilters(prev => ({
      ...prev,
      location: destName === 'Nearby' ? 'Nearby' : destName,
    }));
    // Auto-advance to When segment
    setActiveSearchSegment('dates');
  };

  const filteredDestinations = SUGGESTED_DESTINATIONS.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.15)] border border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
      {/* Search Input Filter */}
      <div className="mb-4 relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Search destinations..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setFilters(prev => ({ ...prev, location: e.target.value || undefined }));
          }}
          className="w-full pl-10 pr-4 py-2.5 bg-gray-50 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-xs font-semibold text-airbnb-black"
          autoFocus
        />
      </div>

      <h3 className="text-xs font-bold text-gray-800 tracking-tight mb-3">
        Suggested destinations
      </h3>

      <div className="space-y-1 max-h-[340px] overflow-y-auto pr-1 no-scrollbar">
        {filteredDestinations.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectDestination(item.value)}
              className="w-full flex items-center gap-4 p-2.5 rounded-2xl hover:bg-gray-100/80 transition duration-150 text-left group cursor-pointer"
            >
              <div
                className={`w-11 h-11 rounded-2xl ${item.colorBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition`}
              >
                <Icon className={`w-5 h-5 ${item.colorText}`} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-airbnb-black truncate">
                  {item.title}
                </span>
                <span className="text-xs text-gray-500 truncate font-normal">
                  {item.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// WHEN POPOVER (Dual Month Calendar - Matching Screenshot 2)
// -------------------------------------------------------------
export function WhenPopover() {
  const { filters, setFilters, setActiveSearchSegment } = useSearch();
  const [dateMode, setDateMode] = useState<'dates' | 'flexible'>('dates');

  // Month navigation offset (0 = current month August 2026 / relative to current month)
  const [monthOffset, setMonthOffset] = useState(0);

  // Parse checkIn and checkOut dates
  const checkInDate = filters.checkIn ? new Date(filters.checkIn) : null;
  const checkOutDate = filters.checkOut ? new Date(filters.checkOut) : null;

  // Base date for left calendar
  const baseDate = new Date(2026, 7 + monthOffset, 1); // August 2026 start
  const leftYear = baseDate.getFullYear();
  const leftMonth = baseDate.getMonth();

  // Right calendar (next month)
  const rightDate = new Date(leftYear, leftMonth + 1, 1);
  const rightYear = rightDate.getFullYear();
  const rightMonth = rightDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handleDayClick = (year: number, month: number, day: number) => {
    const clickedDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const clickedDate = new Date(year, month, day);

    if (!filters.checkIn || (filters.checkIn && filters.checkOut)) {
      // Set new Check-in date
      setFilters(prev => ({
        ...prev,
        checkIn: clickedDateStr,
        checkOut: undefined,
      }));
    } else {
      // Check if clicked date is before checkIn
      const currentCheckIn = new Date(filters.checkIn);
      if (clickedDate < currentCheckIn) {
        setFilters(prev => ({
          ...prev,
          checkIn: clickedDateStr,
          checkOut: undefined,
        }));
      } else {
        // Set Check-out date and auto-advance to Who segment
        setFilters(prev => ({
          ...prev,
          checkOut: clickedDateStr,
        }));
        setActiveSearchSegment('guests');
      }
    }
  };

  const renderMonthGrid = (year: number, month: number) => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    // Empty padding days
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(<div key={`empty-${i}`} className="h-9 w-9" />);
    }

    // Days 1..daysInMonth
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const thisDate = new Date(year, month, d);

      const isCheckIn = filters.checkIn === dateStr;
      const isCheckOut = filters.checkOut === dateStr;
      const isInRange =
        checkInDate &&
        checkOutDate &&
        thisDate > checkInDate &&
        thisDate < checkOutDate;

      let btnClass =
        'h-9 w-9 text-xs font-semibold rounded-full flex items-center justify-center transition cursor-pointer hover:border hover:border-black ';

      if (isCheckIn || isCheckOut) {
        btnClass += 'bg-black text-white font-bold ';
      } else if (isInRange) {
        btnClass += 'bg-gray-100 text-black font-semibold rounded-none ';
      } else {
        btnClass += 'text-airbnb-black hover:bg-gray-100 ';
      }

      days.push(
        <button
          key={`day-${d}`}
          onClick={() => handleDayClick(year, month, d)}
          className={btnClass}
        >
          {d}
        </button>
      );
    }

    return days;
  };

  return (
    <div className="w-full max-w-3xl bg-white rounded-3xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.15)] border border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
      {/* Top Segmented Pills: Dates / Flexible */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-100 p-1 rounded-full flex items-center gap-1">
          <button
            onClick={() => setDateMode('dates')}
            className={`px-8 py-2 rounded-full text-xs font-bold transition ${
              dateMode === 'dates'
                ? 'bg-white text-black shadow-sm'
                : 'text-gray-600 hover:text-black'
            }`}
          >
            Dates
          </button>
          <button
            onClick={() => setDateMode('flexible')}
            className={`px-8 py-2 rounded-full text-xs font-bold transition ${
              dateMode === 'flexible'
                ? 'bg-white text-black shadow-sm'
                : 'text-gray-600 hover:text-black'
            }`}
          >
            Flexible
          </button>
        </div>
      </div>

      {dateMode === 'dates' ? (
        <div>
          {/* Month Header & Controls */}
          <div className="flex items-center justify-between mb-4 px-2">
            <button
              onClick={() => setMonthOffset(prev => prev - 1)}
              className="p-2 hover:bg-gray-100 rounded-full transition text-gray-700 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-12 font-bold text-sm text-airbnb-black">
              <span>{monthNames[leftMonth]} {leftYear}</span>
              <span className="hidden md:inline">{monthNames[rightMonth]} {rightYear}</span>
            </div>
            <button
              onClick={() => setMonthOffset(prev => prev + 1)}
              className="p-2 hover:bg-gray-100 rounded-full transition text-gray-700 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dual Calendar Month Grids */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Month 1 */}
            <div>
              <div className="grid grid-cols-7 text-center text-[11px] font-bold text-gray-500 mb-2">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div className="grid grid-cols-7 gap-y-1 justify-items-center">
                {renderMonthGrid(leftYear, leftMonth)}
              </div>
            </div>

            {/* Month 2 (Hidden on small screens) */}
            <div className="hidden md:block">
              <div className="grid grid-cols-7 text-center text-[11px] font-bold text-gray-500 mb-2">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div className="grid grid-cols-7 gap-y-1 justify-items-center">
                {renderMonthGrid(rightYear, rightMonth)}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Flexible Options Mode */
        <div className="py-4 space-y-6 text-center">
          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Stay for a</h4>
            <div className="flex justify-center gap-3">
              {['Weekend', 'Week', 'Month'].map(duration => (
                <button
                  key={duration}
                  onClick={() => {
                    setFilters(prev => ({ ...prev, checkIn: '2026-08-15', checkOut: '2026-08-22' }));
                    setActiveSearchSegment('guests');
                  }}
                  className="px-5 py-2 rounded-full border border-gray-300 text-xs font-bold hover:border-black transition"
                >
                  {duration}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Go anytime</h4>
            <div className="flex justify-center gap-3 flex-wrap">
              {['August', 'September', 'October', 'November'].map(m => (
                <button
                  key={m}
                  onClick={() => {
                    setFilters(prev => ({ ...prev, checkIn: '2026-09-01', checkOut: '2026-09-07' }));
                    setActiveSearchSegment('guests');
                  }}
                  className="px-4 py-2.5 rounded-2xl border border-gray-200 text-xs font-bold hover:border-black transition flex flex-col items-center gap-1"
                >
                  <CalendarIcon className="w-4 h-4 text-airbnb-red" />
                  <span>{m}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// WHO POPOVER (Guest Counter Selector - Matching Screenshot 3)
// -------------------------------------------------------------
export function WhoPopover() {
  const { setFilters, guestCounts, setGuestCounts } = useSearch();

  const handleUpdate = (type: 'adults' | 'children' | 'infants' | 'pets', delta: number) => {
    setGuestCounts(prev => {
      const next = {
        ...prev,
        [type]: Math.max(type === 'adults' ? 1 : 0, prev[type] + delta),
      };
      // Sync total guests filter (adults + children)
      const totalGuests = next.adults + next.children;
      setFilters(f => ({ ...f, guests: totalGuests }));
      return next;
    });
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.15)] border border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200 z-50 space-y-6">
      {/* Adults Row */}
      <div className="flex items-center justify-between py-1 border-b border-gray-100 pb-5">
        <div>
          <h4 className="text-sm font-bold text-airbnb-black">Adults</h4>
          <p className="text-xs text-gray-500 font-normal">Ages 13 or above</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            disabled={guestCounts.adults <= 1}
            onClick={() => handleUpdate('adults', -1)}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 hover:border-black transition cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5 text-gray-700" />
          </button>
          <span className="text-sm font-bold w-4 text-center">{guestCounts.adults}</span>
          <button
            onClick={() => handleUpdate('adults', 1)}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Children Row */}
      <div className="flex items-center justify-between py-1 border-b border-gray-100 pb-5">
        <div>
          <h4 className="text-sm font-bold text-airbnb-black">Children</h4>
          <p className="text-xs text-gray-500 font-normal">Ages 2–12</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            disabled={guestCounts.children <= 0}
            onClick={() => handleUpdate('children', -1)}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 hover:border-black transition cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5 text-gray-700" />
          </button>
          <span className="text-sm font-bold w-4 text-center">{guestCounts.children}</span>
          <button
            onClick={() => handleUpdate('children', 1)}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Infants Row */}
      <div className="flex items-center justify-between py-1 border-b border-gray-100 pb-5">
        <div>
          <h4 className="text-sm font-bold text-airbnb-black">Infants</h4>
          <p className="text-xs text-gray-500 font-normal">Under 2</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            disabled={guestCounts.infants <= 0}
            onClick={() => handleUpdate('infants', -1)}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 hover:border-black transition cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5 text-gray-700" />
          </button>
          <span className="text-sm font-bold w-4 text-center">{guestCounts.infants}</span>
          <button
            onClick={() => handleUpdate('infants', 1)}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Pets Row */}
      <div className="flex items-center justify-between py-1">
        <div>
          <h4 className="text-sm font-bold text-airbnb-black">Pets</h4>
          <button className="text-xs text-gray-500 font-semibold underline hover:text-black">
            Bringing a service animal?
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button
            disabled={guestCounts.pets <= 0}
            onClick={() => handleUpdate('pets', -1)}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30 hover:border-black transition cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5 text-gray-700" />
          </button>
          <span className="text-sm font-bold w-4 text-center">{guestCounts.pets}</span>
          <button
            onClick={() => handleUpdate('pets', 1)}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  );
}
