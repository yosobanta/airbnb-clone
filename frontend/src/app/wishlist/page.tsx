'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useUser } from '@/context/UserContext';
import { fetchUserWishlist } from '@/lib/api';
import { Wishlist } from '@/types';
import ListingCard from '@/components/ListingCard';
import { Heart, Search } from 'lucide-react';

export default function WishlistPage() {
  const { currentUser, wishlistIds } = useUser();
  const [items, setItems] = useState<Wishlist[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetchUserWishlist(currentUser.id)
      .then((data) => setItems(data))
      .catch((e) => console.error(e))
      .finally(() => setIsLoading(false));
  }, [currentUser.id, wishlistIds]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-airbnb-black">Wishlists</h1>
        <p className="text-sm text-gray-500 mt-1">Saved stays for {currentUser.name}</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] bg-gray-200 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="border border-dashed border-gray-300 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-rose-50 text-airbnb-red rounded-full flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8 fill-airbnb-red" />
          </div>
          <h2 className="text-xl font-bold text-airbnb-black">Your wishlist is empty</h2>
          <p className="text-sm text-gray-500 max-w-sm mx-auto">
            As you search, click the heart icon on any stay to save your favorite spots.
          </p>
          <Link
            href="/"
            className="inline-block bg-airbnb-black text-white font-bold text-sm py-3 px-6 rounded-2xl hover:bg-black transition shadow-md"
          >
            Explore stays
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            item.listing ? <ListingCard key={item.id} listing={item.listing} /> : null
          ))}
        </div>
      )}
    </div>
  );
}
