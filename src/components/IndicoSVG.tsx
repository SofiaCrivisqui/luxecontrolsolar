import React from 'react';

interface IndicoSVGProps {
  color?: string;
  fabricColor?: string;
  progress?: number; // 0 to 1
}

export default function IndicoSVG({ 
  color = "#D9D9D9", 
  fabricColor = "#B8B8B8", 
  progress = 1
}: IndicoSVGProps) {
  
  // Easing function for smooth mechanical movement
  const easeInOutQuad = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  const p = easeInOutQuad(Math.max(0, Math.min(1, progress)));
  
  // Roller Bases (Brackets)
  const lBaseX = 200;
  const lBaseY = 200;
  const rBaseX = 700;
  const rBaseY = 100;
  
  // Arm Bases (Lower on the wall)
  const armDrop = 280;
  const lArmBaseX = lBaseX;
  const lArmBaseY = lBaseY + armDrop;
  const rArmBaseX = rBaseX;
  const rArmBaseY = rBaseY + armDrop;
  
  const armLength = 280;
  
  // Angle from 0 (up) to PI (down)
  const theta = p * Math.PI;
  
  // 3D to 2D Projection factors
  const projX = 0.8;
  const projY = 0.5;
  
  const z = armLength * Math.sin(theta);
  const y = -armLength * Math.cos(theta);
  
  const lEndX = lArmBaseX + z * projX;
  const lEndY = lArmBaseY + y + z * projY;
  
  const rEndX = rArmBaseX + z * projX;
  const rEndY = rArmBaseY + y + z * projY;
  
  // Perspective angle for roller ends
  const angle = Math.atan2(rBaseY - lBaseY, rBaseX - lBaseX);
  const perpX = -Math.sin(angle);
  const perpY = Math.cos(angle);
  
  // Roller thickness
  const maxRadius = 35;
  const minRadius = 18;
  
  // Calculate unrolled fabric length to adjust roller radius
  const dist = Math.sqrt(Math.pow(lEndX - lBaseX, 2) + Math.pow(lEndY - lBaseY, 2));
  const maxDist = armDrop + armLength;
  const unrollRatio = dist / maxDist;
  const radius = maxRadius - (maxRadius - minRadius) * unrollRatio;
  
  const rTopL = { x: lBaseX + perpX * radius, y: lBaseY + perpY * radius };
  const rBotL = { x: lBaseX - perpX * radius, y: lBaseY - perpY * radius };
  const rTopR = { x: rBaseX + perpX * radius, y: rBaseY + perpY * radius };
  const rBotR = { x: rBaseX - perpX * radius, y: rBaseY - perpY * radius };
  
  // Fabric path
  const fabricPath = `M ${rTopL.x} ${rTopL.y} L ${rTopR.x} ${rTopR.y} L ${rEndX} ${rEndY} L ${lEndX} ${lEndY} Z`;
  
  // Roller path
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

        <g id="indico">
          <g id="structure">
            {/* Roller Brackets */}
            <g id="roller-brackets" fill="url(#metal-grad)" filter="url(#shadow)">
              <path d={`M ${rBaseX - 15} ${rBaseY - 30} L ${rBaseX + 15} ${rBaseY - 30} L ${rBaseX + 15} ${rBaseY + 30} L ${rBaseX - 15} ${rBaseY + 30} Z`} rx="5" />
              <circle cx={rBaseX} cy={rBaseY} r="12" fill="var(--support-color)" />
              
              <path d={`M ${lBaseX - 20} ${lBaseY - 40} L ${lBaseX + 20} ${lBaseY - 40} L ${lBaseX + 20} ${lBaseY + 40} L ${lBaseX - 20} ${lBaseY + 40} Z`} rx="8" />
              <circle cx={lBaseX} cy={lBaseY} r="16" fill="var(--support-color)" />
            </g>

            {/* Arm Brackets */}
            <g id="arm-brackets" fill="url(#metal-grad)" filter="url(#shadow)">
              <path d={`M ${rArmBaseX - 10} ${rArmBaseY - 20} L ${rArmBaseX + 10} ${rArmBaseY - 20} L ${rArmBaseX + 10} ${rArmBaseY + 20} L ${rArmBaseX - 10} ${rArmBaseY + 20} Z`} rx="4" />
              <circle cx={rArmBaseX} cy={rArmBaseY} r="10" fill="var(--support-color)" />
              
              <path d={`M ${lArmBaseX - 15} ${lArmBaseY - 25} L ${lArmBaseX + 15} ${lArmBaseY - 25} L ${lArmBaseX + 15} ${lArmBaseY + 25} L ${lArmBaseX - 15} ${lArmBaseY + 25} Z`} rx="6" />
              <circle cx={lArmBaseX} cy={lArmBaseY} r="14" fill="var(--support-color)" />
            </g>

            {/* Arms */}
            <g id="arms" fill="none" stroke="url(#metal-grad)" strokeLinecap="round" strokeLinejoin="round" filter="url(#shadow)">
              {/* Right Arm (Back) */}
              <g id="right-arm">
                <path d={`M ${rArmBaseX} ${rArmBaseY} L ${rEndX} ${rEndY}`} strokeWidth="10" />
              </g>
              
              {/* Left Arm (Front) */}
              <g id="left-arm">
                <path d={`M ${lArmBaseX} ${lArmBaseY} L ${lEndX} ${lEndY}`} strokeWidth="14" />
              </g>
            </g>
          </g>

          <g id="fabricSystem">
            <path id="fabric" d={fabricPath} fill="url(#fabric-grad)" opacity={p < 0.02 ? 0 : 0.88} className="transition-all duration-75" />
            
            <g id="roller-group">
              <path id="roller" d={rollerPath} fill="url(#roller-grad)" filter="url(#shadow)" className="transition-all duration-75" />
            </g>
            
            <g id="frontbar" fill="url(#metal-grad)" filter="url(#shadow)">
              {/* Frontbar Profile */}
              <path d={`M ${lEndX - 12} ${lEndY - 15} L ${rEndX - 12} ${rEndY - 15} L ${rEndX + 12} ${rEndY + 15} L ${lEndX + 12} ${lEndY + 15} Z`} />
              {/* End Caps */}
              <circle cx={lEndX} cy={lEndY} r="18" fill="var(--support-color)" />
              <circle cx={rEndX} cy={rEndY} r="14" fill="var(--support-color)" />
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
