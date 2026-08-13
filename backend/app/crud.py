from sqlalchemy.orm import Session
from sqlalchemy import or_, and_, func
from datetime import datetime
from typing import List, Optional
from . import models, schemas

# Users
def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()

def get_users(db: Session):
    return db.query(models.User).all()

def create_user(db: Session, user: schemas.UserCreate):
    db_user = models.User(**user.dict())
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

# Listings
def get_listings(
    db: Session,
    category: Optional[str] = None,
    location: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    guests: Optional[int] = None,
    bedrooms: Optional[int] = None,
    property_type: Optional[str] = None,
    amenity: Optional[str] = None,
    host_id: Optional[int] = None,
    check_in: Optional[str] = None,
    check_out: Optional[str] = None,
):
    query = db.query(models.Listing)

    if host_id:
        query = query.filter(models.Listing.host_id == host_id)

    if category and category != "All":
        query = query.filter(models.Listing.category == category)

    if location:
        if location.strip().lower() == 'nearby':
            query = query.filter(
                or_(
                    models.Listing.city.ilike("%Chandigarh%"),
                    models.Listing.city.ilike("%Zirakpur%"),
                    models.Listing.city.ilike("%Kasauli%"),
                    models.Listing.city.ilike("%Dehradun%"),
                    models.Listing.location.ilike("%Punjab%"),
                )
            )
        else:
            search_term = f"%{location}%"
            query = query.filter(
                or_(
                    models.Listing.location.ilike(search_term),
                    models.Listing.city.ilike(search_term),
                    models.Listing.country.ilike(search_term),
                    models.Listing.title.ilike(search_term),
                )
            )

    if min_price is not None:
        query = query.filter(models.Listing.price_per_night >= min_price)

    if max_price is not None:
        query = query.filter(models.Listing.price_per_night <= max_price)

    if guests:
        query = query.filter(models.Listing.max_guests >= guests)

    if bedrooms:
        query = query.filter(models.Listing.bedrooms >= bedrooms)

    if property_type:
        query = query.filter(models.Listing.property_type == property_type)

    if check_in and check_out:
        # Exclude listings that have overlapping confirmed bookings
        unavailable_listing_ids = (
            db.query(models.Booking.listing_id)
            .filter(
                models.Booking.status == "confirmed",
                models.Booking.check_in < check_out,
                models.Booking.check_out > check_in,
            )
            .subquery()
        )
        query = query.filter(models.Listing.id.not_in(unavailable_listing_ids))

    results = query.order_by(models.Listing.id.desc()).all()

    if amenity:
        # Filter in python for json list
        results = [l for l in results if l.amenities and amenity in l.amenities]

    return results

def get_listing(db: Session, listing_id: int):
    return db.query(models.Listing).filter(models.Listing.id == listing_id).first()

def create_listing(db: Session, listing: schemas.ListingCreate):
    db_listing = models.Listing(**listing.dict())
    db.add(db_listing)
    db.commit()
    db.refresh(db_listing)
    return db_listing

def update_listing(db: Session, listing_id: int, listing_update: schemas.ListingUpdate):
    db_listing = get_listing(db, listing_id)
    if not db_listing:
        return None
    
    update_data = listing_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_listing, key, value)
    
    db.commit()
    db.refresh(db_listing)
    return db_listing

def delete_listing(db: Session, listing_id: int):
    db_listing = get_listing(db, listing_id)
    if db_listing:
        db.delete(db_listing)
        db.commit()
        return True
    return False

# Bookings & Overlap Validation
def check_availability(db: Session, listing_id: int, check_in: str, check_out: str) -> bool:
    overlapping = (
        db.query(models.Booking)
        .filter(
            models.Booking.listing_id == listing_id,
            models.Booking.status == "confirmed",
            models.Booking.check_in < check_out,
            models.Booking.check_out > check_in,
        )
        .first()
    )
    return overlapping is None

def create_booking(db: Session, booking: schemas.BookingCreate):
    if not check_availability(db, booking.listing_id, booking.check_in, booking.check_out):
        raise ValueError("Selected dates are unavailable or already booked for this property.")

    db_booking = models.Booking(**booking.dict(), status="confirmed")
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking

def get_user_bookings(db: Session, user_id: int):
    return (
        db.query(models.Booking)
        .filter(models.Booking.user_id == user_id)
        .order_by(models.Booking.id.desc())
        .all()
    )

def get_listing_bookings(db: Session, listing_id: int):
    return (
        db.query(models.Booking)
        .filter(models.Booking.listing_id == listing_id, models.Booking.status == "confirmed")
        .all()
    )

def cancel_booking(db: Session, booking_id: int, user_id: int):
    booking = (
        db.query(models.Booking)
        .filter(models.Booking.id == booking_id, models.Booking.user_id == user_id)
        .first()
    )
    if booking:
        booking.status = "cancelled"
        db.commit()
        db.refresh(booking)
        return booking
    return None

# Reviews
def create_review(db: Session, review: schemas.ReviewCreate):
    db_review = models.Review(**review.dict())
    db.add(db_review)
    db.commit()
    db.refresh(db_review)

    # Recalculate listing rating and count
    avg_rating = (
        db.query(func.avg(models.Review.rating))
        .filter(models.Review.listing_id == review.listing_id)
        .scalar()
    )
    count = (
        db.query(models.Review)
        .filter(models.Review.listing_id == review.listing_id)
        .count()
    )

    listing = get_listing(db, review.listing_id)
    if listing:
        listing.rating = round(float(avg_rating or 5.0), 2)
        listing.review_count = count
        db.commit()

    return db_review

def get_listing_reviews(db: Session, listing_id: int):
    return (
        db.query(models.Review)
        .filter(models.Review.listing_id == listing_id)
        .order_by(models.Review.id.desc())
        .all()
    )

# Wishlists
def toggle_wishlist(db: Session, user_id: int, listing_id: int):
    existing = (
        db.query(models.Wishlist)
        .filter(models.Wishlist.user_id == user_id, models.Wishlist.listing_id == listing_id)
        .first()
    )
    if existing:
        db.delete(existing)
        db.commit()
        return {"saved": False}
    else:
        new_item = models.Wishlist(user_id=user_id, listing_id=listing_id)
        db.add(new_item)
        db.commit()
        return {"saved": True}

def get_user_wishlist(db: Session, user_id: int):
    return (
        db.query(models.Wishlist)
        .filter(models.Wishlist.user_id == user_id)
        .order_by(models.Wishlist.id.desc())
        .all()
    )
