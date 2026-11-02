import React from 'react';
import { useLogo, LogoVariant } from '../../context/LogoContext';

interface LatrightLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
  hideText?: boolean;
  variant?: LogoVariant;
}

export const LatrightLogo: React.FC<LatrightLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
  hideText = false,
  variant,
}) => {
  const context = useLogo();
  const activeVariant: LogoVariant = variant || context.logoVariant || 'original';

  const originalDimensions = {
    sm: 'h-8 w-auto min-w-[22px]',
    md: 'h-11 w-auto min-w-[30px]',
    lg: 'h-15 w-auto min-w-[40px]',
  };

  const vectorDimensions = {
    sm: 'w-7 h-8',
    md: 'w-10 h-11',
    lg: 'w-13 h-15',
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3.5 ${className}`}>
      {/* Dynamic Emblem Switcher: Original vs Geometric */}
      {activeVariant === 'original' ? (
        /* Original authentic helical ribbon logo image */
        <img
          src="/assets/aistudio/image_13659d8e.png"
          alt="Latright Investment Nig. Ltd Original Logo"
          className={`${originalDimensions[size]} object-contain shrink-0 drop-shadow-xs select-none`}
          loading="eager"
          crossOrigin="anonymous"
        />
      ) : (
        /* Geometric vector origami emblem */
        <svg
          className={`${vectorDimensions[size]} shrink-0 drop-shadow-xs select-none`}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left red angled chevron */}
          <polygon points="12,18 36,6 36,36 12,48" fill="#E11D48" />
          <polygon points="12,52 36,40 36,92 12,80" fill="#BE123C" />
          
          {/* Upper cyan/blue facet */}
          <polygon points="40,24 74,10 88,24 54,38" fill="#0284C7" />
          <polygon points="54,38 88,24 78,54 44,48" fill="#0EA5E9" />
          
          {/* Vibrant yellow & orange dynamic wing facets */}
          <polygon points="44,52 78,56 86,76 52,68" fill="#F59E0B" />
          <polygon points="52,68 86,76 68,96 38,82" fill="#E11D48" />
        </svg>
      )}

      {!hideText && (
        <div className="flex flex-col justify-center">
          <span className="font-black tracking-tight text-[#c81e1e] leading-none text-base sm:text-lg md:text-xl font-sans uppercase">
            LATRIGHT INVESTMENT NIG. LIMITED
          </span>
          {showSubtitle && (
            <span className="text-[11px] font-extrabold tracking-widest text-slate-700 mt-1 uppercase font-mono">
              RC : 403416
            </span>
          )}
        </div>
      )}
    </div>
  );
};
