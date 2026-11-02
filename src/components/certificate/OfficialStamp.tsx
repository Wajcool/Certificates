import React from 'react';

interface OfficialStampProps {
  className?: string;
  size?: number;
}

export const OfficialStamp: React.FC<OfficialStampProps> = ({
  className = '',
  size = 140,
}) => {
  return (
    <div
      className={`relative select-none pointer-events-none flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="w-full h-full transform -rotate-6 opacity-90 drop-shadow-sm"
      >
        <defs>
          <path
            id="stampCircleTop"
            d="M 28 100 A 72 72 0 1 1 172 100"
            fill="none"
          />
          <path
            id="stampCircleBottom"
            d="M 172 100 A 72 72 0 0 1 28 100"
            fill="none"
          />
        </defs>

        {/* Outer Ring */}
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="#C59B27"
          strokeWidth="3.5"
          strokeDasharray="4 2"
        />
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="#FFFDF7"
          stroke="#B45309"
          strokeWidth="2.5"
        />
        <circle
          cx="100"
          cy="100"
          r="62"
          fill="none"
          stroke="#B45309"
          strokeWidth="1.5"
        />

        {/* Circular text */}
        <text
          fill="#92400E"
          fontSize="11.5"
          fontWeight="bold"
          letterSpacing="2.5"
          fontFamily="sans-serif"
        >
          <textPath href="#stampCircleTop" startOffset="50%" textAnchor="middle">
            LATRIGHT INVESTMENT
          </textPath>
        </text>

        <text
          fill="#92400E"
          fontSize="11.5"
          fontWeight="bold"
          letterSpacing="2.5"
          fontFamily="sans-serif"
        >
          <textPath href="#stampCircleBottom" startOffset="50%" textAnchor="middle">
            NIGERIA LIMITED
          </textPath>
        </text>

        {/* Center bullseye & star */}
        <circle
          cx="100"
          cy="100"
          r="26"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="2"
        />
        <circle
          cx="100"
          cy="100"
          r="16"
          fill="none"
          stroke="#B45309"
          strokeWidth="1"
        />
        <circle
          cx="100"
          cy="100"
          r="6"
          fill="#B45309"
        />

        {/* Stylized digital signature swoop across center */}
        <path
          d="M 65 110 Q 80 85 95 105 T 125 90 T 145 115"
          fill="none"
          stroke="#1E3A8A"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="opacity-80"
        />
      </svg>
    </div>
  );
};

export const GoldRosetteSeal: React.FC<{ size?: number; className?: string }> = ({
  size = 140,
  className = '',
}) => {
  return (
    <div
      className={`relative flex flex-col items-center select-none pointer-events-none ${className}`}
      style={{ width: size, height: size + 40 }}
    >
      {/* Hanging Ribbons */}
      <div className="absolute top-[80px] flex justify-center gap-2 w-full z-0">
        <div
          className="w-8 h-20 bg-blue-900 shadow-md transform -rotate-12 origin-top"
          style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 82%, 0% 100%)',
          }}
        />
        <div
          className="w-8 h-20 bg-blue-950 shadow-md transform rotate-12 origin-top"
          style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 82%, 0% 100%)',
          }}
        />
      </div>

      {/* Gold Rosette Disc */}
      <div className="relative z-10">
        <svg width={size} height={size} viewBox="0 0 160 160">
          <defs>
            <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="45%" stopColor="#FBBF24" />
              <stop offset="70%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
            <path
              id="sealTopText"
              d="M 30 80 A 50 50 0 1 1 130 80"
              fill="none"
            />
            <path
              id="sealBottomText"
              d="M 130 80 A 50 50 0 0 1 30 80"
              fill="none"
            />
          </defs>

          {/* Serrated Starburst Badge */}
          <circle
            cx="80"
            cy="80"
            r="74"
            fill="url(#goldGrad)"
            stroke="#78350F"
            strokeWidth="2"
            strokeDasharray="6 3"
          />
          <circle
            cx="80"
            cy="80"
            r="66"
            fill="#FDE68A"
            stroke="#D97706"
            strokeWidth="1.5"
          />
          <circle
            cx="80"
            cy="80"
            r="54"
            fill="#FEF3C7"
            stroke="#92400E"
            strokeWidth="2"
          />

          {/* Text inside seal */}
          <text
            fill="#78350F"
            fontSize="9"
            fontWeight="bold"
            letterSpacing="2.5"
            fontFamily="sans-serif"
          >
            <textPath href="#sealTopText" startOffset="50%" textAnchor="middle">
              CERTIFICATE OF
            </textPath>
          </text>
          <text
            fill="#78350F"
            fontSize="9"
            fontWeight="bold"
            letterSpacing="3"
            fontFamily="sans-serif"
          >
            <textPath href="#sealBottomText" startOffset="50%" textAnchor="middle">
              TRAINING
            </textPath>
          </text>

          {/* Center Stars */}
          <polygon
            points="80,68 83,76 92,76 85,82 88,90 80,85 72,90 75,82 68,76 77,76"
            fill="#92400E"
          />
        </svg>
      </div>
    </div>
  );
};
