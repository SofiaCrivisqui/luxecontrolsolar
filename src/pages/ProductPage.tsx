import { useParams, Link } from "react-router-dom";
import { categories } from "../data/products";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Check, Ruler, Palette, Layers, Maximize2, Minimize2, RotateCw, Box, Link as LinkIcon, X } from "lucide-react";
import AwningViewer from "../components/AwningViewer";

export default function ProductPage() {
  const { productId } = useParams();
  
  const product = categories
    .flatMap(c => c.products)
    .find(p => p.id === productId);

  const [selectedSupport, setSelectedSupport] = useState("");
  const [selectedFabric, setSelectedFabric] = useState("");
  const [armAngle, setArmAngle] = useState(45);
  const [isOpen, setIsOpen] = useState(true);
  const [positionState, setPositionState] = useState<'rolled' | '90' | 'vertical'>('vertical');
  const [progress, setProgress] = useState(1);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      setSelectedSupport(product.specs.soportes[0]);
      setSelectedFabric(product.specs.telas[0]);
    }
  }, [product]);

  if (!product) return <div className="py-40 text-center">Producto no encontrado</div>;

  const colorHexMap: Record<string, string> = {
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
    "Acrílica Advance - Grey": "#808080"
  };

  const groupedTelas = product.specs.telas.reduce((acc, tela) => {
    const [category, color] = tela.split(" - ");
    if (!acc[category]) acc[category] = [];
    acc[category].push({ full: tela, colorName: color });
    return acc;
  }, {} as Record<string, { full: string, colorName: string }[]>);

  const isSolaris = product.id === "solaris";
  const isNimbus = product.id === "nimbus";
  const isIndico = product.id === "indico";
  const isRetractable = product.id === "smart" || product.id === "ares";
  const hasSlider = isRetractable || isIndico;
  const hasDropArm = isSolaris || isIndico;

  const galleryImages = [
  product.image,
  `/img/${product.id}/1.jpg`,
  `/img/${product.id}/2.jpg`,
  `/img/${product.id}/3.jpg`,
  `/img/${product.id}/4.jpg`,
  `/img/${product.id}/5.jpg`,
];

  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <Link 
          to={`/soluciones/${categories.find(c => c.products.some(p => p.id === productId))?.id}`} 
          className="inline-flex items-center gap-2 text-sm font-bold opacity-40 hover:opacity-100 transition-opacity mb-12"
        >
          <ArrowLeft size={16} />
          Volver a Categoría
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left: 3D Viewer and Image */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <AwningViewer 
                modelType={product.id as any} 
                supportColor={selectedSupport} 
                fabricColor={selectedFabric} 
                armAngle={armAngle}
                isOpen={isOpen}
                positionState={positionState}
                progress={progress}
              />
              
              {/* Interactive Controls Overlay */}
              <div className="absolute top-6 right-6 flex flex-col gap-3">
                {!isSolaris && !hasSlider && (
                  <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-12 h-12 bg-white/90 backdrop-blur shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    title={isOpen ? "Cerrar Toldo" : "Abrir Toldo"}
                  >
                    {isOpen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
                  </button>
                )}
                {hasDropArm && isOpen && !isSolaris && !isIndico && (
                  <button 
                    onClick={() => setArmAngle((prev) => (prev + 45) % 180 || 45)}
                    className="w-12 h-12 bg-white/90 backdrop-blur shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    title="Cambiar Ángulo de Brazo"
                  >
                    <RotateCw size={20} />
                  </button>
                )}
              </div>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryImages.map((img, i) => (
                <div 
                  key={i} 
                  className="aspect-square rounded-2xl overflow-hidden shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setZoomedImage(img)}
                >
                  <img src={img} alt={`${product.name} vista ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Technical Sheet */}
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs uppercase tracking-widest font-bold opacity-40 mb-4 block">Ficha Técnica Premium</span>
              <h1 className="text-5xl md:text-6xl font-medium tracking-tighter mb-6">{product.name}</h1>
              <p className="text-xl opacity-60 font-light leading-relaxed mb-12">{product.description}</p>

              {hasDropArm && (
                <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Sistema de brazos de tensión progresiva.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Ideal para ventanas y balcones.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Control solar preciso y estético.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Diseño clásico con tecnología moderna.</p>
                  </div>
                </div>
              )}

              {isRetractable && (
                <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Brazos invisibles articulados.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Cofre de protección (en modelo Ares).</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Máxima amplitud sin obstáculos.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Accionamiento suave y silencioso.</p>
                  </div>
                </div>
              )}

              {isNimbus && (
                <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Screen exterior para grandes dimensiones.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Accionamiento manual o motorizado.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Guiado por cable (4mm) o varilla (10mm).</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check size={18} className="text-brand-accent mt-1 shrink-0" />
                    <p className="text-sm opacity-70">Instalación versátil con o sin cajón.</p>
                  </div>
                </div>
              )}

              {isSolaris && (
                <div className="space-y-6 mb-12">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-cement flex items-center justify-center">
                      <Layers size={20} />
                    </div>
                    <h4 className="font-bold uppercase tracking-widest text-sm">Posición</h4>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={() => setPositionState('rolled')}
                      className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                        positionState === 'rolled'
                          ? "bg-brand-ink text-brand-bg shadow-lg"
                          : "bg-white text-brand-ink/60 hover:bg-brand-cement/50 border border-brand-ink/10"
                      }`}
                    >
                      Enrollado
                    </button>
                    <button
                      onClick={() => setPositionState('90')}
                      className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                        positionState === '90'
                          ? "bg-brand-ink text-brand-bg shadow-lg"
                          : "bg-white text-brand-ink/60 hover:bg-brand-cement/50 border border-brand-ink/10"
                      }`}
                    >
                      Proyección 90°
                    </button>
                    <button
                      onClick={() => setPositionState('vertical')}
                      className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                        positionState === 'vertical'
                          ? "bg-brand-ink text-brand-bg shadow-lg"
                          : "bg-white text-brand-ink/60 hover:bg-brand-cement/50 border border-brand-ink/10"
                      }`}
                    >
                      Cortina vertical
                    </button>
                  </div>
                </div>
              )}

              {hasSlider && (
                <div className="space-y-6 mb-12">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-cement flex items-center justify-center">
                      <Layers size={20} />
                    </div>
                    <h4 className="font-bold uppercase tracking-widest text-sm">Posición</h4>
                  </div>
                  <div className="flex items-center gap-6 bg-white p-6 rounded-3xl shadow-sm border border-brand-ink/5">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-40">Cerrar</span>
                    <input 
                      type="range" 
                      min="0" 
                      max="1" 
                      step="0.01" 
                      value={progress} 
                      onChange={(e) => setProgress(parseFloat(e.target.value))}
                      className="flex-1 h-2 bg-brand-cement rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-brand-ink [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
                    />
                    <span className="text-xs font-bold uppercase tracking-widest opacity-40">Abrir</span>
                  </div>
                </div>
              )}

              <div className="space-y-10">
                {/* Medidas */}
                <div className="p-8 bg-white rounded-3xl shadow-sm border border-brand-ink/5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-cement flex items-center justify-center">
                      <Ruler size={20} />
                    </div>
                    <h4 className="font-bold uppercase tracking-widest text-sm">Especificaciones</h4>
                  </div>
                  <p className="text-2xl font-medium tracking-tight">{product.specs.medidas}</p>
                </div>

                {/* Accionamiento */}
                <div className="p-8 bg-white rounded-3xl shadow-sm border border-brand-ink/5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-cement flex items-center justify-center">
                      <RotateCw size={20} />
                    </div>
                    <h4 className="font-bold uppercase tracking-widest text-sm">Accionamiento</h4>
                  </div>
                  <p className="text-2xl font-medium tracking-tight">Manual o Motorizado</p>
                </div>

                {/* Soportes */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-cement flex items-center justify-center">
                      <Palette size={20} />
                    </div>
                    <h4 className="font-bold uppercase tracking-widest text-sm">Colores de Componentes</h4>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {product.specs.soportes.map(s => (
                      <button
                        key={s}
                        onClick={() => setSelectedSupport(s)}
                        className={`group relative w-12 h-12 rounded-full border-2 transition-all flex items-center justify-center ${
                          selectedSupport === s 
                            ? "border-brand-accent scale-110 shadow-md" 
                            : "border-transparent hover:scale-105 shadow-sm"
                        }`}
                        style={{ backgroundColor: colorHexMap[s] || "#ccc" }}
                        title={s}
                      >
                        {selectedSupport === s && (
                          <div className={`w-3 h-3 rounded-full ${s === 'White' ? 'bg-brand-ink' : 'bg-white'}`} />
                        )}
                        <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {s}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Telas */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-cement flex items-center justify-center">
                      <Layers size={20} />
                    </div>
                    <h4 className="font-bold uppercase tracking-widest text-sm">Opciones de Tela</h4>
                  </div>
                  <div className="space-y-8">
                    {Object.entries(groupedTelas).map(([category, options]) => (
                      <div key={category} className="space-y-3">
                        <h5 className="text-xs font-bold uppercase tracking-widest opacity-60">{category}</h5>
                        <div className="flex flex-wrap gap-4">
                          {options.map(opt => (
                            <button
                              key={opt.full}
                              onClick={() => setSelectedFabric(opt.full)}
                              className={`group relative w-12 h-12 rounded-full border-2 transition-all flex items-center justify-center ${
                                selectedFabric === opt.full 
                                  ? "border-brand-accent scale-110 shadow-md" 
                                  : "border-transparent hover:scale-105 shadow-sm"
                              }`}
                              style={{ backgroundColor: colorHexMap[opt.full] || "#ccc" }}
                              title={opt.colorName}
                            >
                              {selectedFabric === opt.full && (
                                <div className={`w-3 h-3 rounded-full ${opt.colorName === 'White' ? 'bg-brand-ink' : 'bg-white'}`} />
                              )}
                              <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                {opt.colorName}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-12 border-t border-brand-ink/5 flex flex-col sm:flex-row gap-6">
                <a 
                  href={`https://wa.me/5491100000000?text=Hola! Me interesa el ${product.name}.`}
                  className="flex-1 bg-brand-accent text-white py-5 rounded-2xl font-bold text-center shadow-xl shadow-brand-accent/20 hover:scale-105 transition-transform"
                >
                  Consultar Presupuesto
                </a>
                <button className="flex-1 bg-brand-ink text-brand-bg py-5 rounded-2xl font-bold hover:bg-brand-ink/90 transition-colors">
                  Descargar PDF Técnico
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      {zoomedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setZoomedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-brand-accent transition-colors"
            onClick={() => setZoomedImage(null)}
          >
            <X size={32} />
          </button>
          <img 
            src={zoomedImage} 
            alt="Zoomed view" 
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl" 
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </div>
  );
}
