import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div 
      id="language-switcher-container" 
      className="inline-flex items-center p-0.5 bg-white/10 backdrop-blur-xs rounded-full border border-white/15"
    >
      <button
        id="lang-btn-en"
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 cursor-pointer ${
          language === 'en'
            ? 'bg-white text-[#0F4C81] shadow-sm scale-100'
            : 'text-blue-100 hover:text-white hover:bg-white/5'
        }`}
      >
        English
      </button>
      <button
        id="lang-btn-hi"
        type="button"
        onClick={() => setLanguage('hi')}
        className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 cursor-pointer font-sans ${
          language === 'hi'
            ? 'bg-white text-[#0F4C81] shadow-sm scale-100'
            : 'text-blue-100 hover:text-white hover:bg-white/5'
        }`}
      >
        हिन्दी
      </button>
      <button
        id="lang-btn-ta"
        type="button"
        onClick={() => setLanguage('ta')}
        className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 cursor-pointer font-sans ${
          language === 'ta'
            ? 'bg-white text-[#0F4C81] shadow-sm scale-100'
            : 'text-blue-100 hover:text-white hover:bg-white/5'
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
}
