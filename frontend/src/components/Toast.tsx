'use client';

import React from 'react';
import { useUser } from '@/context/UserContext';
import { CheckCircle, Info } from 'lucide-react';

export default function Toast() {
  const { toastMessage } = useUser();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-airbnb-black text-white px-5 py-3.5 rounded-xl shadow-modal transition-all animate-bounce">
      <CheckCircle className="w-5 h-5 text-airbnb-red" />
      <span className="text-sm font-medium">{toastMessage}</span>
    </div>
  );
}
