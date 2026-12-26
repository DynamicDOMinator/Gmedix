"use client";

import React, { createContext, useContext } from "react";

const LanguageContext = createContext();

// The language comes from the address of the page (/ar, /de, /ru, or English at the root),
// so every language has its own URL that search engines can read.
export const LanguageProvider = ({ lang, t, articlePaths = [], children }) => (
  <LanguageContext.Provider value={{ lang, t, articlePaths, dir: lang === "ar" ? "rtl" : "ltr" }}>
    {children}
  </LanguageContext.Provider>
);

export const useLanguage = () => useContext(LanguageContext);
