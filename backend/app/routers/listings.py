from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from .. import crud, schemas

router = APIRouter(prefix="/api/listings", tags=["Listings"])

@router.get("", response_model=List[schemas.ListingResponse])
def read_listings(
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
    db: Session = Depends(get_db),
):
    return crud.get_listings(
        db,
        category=category,
        location=location,
        min_price=min_price,
        max_price=max_price,
        guests=guests,
        bedrooms=bedrooms,
        property_type=property_type,
        amenity=amenity,
        host_id=host_id,
        check_in=check_in,
        check_out=check_out,
    )

@router.get("/{listing_id}", response_model=schemas.ListingResponse)
def read_listing(listing_id: int, db: Session = Depends(get_db)):
    listing = crud.get_listing(db, listing_id)
    if not listing:
        raise HTTPException(status_code=404, detail="Listing not found")
    return listing

@router.post("", response_model=schemas.ListingResponse)
def create_listing(listing: schemas.ListingCreate, db: Session = Depends(get_db)):
    return crud.create_listing(db, listing)

@router.put("/{listing_id}", response_model=schemas.ListingResponse)
def update_listing(
    listing_id: int, listing_update: schemas.ListingUpdate, db: Session = Depends(get_db)
):
    updated = crud.update_listing(db, listing_id, listing_update)
    if not updated:
        raise HTTPException(status_code=404, detail="Listing not found")
    return updated

@router.delete("/{listing_id}")
def delete_listing(listing_id: int, db: Session = Depends(get_db)):
    success = crud.delete_listing(db, listing_id)
    if not success:
        raise HTTPException(status_code=404, detail="Listing not found")
    return {"message": "Listing deleted successfully"}
