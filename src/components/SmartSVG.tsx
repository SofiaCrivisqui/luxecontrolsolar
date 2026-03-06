import React from 'react';

interface SmartSVGProps {
  color?: string;
  fabricColor?: string;
  progress?: number; // 0 to 1
}

export default function SmartSVG({ 
  color = "#D9D9D9", 
  fabricColor = "#B8B8B8", 
  progress = 1
}: SmartSVGProps) {
  
  // Easing function for smooth mechanical movement
  const easeInOutQuad = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  const p = easeInOutQuad(Math.max(0, Math.min(1, progress)));
  
  // Bases (Brackets)
  const lBaseX = 200;
  const lBaseY = 280;
  const rBaseX = 700;
  const rBaseY = 130;
  
  // Perspective angle for roller ends
  const angle = Math.atan2(rBaseY - lBaseY, rBaseX - lBaseX);
  const perpX = -Math.sin(angle);
  const perpY = Math.cos(angle);
  
  // Roller thickness (thicker when closed)
  const maxRadius = 35;
  const minRadius = 18;
  const radius = minRadius + (maxRadius - minRadius) * (1 - p);
  
  const rTopL = { x: lBaseX + perpX * radius, y: lBaseY - 20 + perpY * radius };
  const rBotL = { x: lBaseX - perpX * radius, y: lBaseY - 20 - perpY * radius };
  const rTopR = { x: rBaseX + perpX * radius, y: rBaseY - 20 + perpY * radius };
  const rBotR = { x: rBaseX - perpX * radius, y: rBaseY - 20 - perpY * radius };
  
  // Frontbar Ends at p=0 (Closed) - Tucked exactly at the bottom of the roller
  const closedRadius = maxRadius;
  const lEnd0 = { x: lBaseX - perpX * closedRadius, y: lBaseY - 20 - perpY * closedRadius };
  const rEnd0 = { x: rBaseX - perpX * closedRadius, y: rBaseY - 20 - perpY * closedRadius };
  
  // Translation vector for Frontbar
  const dX = 180;
  const dY = 450;
  
  // Current Frontbar Ends
  const lEndX = lEnd0.x + dX * p;
  const lEndY = lEnd0.y + dY * p;
  const rEndX = rEnd0.x + dX * p;
  const rEndY = rEnd0.y + dY * p;
  
  // Elbows (Fake 3D projection for horizontal folding)
  // When p=0, elbow is at the base (hidden).
  // When p>0, elbow pushes outwards to simulate the arm bending.
  const lElbow = {
    x: lBaseX + (lEndX - lBaseX) * 0.5 + 100 * p * Math.sin(p * Math.PI / 2),
    y: lBaseY + (lEndY - lBaseY) * 0.5 - 60 * p * Math.sin(p * Math.PI / 2)
  };
  
  const rElbow = {
    x: rBaseX + (rEndX - rBaseX) * 0.5 - 80 * p * Math.sin(p * Math.PI / 2),
    y: rBaseY + (rEndY - rBaseY) * 0.5 - 40 * p * Math.sin(p * Math.PI / 2)
  };
  
  // Fabric path (morphs to simulate tension)
  const fabricPath = `M ${rTopL.x} ${rTopL.y} L ${rTopR.x} ${rTopR.y} L ${rEndX} ${rEndY} L ${lEndX} ${lEndY} Z`;
  
  // Roller path (cylinder)
  const rollerPath = `M ${rTopL.x} ${rTopL.y} L ${rTopR.x} ${rTopR.y} A ${radius} ${radius} 0 0 1 ${rBotR.x} ${rBotR.y} L ${rBotL.x} ${rBotL.y} A ${radius} ${radius} 0 0 1 ${rTopL.x} ${rTopL.y} Z`;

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

        <g id="smart">
          <g id="structure">
            <g id="brackets" fill="url(#metal-grad)" filter="url(#shadow)">
              {/* Right Bracket (Back) */}
              <path d={`M ${rBaseX - 15} ${rBaseY - 30} L ${rBaseX + 15} ${rBaseY - 30} L ${rBaseX + 15} ${rBaseY + 30} L ${rBaseX - 15} ${rBaseY + 30} Z`} rx="5" />
              <circle cx={rBaseX} cy={rBaseY} r="12" fill="var(--support-color)" />
              
              {/* Left Bracket (Front) */}
              <path d={`M ${lBaseX - 20} ${lBaseY - 40} L ${lBaseX + 20} ${lBaseY - 40} L ${lBaseX + 20} ${lBaseY + 40} L ${lBaseX - 20} ${lBaseY + 40} Z`} rx="8" />
              <circle cx={lBaseX} cy={lBaseY} r="16" fill="var(--support-color)" />
            </g>

            <g id="arms" opacity={p < 0.02 ? 0 : 1} fill="none" stroke="url(#metal-grad)" strokeLinecap="round" strokeLinejoin="round" filter="url(#shadow)">
              {/* Right Arm (Back) */}
              <g id="right-arm">
                <path d={`M ${rBaseX} ${rBaseY + 10} L ${rElbow.x} ${rElbow.y} L ${rEndX} ${rEndY - 10}`} strokeWidth="10" />
                <circle cx={rElbow.x} cy={rElbow.y} r="8" fill="var(--support-color)" stroke="none" />
              </g>
              
              {/* Left Arm (Front) */}
              <g id="left-arm">
                <path d={`M ${lBaseX} ${lBaseY + 10} L ${lElbow.x} ${lElbow.y} L ${lEndX} ${lEndY - 10}`} strokeWidth="14" />
                <circle cx={lElbow.x} cy={lElbow.y} r="12" fill="var(--support-color)" stroke="none" />
              </g>
            </g>
          </g>

          <g id="fabricSystem">
            <path id="fabric" d={fabricPath} fill="url(#fabric-grad)" opacity="0.88" className="transition-all duration-75" />
            
            <g id="roller-group">
              <path id="roller" d={rollerPath} fill="url(#roller-grad)" filter="url(#shadow)" className="transition-all duration-75" />
            </g>
            
            <g id="frontbar" transform={`translate(${dX * p}, ${dY * p})`} className="transition-transform duration-75" fill="url(#metal-grad)" filter="url(#shadow)">
              {/* Frontbar Profile */}
              <path d={`M ${lEnd0.x - 12} ${lEnd0.y - 15} L ${rEnd0.x - 12} ${rEnd0.y - 15} L ${rEnd0.x + 12} ${rEnd0.y + 15} L ${lEnd0.x + 12} ${lEnd0.y + 15} Z`} />
              {/* End Caps */}
              <circle cx={lEnd0.x} cy={lEnd0.y} r="18" fill="var(--support-color)" />
              <circle cx={rEnd0.x} cy={rEnd0.y} r="14" fill="var(--support-color)" />
            </g>
          </g>
        </g>
      </svg>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold opacity-40 pointer-events-none">
        Vista Vectorial Interactiva
      </div>
    </div>
  );
}
