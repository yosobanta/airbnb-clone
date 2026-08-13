import './globals.css';
import React from 'react';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { UserProvider } from '@/context/UserContext';
import { SearchProvider } from '@/context/SearchContext';
import Navbar from '@/components/Navbar';
import SearchModal from '@/components/SearchModal';
import FilterModal from '@/components/FilterModal';
import GlobeModal from '@/components/GlobeModal';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';

const cerealFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-cereal',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Airbnb | Vacation Rentals, Cabins, Beach Houses & More',
  description: 'Find the perfect place to stay at an amazing price with Airbnb.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cerealFont.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className={`${cerealFont.className} min-h-screen flex flex-col bg-white text-airbnb-black antialiased font-sans`}>
        <UserProvider>
          <SearchProvider>
            <Navbar />
            <SearchModal />
            <FilterModal />
            <GlobeModal />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toast />
          </SearchProvider>
        </UserProvider>
      </body>
    </html>
  );
}

