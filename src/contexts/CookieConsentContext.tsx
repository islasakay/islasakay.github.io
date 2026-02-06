import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

interface CookieConsentContextType {
  hasConsent: boolean;
  showBanner: boolean;
  acceptCookies: () => void;
  declineCookies: () => void;
}

const COOKIE_CONSENT_KEY = 'isla-sakay-cookie-consent';

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasConsent, setHasConsent] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  // Load saved consent on mount
  useEffect(() => {
    const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (savedConsent === 'accepted' || savedConsent === 'declined') {
      setHasConsent(savedConsent === 'accepted');
      setShowBanner(false);
    } else {
      // No saved consent, show banner
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = useCallback(() => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    setHasConsent(true);
    setShowBanner(false);
  }, []);

  const declineCookies = useCallback(() => {
    localStorage.setItem(COOKIE_CONSENT_KEY, 'declined');
    setHasConsent(false);
    setShowBanner(false);
  }, []);

  return (
    <CookieConsentContext.Provider
      value={{
        hasConsent,
        showBanner,
        acceptCookies,
        declineCookies,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

export const useCookieConsent = () => {
  const context = useContext(CookieConsentContext);
  if (context === undefined) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider');
  }
  return context;
};
