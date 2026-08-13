'use client';

import React, { useState } from 'react';
import { LayoutGrid, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface PhotoGalleryProps {
  images: string[];
  title: string;
}

export default function PhotoGallery({ images, title }: PhotoGalleryProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const displayImages = images.slice(0, 5);

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
    setIsModalOpen(true);
  };

  return (
    <>
      {/* Grid Layout */}
      <div className="relative rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-4 gap-2 aspect-[16/9] max-h-[460px]">
        {/* Main Hero Photo */}
        <div
          onClick={() => openLightbox(0)}
          className="md:col-span-2 relative cursor-pointer overflow-hidden group h-full"
        >
          <img
            src={displayImages[0] || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750'}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        </div>

        {/* Right 4 Grid Photos */}
        <div className="hidden md:grid col-span-2 grid-cols-2 gap-2 h-full">
          {displayImages.slice(1, 5).map((img, idx) => (
            <div
              key={idx}
              onClick={() => openLightbox(idx + 1)}
              className="relative cursor-pointer overflow-hidden group h-full bg-gray-100"
            >
              <img
                src={img}
                alt={`${title} photo ${idx + 2}`}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>

        {/* Show All Photos Button */}
        <button
          onClick={() => openLightbox(0)}
          className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-airbnb-black font-semibold text-xs py-2 px-4 rounded-xl shadow-md border border-gray-200 flex items-center gap-2 transition"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Show all photos ({images.length})</span>
        </button>
      </div>

      {/* Lightbox Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between p-4 md:p-8 animate-in fade-in duration-200">
          {/* Header */}
          <div className="flex items-center justify-between text-white border-b border-gray-800 pb-4">
            <span className="text-sm font-semibold">
              Photo {selectedPhotoIndex + 1} of {images.length}
            </span>
            <button
              onClick={() => setIsModalOpen(false)}
              className="p-2 hover:bg-gray-800 rounded-full transition"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Main Photo View */}
          <div className="relative flex-1 flex items-center justify-center py-4">
            <button
              onClick={() => setSelectedPhotoIndex(prev => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-2 md:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={images[selectedPhotoIndex]}
              alt={title}
              className="max-h-[75vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            />

            <button
              onClick={() => setSelectedPhotoIndex(prev => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-2 md:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Footer Thumbnails Strip */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedPhotoIndex(idx)}
                className={`w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition ${
                  idx === selectedPhotoIndex ? 'border-white opacity-100' : 'border-transparent opacity-40 hover:opacity-75'
                }`}
              >
                <img src={img} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
