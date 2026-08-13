'use client';

import React from 'react';
import { X, Check, Globe } from 'lucide-react';
import { useUser } from '@/context/UserContext';

const SUGGESTED_LANGUAGES = [
  { id: 'en-uk', name: 'English', region: 'United Kingdom' },
  { id: 'en-us', name: 'English', region: 'United States' },
  { id: 'hi-in', name: 'हिन्दी', region: 'भारत' },
  { id: 'kn-in', name: 'ಕನ್ನಡ', region: 'ಭಾರತ' },
  { id: 'mr-in', name: 'मराठी', region: 'भारत' },
];

const ALL_LANGUAGES = [
  { id: 'en-in', name: 'English', region: 'India' },
  { id: 'az-az', name: 'Azərbaycan dili', region: 'Azərbaycan' },
  { id: 'id-id', name: 'Bahasa Indonesia', region: 'Indonesia' },
  { id: 'bs-ba', name: 'Bosanski', region: 'Bosna i Hercegovina' },
  { id: 'ca-es', name: 'Català', region: 'Espanya' },
  { id: 'cs-cz', name: 'Čeština', region: 'Česká republika' },
  { id: 'cnr-me', name: 'Crnogorski', region: 'Crna Gora' },
  { id: 'da-dk', name: 'Dansk', region: 'Danmark' },
  { id: 'de-de', name: 'Deutsch', region: 'Deutschland' },
  { id: 'de-at', name: 'Deutsch', region: 'Österreich' },
  { id: 'es-es', name: 'Español', region: 'España' },
  { id: 'fr-fr', name: 'Français', region: 'France' },
  { id: 'it-it', name: 'Italiano', region: 'Italia' },
  { id: 'ja-jp', name: '日本語', region: '日本' },
  { id: 'nl-nl', name: 'Nederlands', region: 'Nederland' },
  { id: 'pt-br', name: 'Português', region: 'Brasil' },
  { id: 'tr-tr', name: 'Türkçe', region: 'Türkiye' },
];

const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'USD', symbol: '$', name: 'United States Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'AED', symbol: 'AED', name: 'United Arab Emirates Dirham' },
  { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc' },
];

export default function GlobeModal() {
  const {
    isGlobeModalOpen,
    setIsGlobeModalOpen,
    globeModalTab,
    setGlobeModalTab,
    selectedLanguage,
    setSelectedLanguage,
    selectedCurrency,
    setSelectedCurrency,
    autoTranslate,
    setAutoTranslate,
    showToast,
  } = useUser();

  if (!isGlobeModalOpen) return null;

  const handleSelectLanguage = (langObj: { name: string; region: string }) => {
    const full = `${langObj.name} (${langObj.region})`;
    setSelectedLanguage(full);
    showToast(`Language updated to ${full}`);
    setIsGlobeModalOpen(false);
  };

  const handleSelectCurrency = (currObj: { code: string; symbol: string; name: string }) => {
    setSelectedCurrency(currObj);
    showToast(`Currency updated to ${currObj.code} (${currObj.symbol})`);
    setIsGlobeModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-modal overflow-hidden flex flex-col max-h-[85vh] relative">
        {/* Close Button */}
        <button
          onClick={() => setIsGlobeModalOpen(false)}
          className="absolute top-5 left-5 p-2 hover:bg-gray-100 rounded-full transition z-10 text-gray-700"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tab Headers */}
        <div className="flex items-center gap-8 px-16 pt-5 pb-3 border-b border-gray-200">
          <button
            onClick={() => setGlobeModalTab('language')}
            className={`text-sm font-semibold pb-2 border-b-2 transition ${
              globeModalTab === 'language'
                ? 'border-black text-black font-bold'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            Language and region
          </button>
          <button
            onClick={() => setGlobeModalTab('currency')}
            className={`text-sm font-semibold pb-2 border-b-2 transition ${
              globeModalTab === 'currency'
                ? 'border-black text-black font-bold'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            Currency
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-8 overflow-y-auto flex-1 space-y-8">
          {globeModalTab === 'language' ? (
            <>
              {/* Automatic Translation Toggle Box */}
              <div className="bg-gray-50 rounded-2xl p-5 flex items-center justify-between border border-gray-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-airbnb-black">Translation</span>
                    <Globe className="w-4 h-4 text-gray-600" />
                  </div>
                  <p className="text-xs text-gray-500">
                    Automatically translate descriptions and reviews to English.
                  </p>
                </div>
                <button
                  onClick={() => setAutoTranslate(!autoTranslate)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors duration-200 flex items-center ${
                    autoTranslate ? 'bg-airbnb-black justify-end' : 'bg-gray-300 justify-start'
                  }`}
                >
                  <div className="w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center">
                    {autoTranslate && <Check className="w-3 h-3 text-airbnb-black stroke-[3]" />}
                  </div>
                </button>
              </div>

              {/* Suggested languages */}
              <div>
                <h3 className="text-base font-bold text-airbnb-black mb-4">
                  Suggested languages and regions
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {SUGGESTED_LANGUAGES.map((lang) => {
                    const isSelected = selectedLanguage.includes(lang.name) && selectedLanguage.includes(lang.region);
                    return (
                      <button
                        key={lang.id}
                        onClick={() => handleSelectLanguage(lang)}
                        className={`p-3 text-left rounded-xl border transition flex flex-col justify-center ${
                          isSelected ? 'border-2 border-black bg-gray-50' : 'border-transparent hover:bg-gray-100'
                        }`}
                      >
                        <span className="text-xs font-semibold text-airbnb-black">{lang.name}</span>
                        <span className="text-xs text-gray-500 font-light">{lang.region}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Choose a language and region */}
              <div>
                <h3 className="text-base font-bold text-airbnb-black mb-4">
                  Choose a language and region
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {ALL_LANGUAGES.map((lang) => {
                    const isSelected = selectedLanguage.includes(lang.name) && selectedLanguage.includes(lang.region);
                    return (
                      <button
                        key={lang.id}
                        onClick={() => handleSelectLanguage(lang)}
                        className={`p-3 text-left rounded-xl border transition flex flex-col justify-center ${
                          isSelected
                            ? 'border-2 border-black bg-gray-50'
                            : 'border-transparent hover:bg-gray-100'
                        }`}
                      >
                        <span className="text-xs font-semibold text-airbnb-black">{lang.name}</span>
                        <span className="text-xs text-gray-500 font-light">{lang.region}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            /* Currency Tab */
            <div>
              <h3 className="text-base font-bold text-airbnb-black mb-4">Choose a currency</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {CURRENCIES.map((curr) => {
                  const isSelected = selectedCurrency.code === curr.code;
                  return (
                    <button
                      key={curr.code}
                      onClick={() => handleSelectCurrency(curr)}
                      className={`p-3 text-left rounded-xl border transition flex flex-col justify-center ${
                        isSelected
                          ? 'border-2 border-black bg-gray-50'
                          : 'border-transparent hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-xs font-semibold text-airbnb-black">
                        {curr.name}
                      </span>
                      <span className="text-xs text-gray-500 font-light">
                        {curr.code} – {curr.symbol}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
