"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { dictionary } from "./dictionary";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");

  // On mount, check if there's a saved language in localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("gravity_lang");
    if (savedLang && dictionary[savedLang]) {
      setLang(savedLang);
    }
  }, []);

  const changeLanguage = (newLang) => {
    if (dictionary[newLang]) {
      setLang(newLang);
      localStorage.setItem("gravity_lang", newLang);
    }
  };

  const t = dictionary[lang];

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
