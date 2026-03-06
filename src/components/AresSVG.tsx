import React from 'react';

interface AresSVGProps {
  color?: string;
  fabricColor?: string;
  progress?: number; // 0 to 1
}

export default function AresSVG({ 
  color = "#D9D9D9", 
  fabricColor = "#B8B8B8", 
  progress = 1
}: AresSVGProps) {
  
  // Easing function for smooth mechanical movement
  const easeInOutQuad = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  const p = easeInOutQuad(Math.max(0, Math.min(1, progress)));
  
  // Bases (Brackets / Cassette Ends)
  const lBaseX = 200;
  const lBaseY = 280;
  const rBaseX = 700;
  const rBaseY = 130;
  
  // Perspective angle for cassette/roller
  const angle = Math.atan2(rBaseY - lBaseY, rBaseX - lBaseX);
  const perpX = -Math.sin(angle);
  const perpY = Math.cos(angle);
  
  // Cassette dimensions (fixed size, encapsulates the roller)
  const cassetteRadius = 45;
  
  const cTopL = { x: lBaseX + perpX * cassetteRadius, y: lBaseY - 20 + perpY * cassetteRadius };
  const cBotL = { x: lBaseX - perpX * cassetteRadius, y: lBaseY - 20 - perpY * cassetteRadius };
  const cTopR = { x: rBaseX + perpX * cassetteRadius, y: rBaseY - 20 + perpY * cassetteRadius };
  const cBotR = { x: rBaseX - perpX * cassetteRadius, y: rBaseY - 20 - perpY * cassetteRadius };
  
  // Frontbar Ends at p=0 (Closed) - Tucked exactly into the cassette
  const lEnd0 = { x: lBaseX - perpX * cassetteRadius, y: lBaseY - 20 - perpY * cassetteRadius };
  const rEnd0 = { x: rBaseX - perpX * cassetteRadius, y: rBaseY - 20 - perpY * cassetteRadius };
  
  // Translation vector for Frontbar
  const dX = 180;
  const dY = 450;
  
  // Current Frontbar Ends
  const lEndX = lEnd0.x + dX * p;
  const lEndY = lEnd0.y + dY * p;
  const rEndX = rEnd0.x + dX * p;
  const rEndY = rEnd0.y + dY * p;
  
  // Elbows (Fake 3D projection for horizontal folding)
  const lElbow = {
    x: lBaseX + (lEndX - lBaseX) * 0.5 + 100 * p * Math.sin(p * Math.PI / 2),
    y: lBaseY + (lEndY - lBaseY) * 0.5 - 60 * p * Math.sin(p * Math.PI / 2)
  };
  
  const rElbow = {
    x: rBaseX + (rEndX - rBaseX) * 0.5 - 80 * p * Math.sin(p * Math.PI / 2),
    y: rBaseY + (rEndY - rBaseY) * 0.5 - 40 * p * Math.sin(p * Math.PI / 2)
  };
  
  // Fabric path (morphs to simulate tension)
  // Starts from inside the cassette
  const fabricPath = `M ${cTopL.x - perpX*10} ${cTopL.y - perpY*10} L ${cTopR.x - perpX*10} ${cTopR.y - perpY*10} L ${rEndX} ${rEndY} L ${lEndX} ${lEndY} Z`;
  
  // Cassette path (Main body)
  const cassettePath = `M ${cTopL.x} ${cTopL.y} L ${cTopR.x} ${cTopR.y} A ${cassetteRadius} ${cassetteRadius} 0 0 1 ${cBotR.x} ${cBotR.y} L ${cBotL.x} ${cBotL.y} A ${cassetteRadius} ${cassetteRadius} 0 0 1 ${cTopL.x} ${cTopL.y} Z`;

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

          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="10" stdDeviation="15" floodOpacity="0.1" />
          </filter>
        </defs>

        <g id="ares">
          <g id="structure">
            {/* Cassette Body (Replaces Brackets/Roller) */}
            <g id="cassette" fill="url(#metal-grad)" filter="url(#shadow)">
              <path d={cassettePath} />
              
              {/* Right End Cap */}
              <path d={`M ${rBaseX - 15} ${rBaseY - 40} L ${rBaseX + 25} ${rBaseY - 40} L ${rBaseX + 25} ${rBaseY + 40} L ${rBaseX - 15} ${rBaseY + 40} Z`} rx="10" />
              
              {/* Left End Cap */}
              <path d={`M ${lBaseX - 25} ${lBaseY - 50} L ${lBaseX + 15} ${lBaseY - 50} L ${lBaseX + 15} ${lBaseY + 50} L ${lBaseX - 25} ${lBaseY + 50} Z`} rx="12" />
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
            {/* Fabric only visible when p > 0 */}
            <path id="fabric" d={fabricPath} fill="url(#fabric-grad)" opacity={p < 0.02 ? 0 : 0.88} className="transition-all duration-75" />
            
            <g id="frontbar" transform={`translate(${dX * p}, ${dY * p})`} className="transition-transform duration-75" fill="url(#metal-grad)" filter="url(#shadow)">
              {/* Frontbar Profile (Designed to seal the cassette) */}
              <path d={`M ${lEnd0.x - 15} ${lEnd0.y - 20} L ${rEnd0.x - 15} ${rEnd0.y - 20} L ${rEnd0.x + 15} ${rEnd0.y + 20} L ${lEnd0.x + 15} ${lEnd0.y + 20} Z`} rx="8" />
              {/* End Caps */}
              <circle cx={lEnd0.x} cy={lEnd0.y} r="22" fill="var(--support-color)" />
              <circle cx={rEnd0.x} cy={rEnd0.y} r="18" fill="var(--support-color)" />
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
