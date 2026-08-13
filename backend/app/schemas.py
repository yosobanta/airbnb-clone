from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    name: str
    email: str
    avatar_url: Optional[str] = None
    is_host: bool = False
    is_superhost: bool = False

class UserCreate(UserBase):
    pass

class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Review Schemas
class ReviewBase(BaseModel):
    rating: float = Field(..., ge=1.0, le=5.0)
    cleanliness: float = Field(5.0, ge=1.0, le=5.0)
    accuracy: float = Field(5.0, ge=1.0, le=5.0)
    communication: float = Field(5.0, ge=1.0, le=5.0)
    location: float = Field(5.0, ge=1.0, le=5.0)
    check_in_rating: float = Field(5.0, ge=1.0, le=5.0)
    value: float = Field(5.0, ge=1.0, le=5.0)
    comment: str

class ReviewCreate(ReviewBase):
    listing_id: int
    user_id: int

class ReviewResponse(ReviewBase):
    id: int
    listing_id: int
    user_id: int
    created_at: datetime
    user: Optional[UserResponse] = None

    class Config:
        from_attributes = True

# Listing Schemas
class ListingBase(BaseModel):
    title: str
    description: str
    category: str
    property_type: str
    room_type: str = "Entire place"
    location: str
    city: str
    country: str
    latitude: float
    longitude: float
    price_per_night: float
    cleaning_fee: float = 50.0
    service_fee: float = 30.0
    max_guests: int
    bedrooms: int
    beds: int
    baths: float
    amenities: List[str]
    images: List[str]

class ListingCreate(ListingBase):
    host_id: int

class ListingUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    property_type: Optional[str] = None
    location: Optional[str] = None
    city: Optional[str] = None
    country: Optional[str] = None
    price_per_night: Optional[float] = None
    cleaning_fee: Optional[float] = None
    service_fee: Optional[float] = None
    max_guests: Optional[int] = None
    bedrooms: Optional[int] = None
    beds: Optional[int] = None
    baths: Optional[float] = None
    amenities: Optional[List[str]] = None
    images: Optional[List[str]] = None

class ListingResponse(ListingBase):
    id: int
    host_id: int
    rating: float
    review_count: int
    created_at: datetime
    host: Optional[UserResponse] = None

    class Config:
        from_attributes = True

# Booking Schemas
class BookingBase(BaseModel):
    listing_id: int
    user_id: int
    check_in: str # YYYY-MM-DD
    check_out: str # YYYY-MM-DD
    guests_count: int
    total_price: float

class BookingCreate(BookingBase):
    pass

class BookingResponse(BookingBase):
    id: int
    status: str
    created_at: datetime
    listing: Optional[ListingResponse] = None
    user: Optional[UserResponse] = None

    class Config:
        from_attributes = True

class AvailabilityCheckRequest(BaseModel):
    listing_id: int
    check_in: str
    check_out: str

class AvailabilityCheckResponse(BaseModel):
    available: bool
    message: str

# Wishlist Schemas
class WishlistToggle(BaseModel):
    user_id: int
    listing_id: int

class WishlistResponse(BaseModel):
    id: int
    user_id: int
    listing_id: int
    listing: Optional[ListingResponse] = None
    created_at: datetime

    class Config:
        from_attributes = True
