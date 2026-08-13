'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Listing } from '@/types';
import { useUser } from '@/context/UserContext';
import { createListing, updateListing } from '@/lib/api';
import { X, Plus, Trash2, Image as ImageIcon, Sparkles, Building, MapPin, DollarSign } from 'lucide-react';

interface HostListingFormProps {
  initialData?: Listing;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const CATEGORIES = ['Beachfront', 'Cabins', 'Mansions', 'Icons', 'Countryside', 'Trending', 'Luxe', 'Tropical', 'Tiny homes'];
const AMENITIES_LIST = ['Wifi', 'Pool', 'Hot tub', 'Kitchen', 'Free parking', 'Air conditioning', 'EV charger', 'Fireplace', 'Ocean view', 'Dedicated workspace'];

export default function HostListingForm({ initialData, onSuccess, onCancel }: HostListingFormProps) {
  const { currentUser, showToast } = useUser();
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [category, setCategory] = useState(initialData?.category || 'Beachfront');
  const [propertyType, setPropertyType] = useState(initialData?.property_type || 'Villa');
  const [location, setLocation] = useState(initialData?.location || '');
  const [city, setCity] = useState(initialData?.city || '');
  const [country, setCountry] = useState(initialData?.country || 'United States');
  const [latitude, setLatitude] = useState(initialData?.latitude ?? 34.0259);
  const [longitude, setLongitude] = useState(initialData?.longitude ?? -118.7798);
  const [pricePerNight, setPricePerNight] = useState(initialData?.price_per_night ?? 250);
  const [cleaningFee, setCleaningFee] = useState(initialData?.cleaning_fee ?? 50);
  const [serviceFee, setServiceFee] = useState(initialData?.service_fee ?? 30);
  const [maxGuests, setMaxGuests] = useState(initialData?.max_guests ?? 4);
  const [bedrooms, setBedrooms] = useState(initialData?.bedrooms ?? 2);
  const [beds, setBeds] = useState(initialData?.beds ?? 2);
  const [baths, setBaths] = useState(initialData?.baths ?? 2);
  const [amenities, setAmenities] = useState<string[]>(initialData?.amenities || ['Wifi', 'Kitchen', 'Free parking']);
  const [images, setImages] = useState<string[]>(initialData?.images || [
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&auto=format&fit=crop&q=80'
  ]);

  const [newImageUrl, setNewImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleAmenity = (item: string) => {
    if (amenities.includes(item)) {
      setAmenities(amenities.filter(a => a !== item));
    } else {
      setAmenities([...amenities, item]);
    }
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImages([...images, newImageUrl.trim()]);
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      alert("Please provide at least 1 property photo URL.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        title,
        description,
        category,
        property_type: propertyType,
        room_type: 'Entire place',
        location: location || `${city}, ${country}`,
        city,
        country,
        latitude: Number(latitude),
        longitude: Number(longitude),
        price_per_night: Number(pricePerNight),
        cleaning_fee: Number(cleaningFee),
        service_fee: Number(serviceFee),
        max_guests: Number(maxGuests),
        bedrooms: Number(bedrooms),
        beds: Number(beds),
        baths: Number(baths),
        amenities,
        images,
        host_id: currentUser.id,
      };

      if (initialData) {
        await updateListing(initialData.id, payload);
        showToast("Listing updated successfully! ✨");
      } else {
        await createListing(payload);
        showToast("Property listing created successfully! 🎉");
      }

      if (onSuccess) onSuccess();
      else router.push('/host');
    } catch (err: any) {
      alert("Failed to save listing: " + (err.message || 'Error occurred'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-3xl shadow-modal border border-gray-100">
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl font-bold text-airbnb-black">{initialData ? 'Edit Property Listing' : 'Create New Listing'}</h2>
          <p className="text-xs text-gray-500">Provide photos, location, and host pricing details</p>
        </div>
        {onCancel && (
          <button type="button" onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        )}
      </div>

      {/* Basic Info */}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Listing Title</label>
          <input
            type="text"
            required
            placeholder="e.g. Modern Cliffside Villa with Ocean Views"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Description</label>
          <textarea
            rows={4}
            required
            placeholder="Describe the property architecture, ambiance, views, and key attractions..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-medium focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
      </div>

      {/* Categories & Property Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          >
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Property Type</label>
          <input
            type="text"
            required
            placeholder="e.g. Villa, House, Cabin, Apartment"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
      </div>

      {/* Location Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">City</label>
          <input
            type="text"
            required
            placeholder="e.g. Malibu"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Country</label>
          <input
            type="text"
            required
            placeholder="e.g. United States"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Full Location String</label>
          <input
            type="text"
            placeholder="e.g. Malibu, California, United States"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
      </div>

      {/* Map Coordinates */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Latitude</label>
          <input
            type="number"
            step="any"
            required
            value={latitude}
            onChange={(e) => setLatitude(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Longitude</label>
          <input
            type="number"
            step="any"
            required
            value={longitude}
            onChange={(e) => setLongitude(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
      </div>

      {/* Pricing & Fees */}
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Price / Night ($)</label>
          <input
            type="number"
            required
            value={pricePerNight}
            onChange={(e) => setPricePerNight(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-bold text-airbnb-black focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Cleaning Fee ($)</label>
          <input
            type="number"
            value={cleaningFee}
            onChange={(e) => setCleaningFee(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Service Fee ($)</label>
          <input
            type="number"
            value={serviceFee}
            onChange={(e) => setServiceFee(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-3 text-sm font-semibold focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
        </div>
      </div>

      {/* Rooms & Capacity */}
      <div className="grid grid-cols-4 gap-3">
        <div>
          <label className="block text-[11px] font-bold uppercase text-gray-700 mb-1">Max Guests</label>
          <input
            type="number"
            value={maxGuests}
            onChange={(e) => setMaxGuests(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-2.5 text-sm font-semibold text-center"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase text-gray-700 mb-1">Bedrooms</label>
          <input
            type="number"
            value={bedrooms}
            onChange={(e) => setBedrooms(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-2.5 text-sm font-semibold text-center"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase text-gray-700 mb-1">Beds</label>
          <input
            type="number"
            value={beds}
            onChange={(e) => setBeds(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-2.5 text-sm font-semibold text-center"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase text-gray-700 mb-1">Bathrooms</label>
          <input
            type="number"
            step="0.5"
            value={baths}
            onChange={(e) => setBaths(Number(e.target.value))}
            className="w-full border border-gray-300 rounded-2xl p-2.5 text-sm font-semibold text-center"
          />
        </div>
      </div>

      {/* Amenities Selector */}
      <div>
        <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Amenities</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {AMENITIES_LIST.map((item) => {
            const isSelected = amenities.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleAmenity(item)}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold text-left transition ${
                  isSelected ? 'border-airbnb-black bg-rose-50/50 text-airbnb-black' : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {isSelected ? '✓ ' : '+ '}{item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Images List & URL Add */}
      <div>
        <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Property Photo URLs</label>
        <div className="flex gap-2 mb-3">
          <input
            type="url"
            placeholder="Paste Unsplash image URL..."
            value={newImageUrl}
            onChange={(e) => setNewImageUrl(e.target.value)}
            className="flex-1 border border-gray-300 rounded-2xl px-4 py-2 text-xs font-medium focus:ring-2 focus:ring-airbnb-black focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddImage}
            className="bg-gray-900 text-white px-4 py-2 rounded-2xl text-xs font-bold hover:bg-black transition flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Photo
          </button>
        </div>

        {/* Thumbnail Preview Row */}
        <div className="flex flex-wrap gap-3">
          {images.map((url, idx) => (
            <div key={idx} className="relative w-24 h-20 rounded-xl overflow-hidden group border border-gray-200">
              <img src={url} alt="property" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemoveImage(idx)}
                className="absolute top-1 right-1 bg-black/70 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-airbnb-red hover:bg-airbnb-darkRed text-white font-bold py-4 rounded-2xl transition shadow-md text-base disabled:opacity-50"
      >
        {isSubmitting ? 'Saving Property...' : (initialData ? 'Update Property Listing' : 'Publish Property Listing')}
      </button>
    </form>
  );
}
