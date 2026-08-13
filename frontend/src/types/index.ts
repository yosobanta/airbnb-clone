export interface User {
  id: number;
  name: string;
  email: string;
  avatar_url?: string;
  is_host: boolean;
  is_superhost: boolean;
  created_at: string;
}

export interface Listing {
  id: number;
  title: string;
  description: string;
  category: string;
  property_type: string;
  room_type: string;
  location: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  price_per_night: number;
  cleaning_fee: number;
  service_fee: number;
  max_guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  amenities: string[];
  images: string[];
  host_id: number;
  rating: number;
  review_count: number;
  created_at: string;
  host?: User;
}

export interface Booking {
  id: number;
  listing_id: number;
  user_id: number;
  check_in: string;
  check_out: string;
  guests_count: number;
  total_price: number;
  status: 'confirmed' | 'cancelled';
  created_at: string;
  listing?: Listing;
  user?: User;
}

export interface Review {
  id: number;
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
  created_at: string;
  user?: User;
}

export interface Wishlist {
  id: number;
  user_id: number;
  listing_id: number;
  created_at: string;
  listing?: Listing;
}

export interface SearchFilters {
  location?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  guests?: number;
  bedrooms?: number;
  propertyType?: string;
  amenity?: string;
  checkIn?: string;
  checkOut?: string;
}
