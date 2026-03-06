import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, PerspectiveCamera, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import NimbusSVG from "./NimbusSVG";
import SolarisSVG from "./SolarisSVG";
import SmartSVG from "./SmartSVG";
import AresSVG from "./AresSVG";
import IndicoSVG from "./IndicoSVG";

function DropArmModel({ color = "#1A1A1A", fabricColor = "#D2B48C", angle = 45, isOpen = true }) {
  const group = useRef<THREE.Group>(null);
  const radAngle = (angle * Math.PI) / 180;
  const extension = isOpen ? 2 : 0.2;

  return (
    <group ref={group}>
      {/* Roller Tube Support (Top) */}
      <mesh position={[0, 2, 0]}>
        <boxGeometry args={[4.2, 0.15, 0.15]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Side Brackets */}
      <mesh position={[-2.1, 2, 0]}>
        <boxGeometry args={[0.1, 0.3, 0.3]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[2.1, 2, 0]}>
        <boxGeometry args={[0.1, 0.3, 0.3]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Fabric */}
      <group position={[0, 2, 0]} rotation={[radAngle, 0, 0]}>
        <mesh position={[0, -extension / 2, 0]}>
          <planeGeometry args={[4, extension]} />
          <meshStandardMaterial color={fabricColor} side={THREE.DoubleSide} roughness={0.8} />
        </mesh>
        {/* Front Bar */}
        <mesh position={[0, -extension, 0]}>
          <boxGeometry args={[4.1, 0.1, 0.1]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>

      {/* Drop Arms */}
      {isOpen && (
        <>
          <group position={[-2.1, 0.5, 0]} rotation={[radAngle - Math.PI/2, 0, 0]}>
            <mesh position={[0, 0.75, 0]}>
              <boxGeometry args={[0.05, 1.5, 0.05]} />
              <meshStandardMaterial color={color} />
            </mesh>
          </group>
          <group position={[2.1, 0.5, 0]} rotation={[radAngle - Math.PI/2, 0, 0]}>
            <mesh position={[0, 0.75, 0]}>
              <boxGeometry args={[0.05, 1.5, 0.05]} />
              <meshStandardMaterial color={color} />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
}

function VerticalModel({ color = "#C0C0C0", fabricColor = "#E4E3E0", isOpen = true }) {
  // Dimensions in meters (1 unit = 1000mm)
  const width = 2.0;
  const maxDrop = 1.2;
  const minDrop = 0.2;
  const drop = isOpen ? maxDrop : minDrop;
  
  return (
    <group position={[0, -0.6, 0]}>
      {/* Top Roller */}
      <mesh name="Nimbus_TopRoller" position={[0, maxDrop, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, width, 32]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Brackets */}
      <mesh name="Nimbus_Bracket_L" position={[-width / 2 - 0.04, maxDrop, 0]}>
        <boxGeometry args={[0.08, 0.12, 0.14]} />
        <meshStandardMaterial color="#A0A0A0" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh name="Nimbus_Bracket_R" position={[width / 2 + 0.04, maxDrop, 0]}>
        <boxGeometry args={[0.08, 0.12, 0.14]} />
        <meshStandardMaterial color="#A0A0A0" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Cables */}
      <mesh name="Nimbus_Cable_L" position={[-width / 2 + 0.05, maxDrop / 2, 0.05]}>
        <cylinderGeometry args={[0.002, 0.002, maxDrop, 8]} />
        <meshStandardMaterial color="#A0A0A0" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh name="Nimbus_Cable_R" position={[width / 2 - 0.05, maxDrop / 2, 0.05]}>
        <cylinderGeometry args={[0.002, 0.002, maxDrop, 8]} />
        <meshStandardMaterial color="#A0A0A0" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Bottom Fixings */}
      <mesh name="Nimbus_BottomFixing_L" position={[-width / 2 + 0.05, 0, 0.05]}>
        <cylinderGeometry args={[0.015, 0.015, 0.06, 16]} />
        <meshStandardMaterial color="#A0A0A0" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh name="Nimbus_BottomFixing_R" position={[width / 2 - 0.05, 0, 0.05]}>
        <cylinderGeometry args={[0.015, 0.015, 0.06, 16]} />
        <meshStandardMaterial color="#A0A0A0" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Fabric */}
      <mesh name="Nimbus_Fabric" position={[0, maxDrop - drop / 2, 0.05]}>
        <planeGeometry args={[width - 0.12, drop]} />
        <meshStandardMaterial color={fabricColor} side={THREE.DoubleSide} transparent opacity={0.85} roughness={0.9} />
      </mesh>

      {/* Bottom Bar */}
      <mesh name="Nimbus_BottomBar" position={[0, maxDrop - drop, 0.05]}>
        <boxGeometry args={[width - 0.06, 0.04, 0.04]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
      </mesh>
    </group>
  );
}

function RetractableModel({ color = "#1A1A1A", fabricColor = "#D2B48C", angle = 15, isOpen = true, hasCofre = false }) {
  const extension = isOpen ? 3 : 0.2;
  return (
    <group>
      {/* Main Tube / Cofre */}
      <mesh position={[0, 2.5, 0]} rotation={hasCofre ? [0, 0, 0] : [0, 0, Math.PI / 2]}>
        {hasCofre ? (
          <boxGeometry args={[4.2, 0.3, 0.3]} />
        ) : (
          <cylinderGeometry args={[0.1, 0.1, 4.2]} />
        )}
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Arms */}
      <group position={[0, 2.4, 0]} rotation={[angle * (Math.PI / 180), 0, 0]}>
        <mesh position={[-1.8, -extension / 2, 0]}>
          <boxGeometry args={[0.1, extension, 0.05]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <mesh position={[1.8, -extension / 2, 0]}>
          <boxGeometry args={[0.1, extension, 0.05]} />
          <meshStandardMaterial color={color} />
        </mesh>
        
        {/* Fabric */}
        <mesh position={[0, -extension / 2, 0.03]}>
          <planeGeometry args={[3.8, extension]} />
          <meshStandardMaterial color={fabricColor} side={THREE.DoubleSide} />
        </mesh>

        {/* Front Bar */}
        <mesh position={[0, -extension, 0]}>
          <boxGeometry args={[4, 0.1, 0.1]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
    </group>
  );
}

interface AwningViewerProps {
  modelType?: "solaris" | "nimbus" | "smart" | "ares" | "indico";
  supportColor?: string;
  fabricColor?: string;
  armAngle?: number;
  isOpen?: boolean;
  positionState?: 'rolled' | '90' | 'vertical';
  progress?: number;
}

export default function AwningViewer({ 
  modelType = "nimbus", 
  supportColor, 
  fabricColor,
  armAngle = 45,
  isOpen = true,
  positionState = 'vertical',
  progress = 1
}: AwningViewerProps) {
  const colorMap: Record<string, string> = {
    "Negro Mate": "#1A1A1A",
    "Blanco Micro": "#FDFDFD",
    "Plata Satin": "#C0C0C0",
    "Gris Grafito": "#333333",
    "Negro": "#1A1A1A",
    "Blanco": "#FDFDFD",
    "Black": "#1A1A1A",
    "White": "#FDFDFD",
    "Soltis 96 - Black": "#1A1A1A",
    "Soltis 96 - White": "#FDFDFD",
    "Soltis 96 - Grey": "#808080",
    "Screen Outdoor - Black/Brown": "#3b2f2f",
    "Screen Outdoor - White": "#FDFDFD",
    "Screen Outdoor - Grey": "#808080",
    "Acrílica Advance - Black": "#1A1A1A",
    "Acrílica Advance - Beige": "#F5F5DC",
    "Acrílica Advance - White": "#FDFDFD",
    "Acrílica Advance - Grey": "#808080",
    "Screen 5%": "#E4E3E0",
    "Soltis 92": "#D2B48C",
    "PVC Cristal": "#A0A0A0",
    "Acrílica Premium": "#8B4513",
    "Recasens": "#2F4F4F",
    "Acrílica": "#556B2F",
    "Vinílica": "#4682B4",
    "Screen 3%": "#D3D3D3",
    "Screen 1%": "#A9A9A9"
  };

  const activeSupportColor = supportColor ? colorMap[supportColor] || "#1A1A1A" : "#1A1A1A";
  const activeFabricColor = fabricColor ? colorMap[fabricColor] || "#D2B48C" : "#D2B48C";

  const renderModel = () => {
    switch (modelType) {
      case "solaris":
      case "indico":
        return <DropArmModel color={activeSupportColor} fabricColor={activeFabricColor} angle={armAngle} isOpen={isOpen} />;
      case "nimbus":
        return (
          <VerticalModel 
            color={activeSupportColor} 
            fabricColor={activeFabricColor} 
            isOpen={isOpen} 
          />
        );
      case "smart":
        return <RetractableModel color={activeSupportColor} fabricColor={activeFabricColor} angle={15} isOpen={isOpen} hasCofre={false} />;
      case "ares":
        return <RetractableModel color={activeSupportColor} fabricColor={activeFabricColor} angle={15} isOpen={isOpen} hasCofre={true} />;
      default:
        return <VerticalModel color={activeSupportColor} fabricColor={activeFabricColor} isOpen={isOpen} />;
    }
  };

  if (modelType === "smart") {
    return (
      <SmartSVG 
        color={activeSupportColor} 
        fabricColor={activeFabricColor} 
        progress={progress} 
      />
    );
  }

  if (modelType === "ares") {
    return (
      <AresSVG 
        color={activeSupportColor} 
        fabricColor={activeFabricColor} 
        progress={progress} 
      />
    );
  }

  if (modelType === "indico") {
    return (
      <IndicoSVG 
        color={activeSupportColor} 
        fabricColor={activeFabricColor} 
        progress={progress} 
      />
    );
  }

  if (modelType === "solaris") {
    return (
      <SolarisSVG 
        color={activeSupportColor} 
        fabricColor={activeFabricColor} 
        positionState={positionState} 
      />
    );
  }

  if (modelType === "nimbus") {
    return (
      <NimbusSVG 
        color={activeSupportColor} 
        fabricColor={activeFabricColor} 
        isOpen={isOpen} 
      />
    );
  }

  return (
    <div className="w-full h-[500px] bg-brand-cement/20 rounded-[40px] overflow-hidden cursor-move relative">
      <Canvas shadows dpr={[1, 2]}>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 2, 6]} fov={50} />
          <Stage environment="city" intensity={0.5}>
            {renderModel()}
          </Stage>
          <OrbitControls 
            enablePan={false} 
            minPolarAngle={Math.PI / 4} 
            maxPolarAngle={Math.PI / 1.5}
          />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold opacity-40 pointer-events-none">
        Interactuar 3D: Arrastrar para rotar
      </div>
    </div>
  );
}
