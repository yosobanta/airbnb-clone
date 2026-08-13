'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useUser } from '@/context/UserContext';
import { fetchListings, deleteListing as apiDeleteListing } from '@/lib/api';
import { Listing } from '@/types';
import HostListingForm from '@/components/HostListingForm';
import { Plus, Edit, Trash2, Home, DollarSign, Calendar, Star, Sparkles, Building2 } from 'lucide-react';

export default function HostDashboardPage() {
  const { currentUser, showToast } = useUser();
  const [listings, setListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingListing, setEditingListing] = useState<Listing | null>(null);

  const loadHostListings = async () => {
    setIsLoading(true);
    try {
      const data = await fetchListings({}, currentUser.id);
      setListings(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadHostListings();
  }, [currentUser.id]);

  const handleDeleteListing = async (listingId: number, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) return;

    try {
      await apiDeleteListing(listingId);
      showToast("Property listing deleted successfully.");
      loadHostListings();
    } catch (e: any) {
      alert("Failed to delete listing: " + (e.message || 'Error'));
    }
  };

  // Compute host analytics
  const totalListings = listings.length;
  const totalRevenue = listings.reduce((acc, l) => acc + (l.price_per_night * 12), 0); // Estimated earnings
  const avgRating = totalListings > 0
    ? (listings.reduce((acc, l) => acc + l.rating, 0) / totalListings).toFixed(2)
    : '5.00';

  if (editingListing) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-10">
        <HostListingForm
          initialData={editingListing}
          onSuccess={() => {
            setEditingListing(null);
            loadHostListings();
          }}
          onCancel={() => setEditingListing(null)}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-airbnb-black flex items-center gap-2">
            <span>Host Dashboard</span>
            {currentUser.is_superhost && (
              <span className="text-xs bg-rose-100 text-airbnb-red px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                Superhost
              </span>
            )}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Managing properties and reservations for <span className="font-bold text-airbnb-black">{currentUser.name}</span>
          </p>
        </div>

        <Link
          href="/host/create"
          className="flex items-center justify-center gap-2 bg-airbnb-red hover:bg-airbnb-darkRed text-white font-bold text-sm py-3 px-6 rounded-2xl transition shadow-md self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Listing</span>
        </Link>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="border border-gray-200 p-6 rounded-3xl bg-white shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Listings</p>
            <p className="text-3xl font-extrabold text-airbnb-black mt-1">{totalListings}</p>
          </div>
          <div className="p-3 bg-rose-50 text-airbnb-red rounded-2xl">
            <Building2 className="w-6 h-6" />
          </div>
        </div>

        <div className="border border-gray-200 p-6 rounded-3xl bg-white shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Est. Monthly Earnings</p>
            <p className="text-3xl font-extrabold text-airbnb-black mt-1">${totalRevenue}</p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="border border-gray-200 p-6 rounded-3xl bg-white shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Host Rating</p>
            <p className="text-3xl font-extrabold text-airbnb-black mt-1">★ {avgRating}</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
            <Star className="w-6 h-6 fill-amber-500 text-amber-500" />
          </div>
        </div>
      </div>

      {/* Host Properties List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-airbnb-black">Your Properties</h2>

        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-28 bg-gray-100 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="border border-dashed border-gray-300 rounded-3xl p-12 text-center space-y-4">
            <Home className="w-10 h-10 text-gray-400 mx-auto" />
            <h3 className="text-lg font-bold text-airbnb-black">No active listings yet</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto">
              Start earning by creating your first property listing on Airbnb.
            </p>
            <Link
              href="/host/create"
              className="inline-block bg-airbnb-black text-white font-bold text-xs py-3 px-6 rounded-2xl hover:bg-black transition shadow-md"
            >
              Add a listing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {listings.map((l) => (
              <div
                key={l.id}
                className="border border-gray-200 rounded-3xl p-5 bg-white shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
              >
                <div className="flex gap-4">
                  <img
                    src={l.images[0]}
                    alt={l.title}
                    className="w-28 h-24 object-cover rounded-2xl shrink-0"
                  />
                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {l.category}
                    </span>
                    <h3 className="text-base font-bold text-airbnb-black line-clamp-1">{l.title}</h3>
                    <p className="text-xs text-gray-500">{l.city}, {l.country}</p>
                    <div className="flex items-center gap-3 text-xs pt-1">
                      <span className="font-bold text-airbnb-black">${l.price_per_night} / night</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-semibold text-airbnb-black">
                        ★ {l.rating.toFixed(2)} ({l.review_count})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                  <Link
                    href={`/listings/${l.id}`}
                    className="text-xs font-bold text-airbnb-black hover:underline"
                  >
                    View Public Page →
                  </Link>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingListing(l)}
                      className="p-2 border border-gray-300 hover:border-black rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    <button
                      onClick={() => handleDeleteListing(l.id, l.title)}
                      className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-semibold flex items-center gap-1 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
