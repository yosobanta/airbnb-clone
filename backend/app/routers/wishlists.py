from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import crud, schemas

router = APIRouter(prefix="/api/wishlists", tags=["Wishlists"])

@router.post("/toggle")
def toggle_wishlist(payload: schemas.WishlistToggle, db: Session = Depends(get_db)):
    return crud.toggle_wishlist(db, payload.user_id, payload.listing_id)

@router.get("/user/{user_id}", response_model=List[schemas.WishlistResponse])
def get_user_wishlist(user_id: int, db: Session = Depends(get_db)):
    return crud.get_user_wishlist(db, user_id)
