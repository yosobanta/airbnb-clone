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
        count = db.query(models.Listing).count()
        if count == 0:
            print("Zero listings found in DB. Auto-seeding database now...")
            seed_data(drop=True)
            print("Database auto-seeding completed successfully!")
    except Exception as e:
        print(f"Auto-seed warning: {e}. Attempting forced seed...")
        try:
            seed_data(drop=True)
        except Exception as err:
            print(f"Forced seed error: {err}")
    finally:
        db.close()

@app.get("/api/seed")
def manual_seed():
    try:
        seed_data(drop=True)
        return {
            "status": "success",
            "message": "Database successfully seeded with 28 listings, users, reviews, and bookings!"
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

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
