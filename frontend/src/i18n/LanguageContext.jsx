import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import viDict from '../locales/vi.json';
import enDict from '../locales/en.json';
import deDict from '../locales/de.json';

export const SUPPORTED_LANGUAGES = [
  { code: 'vi', shortCode: 'VI', label: 'Tiếng Việt', locale: 'vi-VN' },
  { code: 'en', shortCode: 'EN', label: 'English', locale: 'en-US' },
  { code: 'de', shortCode: 'DE', label: 'Deutsch', locale: 'de-DE' },
];

export const UI_LANGUAGE_STORAGE_KEY = 'wb_ui_lang';

const DICTIONARIES = {
  vi: viDict,
  en: enDict,
  de: deDict,
};

function readInitialLanguage() {
  if (typeof window === 'undefined') return 'vi';
  try {
    const saved = window.localStorage.getItem(UI_LANGUAGE_STORAGE_KEY);
    if (saved && DICTIONARIES[saved]) return saved;
  } catch {}
  return 'vi';
}

function getNestedValue(obj, keyPath) {
  if (!obj || !keyPath) return undefined;
  const parts = String(keyPath).split('.');
  let cur = obj;
  for (const part of parts) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[part];
  }
  return cur;
}

function interpolate(template, params) {
  if (typeof template !== 'string' || !params) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    params[key] !== undefined && params[key] !== null ? String(params[key]) : match
  );
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLanguage);

  const setLang = useCallback((nextCode) => {
    if (!DICTIONARIES[nextCode]) return;
    setLangState(nextCode);
    try {
      window.localStorage.setItem(UI_LANGUAGE_STORAGE_KEY, nextCode);
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const activeDict = DICTIONARIES[lang] || DICTIONARIES.vi;

  const t = useCallback(
    (keyPath, params = null) => {
      const val = getNestedValue(activeDict, keyPath);
      if (typeof val === 'string') {
        return interpolate(val, params);
      }
      const fallback = getNestedValue(DICTIONARIES.vi, keyPath);
      if (typeof fallback === 'string') {
        return interpolate(fallback, params);
      }
      return keyPath;
    },
    [activeDict]
  );

  const tCategory = useCallback(
    (categoryId, fallbackLabel = '') => {
      return (
        activeDict?.registry?.categories?.[categoryId] ||
        DICTIONARIES.vi?.registry?.categories?.[categoryId] ||
        fallbackLabel ||
        categoryId
      );
    },
    [activeDict]
  );

  const tBlock = useCallback(
    (blockType, fallback = null) => {
      const entry = activeDict?.registry?.blocks?.[blockType];
      if (entry) return entry;
      const viEntry = DICTIONARIES.vi?.registry?.blocks?.[blockType];
      if (viEntry) return viEntry;
      return {
        label: fallback?.label || blockType,
        variantCode: fallback?.variantCode || fallback?.label || blockType,
      };
    },
    [activeDict]
  );

  const tSchemaText = useCallback(
    (rawText) => {
      if (!rawText || typeof rawText !== 'string') return rawText || '';
      if (lang === 'vi') return rawText;
      return activeDict?.registry?.inspectorLabels?.[rawText] || rawText;
    },
    [activeDict, lang]
  );

  const formatDateTime = useCallback(
    (isoStr) => {
      if (!isoStr) return t('common.justUpdated');
      const date = new Date(isoStr);
      if (Number.isNaN(date.getTime())) return t('common.justUpdated');
      const localeCode = activeDict?.meta?.locale || 'vi-VN';
      return date.toLocaleString(localeCode, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    },
    [activeDict, t]
  );

  const contextValue = useMemo(
    () => ({
      lang,
      setLang,
      t,
      tCategory,
      tBlock,
      tSchemaText,
      formatDateTime,
      languages: SUPPORTED_LANGUAGES,
    }),
    [lang, setLang, t, tCategory, tBlock, tSchemaText, formatDateTime]
  );

  return <LanguageContext.Provider value={contextValue}>{children}</LanguageContext.Provider>;
}

export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return ctx;
}
