'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { fetchUserWishlist, toggleWishlist as apiToggleWishlist } from '@/lib/api';

export interface Currency {
  code: string;
  symbol: string;
  name: string;
}

interface UserContextType {
  currentUser: User;
  isHostMode: boolean;
  setIsHostMode: (isHost: boolean) => void;
  wishlistIds: Set<number>;
  toggleFavorite: (listingId: number) => Promise<boolean>;
  switchUser: (userId: number) => void;
  availableUsers: User[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  isGlobeModalOpen: boolean;
  setIsGlobeModalOpen: (open: boolean) => void;
  globeModalTab: 'language' | 'currency';
  setGlobeModalTab: (tab: 'language' | 'currency') => void;
  openGlobeModal: (tab?: 'language' | 'currency') => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
  selectedCurrency: Currency;
  setSelectedCurrency: (curr: Currency) => void;
  autoTranslate: boolean;
  setAutoTranslate: (translate: boolean) => void;
}

const DEFAULT_GUEST: User = {
  id: 4,
  name: "Alex Rivera",
  email: "alex.guest@example.com",
  avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
  is_host: false,
  is_superhost: false,
  created_at: new Date().toISOString(),
};

const DEFAULT_HOST: User = {
  id: 1,
  name: "Sarah Jenkins",
  email: "sarah.j@example.com",
  avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
  is_host: true,
  is_superhost: true,
  created_at: new Date().toISOString(),
};

const AVAILABLE_USERS: User[] = [
  DEFAULT_GUEST,
  DEFAULT_HOST,
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.c@example.com",
    avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    is_host: true,
    is_superhost: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Elena Rostova",
    email: "elena.r@example.com",
    avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    is_host: true,
    is_superhost: false,
    created_at: new Date().toISOString(),
  }
];

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [isHostMode, setIsHostModeState] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(DEFAULT_GUEST);
  const [wishlistIds, setWishlistIds] = useState<Set<number>>(new Set());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Globe Modal & Language/Currency State
  const [isGlobeModalOpen, setIsGlobeModalOpen] = useState(false);
  const [globeModalTab, setGlobeModalTab] = useState<'language' | 'currency'>('language');
  const [selectedLanguage, setSelectedLanguage] = useState('English (India)');
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>({
    code: 'INR',
    symbol: '₹',
    name: 'Indian Rupee',
  });
  const [autoTranslate, setAutoTranslate] = useState(true);

  const openGlobeModal = (tab: 'language' | 'currency' = 'language') => {
    setGlobeModalTab(tab);
    setIsGlobeModalOpen(true);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const setIsHostMode = (isHost: boolean) => {
    setIsHostModeState(isHost);
    if (isHost && !currentUser.is_host) {
      setCurrentUser(DEFAULT_HOST);
      showToast("Switched to Host Mode (Sarah Jenkins)");
    } else if (!isHost && currentUser.is_host) {
      setCurrentUser(DEFAULT_GUEST);
      showToast("Switched to Guest Mode (Alex Rivera)");
    }
  };

  const switchUser = (userId: number) => {
    const found = AVAILABLE_USERS.find(u => u.id === userId);
    if (found) {
      setCurrentUser(found);
      setIsHostModeState(found.is_host);
      showToast(`Switched user to ${found.name}`);
    }
  };

  const loadWishlist = async () => {
    try {
      const wishlists = await fetchUserWishlist(currentUser.id);
      const ids = new Set(wishlists.map(w => w.listing_id));
      setWishlistIds(ids);
    } catch (e) {
      console.error("Failed to load user wishlist", e);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, [currentUser.id]);

  const toggleFavorite = async (listingId: number): Promise<boolean> => {
    try {
      const res = await apiToggleWishlist(currentUser.id, listingId);
      const newSet = new Set(wishlistIds);
      if (res.saved) {
        newSet.add(listingId);
        showToast("Saved to Wishlist!");
      } else {
        newSet.delete(listingId);
        showToast("Removed from Wishlist");
      }
      setWishlistIds(newSet);
      return res.saved;
    } catch (e) {
      console.error(e);
      showToast("Error updating wishlist");
      return false;
    }
  };

  return (
    <UserContext.Provider
      value={{
        currentUser,
        isHostMode,
        setIsHostMode,
        wishlistIds,
        toggleFavorite,
        switchUser,
        availableUsers: AVAILABLE_USERS,
        toastMessage,
        showToast,
        isGlobeModalOpen,
        setIsGlobeModalOpen,
        globeModalTab,
        setGlobeModalTab,
        openGlobeModal,
        selectedLanguage,
        setSelectedLanguage,
        selectedCurrency,
        setSelectedCurrency,
        autoTranslate,
        setAutoTranslate,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
}
