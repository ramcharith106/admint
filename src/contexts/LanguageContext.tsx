import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Translation, getTranslation } from '../utils/translations';

interface LanguageContextType {
  selectedLanguage: string;
  setSelectedLanguage: (language: string) => void;
  t: Translation;
  languages: Array<{
    id: string;
    name: string;
    flag: string;
    nativeName: string;
  }>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const languages = [
  { id: 'hindi', name: 'Hindi', flag: '🇮🇳', nativeName: 'हिंदी' },
  { id: 'telugu', name: 'Telugu', flag: '🇮🇳', nativeName: 'తెలుగు' },
  { id: 'english', name: 'English', flag: '🇬🇧', nativeName: 'English' }
];

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [selectedLanguage, setSelectedLanguageState] = useState('hindi');

  // Load saved language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('admint-language');
    if (savedLanguage && languages.find(lang => lang.id === savedLanguage)) {
      setSelectedLanguageState(savedLanguage);
    }
  }, []);

  // Save language to localStorage when it changes
  const setSelectedLanguage = (language: string) => {
    setSelectedLanguageState(language);
    localStorage.setItem('admint-language', language);
  };

  const t = getTranslation(selectedLanguage);

  const value: LanguageContextType = {
    selectedLanguage,
    setSelectedLanguage,
    t,
    languages
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};