import React, { createContext, useContext, useState, useEffect } from 'react';

export type LogoVariant = 'original' | 'geometric';

interface LogoContextType {
  logoVariant: LogoVariant;
  setLogoVariant: (variant: LogoVariant) => void;
  toggleLogoVariant: () => void;
}

const LogoContext = createContext<LogoContextType>({
  logoVariant: 'original',
  setLogoVariant: () => {},
  toggleLogoVariant: () => {},
});

export const LogoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [logoVariant, setLogoVariantState] = useState<LogoVariant>(() => {
    try {
      const saved = localStorage.getItem('petro_logo_variant');
      return (saved === 'geometric' ? 'geometric' : 'original') as LogoVariant;
    } catch {
      return 'original';
    }
  });

  const setLogoVariant = (variant: LogoVariant) => {
    setLogoVariantState(variant);
    try {
      localStorage.setItem('petro_logo_variant', variant);
    } catch (e) {
      console.error(e);
    }
  };

  const toggleLogoVariant = () => {
    setLogoVariant(logoVariant === 'original' ? 'geometric' : 'original');
  };

  useEffect(() => {
    try {
      localStorage.setItem('petro_logo_variant', logoVariant);
    } catch (e) {
      console.error(e);
    }
  }, [logoVariant]);

  return (
    <LogoContext.Provider value={{ logoVariant, setLogoVariant, toggleLogoVariant }}>
      {children}
    </LogoContext.Provider>
  );
};

export const useLogo = () => useContext(LogoContext);
