import React from 'react';

interface SolarisSVGProps {
  color?: string;
  fabricColor?: string;
  positionState?: 'rolled' | '90' | 'vertical';
}

export default function SolarisSVG({ 
  color = "#D9D9D9", 
  fabricColor = "#B8B8B8", 
  positionState = 'vertical'
}: SolarisSVGProps) {
  
  // Common styles for the SVG
  const svgStyle = {
    '--fabric-color': fabricColor,
    '--support-color': color,
  } as React.CSSProperties;

  return (
    <div className="w-full h-[500px] bg-brand-cement/20 rounded-[40px] overflow-hidden flex items-center justify-center relative">
      <svg 
        viewBox="0 0 1000 1000" 
        className="w-full h-full max-w-[800px] drop-shadow-2xl"
        style={svgStyle}
      >
        <defs>
          {/* Gradients for metallic parts */}
          <linearGradient id="metal-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--support-color)" stopOpacity="0.8" />
            <stop offset="30%" stopColor="var(--support-color)" stopOpacity="1" />
            <stop offset="70%" stopColor="var(--support-color)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--support-color)" stopOpacity="0.5" />
          </linearGradient>
          
          {/* Gradient for fabric */}
          <linearGradient id="fabric-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--fabric-color)" stopOpacity="0.8" />
            <stop offset="50%" stopColor="var(--fabric-color)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--fabric-color)" stopOpacity="0.8" />
          </linearGradient>

          {/* Gradient for the roller (fabric color with highlight) */}
          <linearGradient id="roller-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--fabric-color)" stopOpacity="0.8" />
            <stop offset="30%" stopColor="var(--fabric-color)" stopOpacity="1" />
            <stop offset="70%" stopColor="var(--fabric-color)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--fabric-color)" stopOpacity="0.5" />
          </linearGradient>

          {/* Gradient for bottom bar */}
          <linearGradient id="bar-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--support-color)" stopOpacity="1" />
            <stop offset="50%" stopColor="var(--support-color)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--support-color)" stopOpacity="0.6" />
          </linearGradient>

          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="10" stdDeviation="15" floodOpacity="0.1" />
          </filter>
        </defs>

        {/* --- COMMON ELEMENTS (Always visible, same position) --- */}
        
        {/* BRACKETS (Fixed Supports) */}
        <g id="brackets" fill="url(#metal-grad)" filter="url(#shadow)">
          {/* Left Top Bracket */}
          <path d="M 130 150 L 190 150 L 190 250 L 130 250 Z" rx="10" />
          <circle cx="160" cy="200" r="30" fill="var(--support-color)" opacity="0.9" />
          <circle cx="160" cy="200" r="12" fill="#888" opacity="0.5" />
          
          {/* Right Top Bracket */}
          <path d="M 810 150 L 870 150 L 870 250 L 810 250 Z" rx="10" />
          <circle cx="840" cy="200" r="30" fill="var(--support-color)" opacity="0.9" />
          <circle cx="840" cy="200" r="12" fill="#888" opacity="0.5" />
        </g>

        {/* --- STATES --- */}

        {/* STATE: ROLLED (0%) */}
        <g 
          id="stateRolled" 
          className={`transition-opacity duration-300 ${positionState === 'rolled' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
          <g id="fabricSystem">
            {/* Roller (Thick because fabric is rolled up) */}
            <rect id="roller" x="180" y="150" width="640" height="100" rx="50" fill="url(#roller-grad)" filter="url(#shadow)" />
            {/* Fabric (Hidden/Minimal) */}
            <path id="fabric" d="M 200 250 L 800 250 L 800 260 L 200 260 Z" fill="url(#fabric-grad)" />
          </g>
          {/* Bottom Bar (Tucked up) */}
          <g id="bottombar" fill="url(#bar-grad)" filter="url(#shadow)" transform="translate(0, -520)">
            <rect x="190" y="780" width="620" height="40" rx="8" />
            <rect x="180" y="775" width="15" height="50" rx="4" fill="var(--support-color)" />
            <rect x="805" y="775" width="15" height="50" rx="4" fill="var(--support-color)" />
          </g>
          {/* Arms (Stored horizontally in the terminal, not visible) */}
          <g id="arms" opacity="0">
            <path d="M 180 260 L 180 260" />
            <path d="M 820 260 L 820 260" />
          </g>
        </g>

        {/* STATE: 90 DEGREES */}
        <g 
          id="state90" 
          className={`transition-opacity duration-300 ${positionState === '90' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
          <g id="fabricSystem">
            {/* Roller (Medium thickness) */}
            <rect id="roller" x="180" y="160" width="640" height="80" rx="40" fill="url(#roller-grad)" filter="url(#shadow)" />
            {/* Fabric (Projected forward - simulated with perspective path) */}
            <path id="fabric" d="M 200 240 L 800 240 L 850 600 L 150 600 Z" fill="url(#fabric-grad)" opacity="0.88" />
          </g>
          {/* Bottom Bar (Projected forward) */}
          <g id="bottombar" fill="url(#bar-grad)" filter="url(#shadow)">
            {/* Main Bar scaled up slightly to simulate perspective */}
            <rect x="140" y="580" width="720" height="45" rx="8" />
            <rect x="130" y="575" width="15" height="55" rx="4" fill="var(--support-color)" />
            <rect x="855" y="575" width="15" height="55" rx="4" fill="var(--support-color)" />
          </g>
          {/* Arms (Extended at 90 deg - simulated perspective) */}
          <g id="arms" fill="none" stroke="var(--support-color)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" filter="url(#shadow)">
            {/* Left Arm Extended */}
            <path d="M 180 500 L 150 600" />
            <circle cx="180" cy="500" r="15" fill="var(--support-color)" stroke="none" />
            {/* Right Arm Extended */}
            <path d="M 820 500 L 850 600" />
            <circle cx="820" cy="500" r="15" fill="var(--support-color)" stroke="none" />
          </g>
        </g>

        {/* STATE: VERTICAL */}
        <g 
          id="stateVertical" 
          className={`transition-opacity duration-300 ${positionState === 'vertical' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        >
          <g id="fabricSystem">
            {/* Roller (Thin because fabric is unrolled) */}
            <rect id="roller" x="180" y="165" width="640" height="70" rx="35" fill="url(#roller-grad)" filter="url(#shadow)" />
            {/* Fabric (Fully dropped) */}
            <path id="fabric" d="M 200 235 L 800 235 L 800 780 L 200 780 Z" fill="url(#fabric-grad)" opacity="0.88" />
          </g>
          {/* Bottom Bar (At the bottom) */}
          <g id="bottombar" fill="url(#bar-grad)" filter="url(#shadow)">
            <rect x="190" y="780" width="620" height="40" rx="8" />
            <rect x="180" y="775" width="15" height="50" rx="4" fill="var(--support-color)" />
            <rect x="805" y="775" width="15" height="50" rx="4" fill="var(--support-color)" />
          </g>
          {/* Arms (Stored horizontally in the terminal, not visible) */}
          <g id="arms" opacity="0">
            <path d="M 180 780 L 180 780" />
            <path d="M 820 780 L 820 780" />
          </g>
        </g>

      </svg>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold opacity-40 pointer-events-none">
        Vista Vectorial Interactiva
      </div>
    </div>
  );
}
