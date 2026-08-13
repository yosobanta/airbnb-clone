'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Listing } from '@/types';
import { useUser } from '@/context/UserContext';

interface MapViewProps {
  listings: Listing[];
}

export default function MapView({ listings }: MapViewProps) {
  const { selectedCurrency } = useUser();
  const [isClient, setIsClient] = useState(false);
  const [leafletModules, setLeafletModules] = useState<any>(null);

  useEffect(() => {
    setIsClient(true);
    Promise.all([
      import('react-leaflet'),
      import('leaflet')
    ]).then(([reactLeaflet, L]) => {
      setLeafletModules({ ...reactLeaflet, L: L.default || L });
    });
  }, []);

  const getFormattedPrice = (priceInUSD: number) => {
    const code = selectedCurrency?.code || 'USD';
    const symbol = selectedCurrency?.symbol || '$';
    let rate = 1;
    if (code === 'INR') rate = 83;
    else if (code === 'EUR') rate = 0.92;
    else if (code === 'GBP') rate = 0.79;
    else if (code === 'CAD') rate = 1.36;
    else if (code === 'AUD') rate = 1.52;
    else if (code === 'JPY') rate = 150;
    else if (code === 'SGD') rate = 1.35;
    else if (code === 'AED') rate = 3.67;
    else if (code === 'CHF') rate = 0.88;

    const amount = Math.round(priceInUSD * rate);
    return `${symbol}${amount.toLocaleString()}`;
  };

  if (!isClient || !leafletModules) {
    return (
      <div className="w-full h-full min-h-[400px] bg-gray-100 rounded-3xl flex items-center justify-center text-gray-500 font-medium">
        Loading interactive map...
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup } = leafletModules;
  const { L } = leafletModules;

  // Default center (Malibu / US or average of listings)
  const defaultLat = listings.length > 0 ? listings[0].latitude : 34.0259;
  const defaultLng = listings.length > 0 ? listings[0].longitude : -118.7798;

  const createPriceIcon = (price: number) => {
    const priceStr = getFormattedPrice(price);
    return L.divIcon({
      className: 'custom-map-marker',
      html: `<div style="background-color: white; color: #222222; font-weight: 700; font-size: 13px; padding: 6px 12px; border-radius: 20px; box-shadow: 0 3px 12px rgba(0,0,0,0.25); border: 1px solid #dddddd; white-space: nowrap; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.1)'; this.style.backgroundColor='#222222'; this.style.color='white';" onmouseout="this.style.transform='scale(1)'; this.style.backgroundColor='white'; this.style.color='#222222';">${priceStr}</div>`,
      iconSize: [60, 30],
      iconAnchor: [30, 15],
    });
  };

  return (
    <div className="w-full h-full min-h-[500px] rounded-3xl overflow-hidden shadow-md border border-gray-200 relative z-10">
      <MapContainer
        center={[defaultLat, defaultLng]}
        zoom={3}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {listings.map((listing) => (
          <Marker
            key={listing.id}
            position={[listing.latitude, listing.longitude]}
            icon={createPriceIcon(listing.price_per_night)}
          >
            <Popup className="custom-leaflet-popup">
              <div className="w-48 overflow-hidden rounded-xl bg-white shadow-lg">
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="w-full h-28 object-cover"
                />
                <div className="p-2.5">
                  <p className="text-xs font-bold text-airbnb-black truncate">{listing.city}, {listing.country}</p>
                  <p className="text-[11px] text-gray-500 truncate">{listing.title}</p>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-xs font-bold text-airbnb-black">{getFormattedPrice(listing.price_per_night)}</span>
                    <span className="text-[10px] text-gray-500">night</span>
                  </div>
                  <Link
                    href={`/listings/${listing.id}`}
                    className="mt-2 block w-full text-center bg-airbnb-red text-white text-xs font-bold py-1.5 rounded-lg hover:bg-airbnb-darkRed transition"
                  >
                    View Listing
                  </Link>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
