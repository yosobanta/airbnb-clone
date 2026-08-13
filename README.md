# Airbnb Web App Clone - Fullstack Assignment

A pixel-perfect, feature-rich fullstack clone of the Airbnb web application built with **Next.js (TypeScript)**, **Tailwind CSS**, **Python FastAPI**, and **SQLite**.

---

## 🌟 Features Implemented

### 1. 🏡 Home & Explore View
- **Category Filter Tabs**: Horizontal scrollable categories (`Beachfront`, `Cabins`, `Mansions`, `Icons`, `Countryside`, `Trending`, `Luxe`, `Tropical`, etc.) with active indicators.
- **Search Bar**: Quick pill search bar expanding into destination search, date selection, and guest count selector.
- **Filter Modal**: Price range filters, property types, bedroom count, and amenity checkboxes.
- **Listing Cards**: High-res photo carousel with swipe controls, star ratings, location, wishlist toggle, and nightly prices.
- **Interactive Map View**: Dynamic Leaflet map integration displaying real-time price markers (`$850`) that open property preview popups when clicked.

### 2. 📖 Listing Details Page (`/listings/[id]`)
- **Airbnb Photo Gallery**: 5-photo grid (hero image on left + 4 smaller images on right) with a full Lightbox Viewer modal ("Show all photos").
- **Host Information**: Superhost status badge, co-hosts, hosting experience, and guest capacity specs.
- **Availability Calendar & Booking Widget**:
  - Live check-in/out date range picker with automatic night calculation (`$X x Y nights`).
  - Automatic calculation of cleaning fee, service fee, and total before taxes.
  - Live backend date availability check to ensure no overlapping reservations.
- **Reviews & Ratings Breakdown**: 6 subcategory rating progress bars (Cleanliness, Accuracy, Communication, Location, Check-in, Value), review cards list, and an interactive **Write a Review** modal.

### 3. 💳 End-to-End Booking Workflow
- **Date Overlap Validation**: FastAPI backend checks requested dates against existing confirmed bookings.
- **Checkout Modal**: Trip summary, mocked payment methods (Credit Card, Apple Pay, PayPal), air cover protection badge, and instant confirmation.
- **My Trips (`/trips`)**: Displays upcoming and past bookings with option to view property or cancel reservation with instant DB updates.

### 4. 🔑 Host Experience & CRUD Dashboard (`/host`)
- **Host Analytics Dashboard**: Total listings, estimated monthly earnings, active bookings, and host rating.
- **Property Listing CRUD**:
  - **Create Listing (`/host/create`)**: Multi-field form for title, description, category, property type, city, country, map coordinates, prices, amenities, and Unsplash photo URLs.
  - **Edit Listing**: Full form pre-filled with listing data.
  - **Delete Listing**: Deletes listing from database with confirmation prompt.

### 5. ❤️ Favorites & Wishlist (`/wishlist`)
- Heart button on any listing card saves/removes the stay from user's wishlist with feedback toasts.

### 6. 👤 User Persona Switcher
- Header user menu allows switching between Guest mode (*Alex Rivera*) and Host modes (*Sarah Jenkins*, *Michael Chen*, *Elena Rostova*).

---

## 🛠️ Tech Stack & Architecture

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **ORM**: SQLAlchemy 2.0
- **Database**: SQLite (`airbnb.db`)
- **Validation**: Pydantic v2 schemas
- **Server**: Uvicorn ASGI server

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Airbnb design system tokens (`#FF385C`, `#222222`, `#F7F7F7`)
- **Icons**: Lucide React
- **Maps**: Leaflet & React Leaflet with custom CSS price markers

---

## 🗄️ Database Schema Design

```
+-----------------------------------------------------------------------+
|                                Users                                  |
+-----------------------------------------------------------------------+
| id (PK) | name | email | avatar_url | is_host | is_superhost | created|
+-----------------------------------------------------------------------+
                                   |
           +-----------------------+-----------------------+
           | 1:N                                           | 1:N
+--------------------+                           +---------------------+
|      Listings      |                           |      Bookings       |
+--------------------+                           +---------------------+
| id (PK)            | 1:N                       | id (PK)             |
| title              |-----------+               | listing_id (FK)     |
| description        |           |               | user_id (FK)        |
| category           |           |               | check_in            |
| property_type      |           |               | check_out           |
| location           |           |               | guests_count        |
| city, country      |           |               | total_price         |
| latitude, longitude|           |               | status              |
| price_per_night    |           |               | created_at          |
| cleaning_fee       |           |               +---------------------+
| service_fee        |           |
| max_guests, beds...|           | 1:N
| amenities (JSON)   |           +---------------+
| images (JSON)      |                           |
| host_id (FK)       |                           |
| rating, count      |                           v
+--------------------+                 +-------------------+
                                       |      Reviews      |
                                       +-------------------+
                                       | id (PK)           |
                                       | listing_id (FK)   |
                                       | user_id (FK)      |
                                       | rating, subratings|
                                       | comment           |
                                       +-------------------+
```

---

## 🚀 Setup & Execution Guide

### Prerequisites
- Python 3.10 or higher
- Node.js 18 or higher & npm

### 1. Backend Setup & Run

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Seed SQLite database with sample hosts, listings, reviews, and bookings
python app/seed.py

# Start FastAPI server on http://127.0.0.1:8000
python -m uvicorn app.main:app --port 8000 --reload
```

FastAPI interactive API documentation will be available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

### 2. Frontend Setup & Run

```bash
cd frontend

# Install dependencies
npm install

# Start Next.js development server on http://localhost:3000
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📡 API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/listings` | Fetch all listings with search, price, guest, category filters |
| `GET` | `/api/listings/{id}` | Get detailed property information |
| `POST` | `/api/listings` | Create a new property listing (Host) |
| `PUT` | `/api/listings/{id}` | Update listing details (Host) |
| `DELETE` | `/api/listings/{id}` | Delete property listing (Host) |
| `POST` | `/api/bookings/check-availability` | Validate date range against confirmed bookings |
| `POST` | `/api/bookings` | Create new stay reservation |
| `GET` | `/api/bookings/user/{user_id}` | Fetch user's booked trips |
| `POST` | `/api/bookings/{id}/cancel` | Cancel existing reservation |
| `GET` | `/api/reviews/listing/{id}` | Fetch listing reviews |
| `POST` | `/api/reviews` | Post a review and recalculate listing star rating |
| `POST` | `/api/wishlists/toggle` | Save/Unsave property to wishlist |
| `GET` | `/api/wishlists/user/{user_id}` | Get user saved wishlist items |
