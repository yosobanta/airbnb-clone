import { Listing, Booking, Review, Wishlist, User, SearchFilters } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export async function fetchListings(filters: SearchFilters = {}, hostId?: number): Promise<Listing[]> {
  const params = new URLSearchParams();
  
  if (filters.category && filters.category !== 'All') params.append('category', filters.category);
  if (filters.location) params.append('location', filters.location);
  if (filters.minPrice !== undefined) params.append('min_price', filters.minPrice.toString());
  if (filters.maxPrice !== undefined) params.append('max_price', filters.maxPrice.toString());
  if (filters.guests) params.append('guests', filters.guests.toString());
  if (filters.bedrooms) params.append('bedrooms', filters.bedrooms.toString());
  if (filters.propertyType) params.append('property_type', filters.propertyType);
  if (filters.amenity) params.append('amenity', filters.amenity);
  if (filters.checkIn) params.append('check_in', filters.checkIn);
  if (filters.checkOut) params.append('check_out', filters.checkOut);
  if (hostId) params.append('host_id', hostId.toString());

  const res = await fetch(`${API_BASE_URL}/listings?${params.toString()}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch listings');
  return res.json();
}

export async function fetchListingById(id: number): Promise<Listing> {
  const res = await fetch(`${API_BASE_URL}/listings/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch listing');
  return res.json();
}

export async function createListing(data: Omit<Listing, 'id' | 'rating' | 'review_count' | 'created_at'>): Promise<Listing> {
  const res = await fetch(`${API_BASE_URL}/listings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create listing');
  return res.json();
}

export async function updateListing(id: number, data: Partial<Listing>): Promise<Listing> {
  const res = await fetch(`${API_BASE_URL}/listings/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update listing');
  return res.json();
}

export async function deleteListing(id: number): Promise<boolean> {
  const res = await fetch(`${API_BASE_URL}/listings/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete listing');
  return true;
}

export async function checkAvailability(listingId: number, checkIn: string, checkOut: string): Promise<{ available: boolean; message: string }> {
  const res = await fetch(`${API_BASE_URL}/bookings/check-availability`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ listing_id: listingId, check_in: checkIn, check_out: checkOut }),
  });
  if (!res.ok) throw new Error('Failed to check availability');
  return res.json();
}

export async function createBooking(data: {
  listing_id: number;
  user_id: number;
  check_in: string;
  check_out: string;
  guests_count: number;
  total_price: number;
}): Promise<Booking> {
  const res = await fetch(`${API_BASE_URL}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.detail || 'Failed to create booking');
  }
  return res.json();
}

export async function fetchUserBookings(userId: number): Promise<Booking[]> {
  const res = await fetch(`${API_BASE_URL}/bookings/user/${userId}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch user bookings');
  return res.json();
}

export async function cancelBooking(bookingId: number, userId: number): Promise<Booking> {
  const res = await fetch(`${API_BASE_URL}/bookings/${bookingId}/cancel?user_id=${userId}`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to cancel booking');
  return res.json();
}

export async function fetchListingReviews(listingId: number): Promise<Review[]> {
  const res = await fetch(`${API_BASE_URL}/reviews/listing/${listingId}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch reviews');
  return res.json();
}

export async function createReview(data: {
  listing_id: number;
  user_id: number;
  rating: number;
  cleanliness: number;
  accuracy: number;
  communication: number;
  location: number;
  check_in_rating: number;
  value: number;
  comment: string;
}): Promise<Review> {
  const res = await fetch(`${API_BASE_URL}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to post review');
  return res.json();
}

export async function toggleWishlist(userId: number, listingId: number): Promise<{ saved: boolean }> {
  const res = await fetch(`${API_BASE_URL}/wishlists/toggle`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId, listing_id: listingId }),
  });
  if (!res.ok) throw new Error('Failed to toggle wishlist');
  return res.json();
}

export async function fetchUserWishlist(userId: number): Promise<Wishlist[]> {
  const res = await fetch(`${API_BASE_URL}/wishlists/user/${userId}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch wishlist');
  return res.json();
}

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${API_BASE_URL}/users`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}
