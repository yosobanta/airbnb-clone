from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import crud, schemas

router = APIRouter(prefix="/api/bookings", tags=["Bookings"])

@router.post("/check-availability", response_model=schemas.AvailabilityCheckResponse)
def check_availability(req: schemas.AvailabilityCheckRequest, db: Session = Depends(get_db)):
    is_avail = crud.check_availability(db, req.listing_id, req.check_in, req.check_out)
    if is_avail:
        return {"available": True, "message": "Dates are available!"}
    else:
        return {"available": False, "message": "Selected dates are already booked."}

@router.post("", response_model=schemas.BookingResponse)
def create_booking(booking: schemas.BookingCreate, db: Session = Depends(get_db)):
    try:
        return crud.create_booking(db, booking)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/user/{user_id}", response_model=List[schemas.BookingResponse])
def read_user_bookings(user_id: int, db: Session = Depends(get_db)):
    return crud.get_user_bookings(db, user_id)

@router.get("/listing/{listing_id}", response_model=List[schemas.BookingResponse])
def read_listing_bookings(listing_id: int, db: Session = Depends(get_db)):
    return crud.get_listing_bookings(db, listing_id)

@router.post("/{booking_id}/cancel", response_model=schemas.BookingResponse)
def cancel_booking(booking_id: int, user_id: int, db: Session = Depends(get_db)):
    cancelled = crud.cancel_booking(db, booking_id, user_id)
    if not cancelled:
        raise HTTPException(status_code=404, detail="Booking not found or user unauthorized")
    return cancelled
