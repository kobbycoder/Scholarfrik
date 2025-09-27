"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Language } from "@/types";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

interface LanguageOption {
  code: Language;
  name: string;
  flag: string;
}

const languages: LanguageOption[] = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
];

// Simple translations object - you can expand this later
const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.blog": "Blog",
    "auth.login": "Login",
    "auth.signup": "Sign Up",
    "language.english": "English",
    "language.french": "Français",
    "language.portuguese": "Português",
    // Add fallback for direct label usage
    home: "Home",
    about: "About",
    contact: "Contact",
    blog: "Blog",
  },
  fr: {
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "nav.blog": "Blog",
    "auth.login": "Connexion",
    "auth.signup": "S'inscrire",
    "language.english": "Anglais",
    "language.french": "Français",
    "language.portuguese": "Portugais",
    // Add fallback for direct label usage
    home: "Accueil",
    about: "À propos",
    contact: "Contact",
    blog: "Blog",
  },
  pt: {
    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.contact": "Contato",
    "nav.blog": "Blog",
    "auth.login": "Entrar",
    "auth.signup": "Cadastrar",
    "language.english": "Inglês",
    "language.french": "Francês",
    "language.portuguese": "Português",
    // Add fallback for direct label usage
    home: "Início",
    about: "Sobre",
    contact: "Contato",
    blog: "Blog",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  // Handle hydration
  useEffect(() => {
    setMounted(true);

    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem(
      "scholarfrik-language"
    ) as Language;
    if (savedLanguage && ["en", "fr", "pt"].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    } else {
      // Check browser language
      const browserLang = navigator.language.split("-")[0];
      if (["en", "fr", "pt"].includes(browserLang)) {
        setLanguage(browserLang as Language);
      }
    }
  }, []);

  // Save language preference to localStorage
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("scholarfrik-language", language);
  }, [language, mounted]);

  const t = (key: string): string => {
    return (
      translations[language][
        key as keyof (typeof translations)[typeof language]
      ] || key
    );
  };

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export { languages };
