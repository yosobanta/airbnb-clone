from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base, SessionLocal
from .routers import users, listings, bookings, reviews, wishlists
from . import models
from .seed import seed_data

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Airbnb Clone API",
    description="Backend API for Airbnb web application clone built with FastAPI and SQLite",
    version="1.0.0",
)

@app.on_event("startup")
def auto_seed_on_startup():
    db = SessionLocal()
    try:
        if db.query(models.Listing).count() == 0:
            print("Auto-seeding database because 0 listings were found...")
            seed_data(drop=False)
    except Exception as e:
        print(f"Auto-seed warning: {e}")
    finally:
        db.close()

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow local frontend development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router)
app.include_router(listings.router)
app.include_router(bookings.router)
app.include_router(reviews.router)
app.include_router(wishlists.router)

@app.get("/")
def root():
    return {
        "message": "Welcome to Airbnb Clone API",
        "docs": "/docs",
        "version": "1.0.0"
    }
