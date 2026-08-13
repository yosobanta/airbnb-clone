'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';

interface SeeAllCardProps {
  title?: string;
  images: string[];
  onClick: () => void;
}

export default function SeeAllCard({ title = 'stays', images, onClick }: SeeAllCardProps) {
  // Ensure we have at least 3 images for the stack
  const img1 = images[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80';
  const img2 = images[1] || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80';
  const img3 = images[2] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80';

  return (
    <div
      onClick={onClick}
      className="w-[155px] sm:w-[165px] md:w-[175px] lg:w-[180px] shrink-0 flex-none h-full min-h-[220px] bg-white border border-gray-200/90 rounded-xl p-4 flex flex-col justify-between items-center cursor-pointer group hover:border-gray-400 hover:shadow-xl transition-all duration-300 select-none relative overflow-hidden"
    >
      {/* Background Soft Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50/0 via-rose-50/20 to-rose-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />

      {/* Top Graphic: Stacked Pop-Up Photos */}
      <div className="relative w-full h-32 flex items-center justify-center pt-2">
        {/* Left Back Photo */}
        <div className="absolute w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden shadow-md border-2 border-white transition-all duration-500 ease-out transform -rotate-12 -translate-x-5 translate-y-2 opacity-90 group-hover:-rotate-18 group-hover:-translate-x-10 group-hover:-translate-y-3 group-hover:scale-105 group-hover:opacity-100 group-hover:shadow-xl">
          <img src={img1} alt="Preview 1" className="w-full h-full object-cover" />
        </div>

        {/* Right Back Photo */}
        <div className="absolute w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden shadow-md border-2 border-white transition-all duration-500 ease-out transform rotate-12 translate-x-5 translate-y-2 opacity-90 group-hover:rotate-18 group-hover:translate-x-10 group-hover:-translate-y-3 group-hover:scale-105 group-hover:opacity-100 group-hover:shadow-xl">
          <img src={img2} alt="Preview 2" className="w-full h-full object-cover" />
        </div>

        {/* Center Front Photo */}
        <div className="relative z-10 w-18 h-18 sm:w-20 sm:h-20 rounded-xl overflow-hidden shadow-xl border-2 border-white transition-all duration-500 ease-out transform translate-y-1 group-hover:-translate-y-4 group-hover:scale-110 group-hover:shadow-2xl">
          <img src={img3} alt="Preview 3" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Bottom Text Area */}
      <div className="relative z-10 flex flex-col items-center gap-1 mt-2 text-center">
        <div className="flex items-center gap-1.5 font-bold text-airbnb-black group-hover:text-airbnb-red transition-colors text-base">
          <span>See all</span>
          <ChevronRight className="w-4 h-4 text-airbnb-black group-hover:text-airbnb-red group-hover:translate-x-1 transition-all duration-300" />
        </div>
        <p className="text-xs text-gray-500 font-normal">
          View more in {title}
        </p>
      </div>
    </div>
  );
}
