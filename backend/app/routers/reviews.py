from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import crud, schemas

router = APIRouter(prefix="/api/reviews", tags=["Reviews"])

@router.post("", response_model=schemas.ReviewResponse)
def create_review(review: schemas.ReviewCreate, db: Session = Depends(get_db)):
    return crud.create_review(db, review)

@router.get("/listing/{listing_id}", response_model=List[schemas.ReviewResponse])
def read_listing_reviews(listing_id: int, db: Session = Depends(get_db)):
    return crud.get_listing_reviews(db, listing_id)
