import React from 'react';

interface NimbusSVGProps {
  color?: string;
  fabricColor?: string;
  isOpen?: boolean;
}

export default function NimbusSVG({ 
  color = "#D9D9D9", 
  fabricColor = "#B8B8B8", 
  isOpen = true 
}: NimbusSVGProps) {
  // Drop height based on isOpen state
  const drop = isOpen ? 600 : 150;

  return (
    <div className="w-full h-[500px] bg-brand-cement/20 rounded-[40px] overflow-hidden flex items-center justify-center relative">
      <svg 
        viewBox="0 0 1000 1000" 
        className="w-full h-full max-w-[800px] drop-shadow-2xl"
        style={{
          '--fabric-color': fabricColor,
          '--support-color': color,
        } as React.CSSProperties}
      >
        <defs>
          <linearGradient id="metal-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--support-color)" stopOpacity="0.8" />
            <stop offset="30%" stopColor="var(--support-color)" stopOpacity="1" />
            <stop offset="70%" stopColor="var(--support-color)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--support-color)" stopOpacity="0.5" />
          </linearGradient>
          
          <linearGradient id="fabric-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--fabric-color)" stopOpacity="0.8" />
            <stop offset="50%" stopColor="var(--fabric-color)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--fabric-color)" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="bar-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--support-color)" stopOpacity="1" />
            <stop offset="50%" stopColor="var(--support-color)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--support-color)" stopOpacity="0.6" />
          </linearGradient>

          <linearGradient id="roller-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--fabric-color)" stopOpacity="0.8" />
            <stop offset="30%" stopColor="var(--fabric-color)" stopOpacity="1" />
            <stop offset="70%" stopColor="var(--fabric-color)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--fabric-color)" stopOpacity="0.5" />
          </linearGradient>

          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="10" stdDeviation="15" floodOpacity="0.1" />
          </filter>
        </defs>

        {/* CABLES */}
        <g id="cables" stroke="#A0A0A0" strokeWidth="3" opacity="0.8">
          <line x1="180" y1="200" x2="180" y2="850" />
          <line x1="820" y1="200" x2="820" y2="850" />
        </g>

        {/* FABRIC */}
        <path 
          id="fabric" 
          d={`M 200 200 L 800 200 L 800 ${200 + drop} L 200 ${200 + drop} Z`} 
          fill="url(#fabric-grad)" 
          style={{ transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />

        {/* ROLLER TUBE */}
        <g id="roller" filter="url(#shadow)">
          <rect x="180" y="165" width="640" height="70" rx="35" fill="url(#roller-grad)" />
        </g>

        {/* BRACKETS */}
        <g id="brackets" fill="url(#metal-grad)" filter="url(#shadow)">
          {/* Left Bracket */}
          <path d="M 140 160 L 180 160 L 180 240 L 140 240 Z" rx="8" />
          <circle cx="160" cy="200" r="25" fill="var(--support-color)" opacity="0.9" />
          <circle cx="160" cy="200" r="10" fill="#888" opacity="0.5" />
          
          {/* Right Bracket */}
          <path d="M 820 160 L 860 160 L 860 240 L 820 240 Z" rx="8" />
          <circle cx="840" cy="200" r="25" fill="var(--support-color)" opacity="0.9" />
          <circle cx="840" cy="200" r="10" fill="#888" opacity="0.5" />
          
          {/* Bottom Fixings */}
          <rect x="165" y="830" width="30" height="40" rx="6" fill="url(#metal-grad)" />
          <circle cx="180" cy="880" r="8" fill="var(--support-color)" />
          <rect x="805" y="830" width="30" height="40" rx="6" fill="url(#metal-grad)" />
          <circle cx="820" cy="880" r="8" fill="var(--support-color)" />
        </g>

        {/* BOTTOM BAR */}
        <g 
          id="bottombar" 
          fill="url(#bar-grad)" 
          style={{ 
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)', 
            transform: `translateY(${drop - 600}px)` 
          }}
          filter="url(#shadow)"
        >
          {/* Main Bar */}
          <rect x="190" y="780" width="620" height="40" rx="8" fill="url(#bar-grad)" />
          {/* Left Cap */}
          <rect x="180" y="775" width="15" height="50" rx="4" fill="var(--support-color)" />
          {/* Right Cap */}
          <rect x="805" y="775" width="15" height="50" rx="4" fill="var(--support-color)" />
        </g>
      </svg>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold opacity-40 pointer-events-none">
        Vista Vectorial Interactiva
      </div>
    </div>
  );
}
