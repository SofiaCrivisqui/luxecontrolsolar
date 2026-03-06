import { MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-brand-bg pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
          <img
  src="/img/logo-luxe-control-solar-blanco.png"
  alt="Luxe Control Solar"
  className="h-9 md:h-10 w-auto max-w-[160px] object-contain origin-left scale-[1.25] md:scale-[1.35]"
  loading="eager"
/>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 opacity-40">Navegación</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#soluciones" className="opacity-60 hover:opacity-100 transition-opacity">Soluciones</a></li>
              <li><a href="#arquitectos" className="opacity-60 hover:opacity-100 transition-opacity">Arquitectos</a></li>
              <li><a href="#proceso" className="opacity-60 hover:opacity-100 transition-opacity">Proceso</a></li>
              <li><a href="#contacto" className="opacity-60 hover:opacity-100 transition-opacity">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 opacity-40">Productos</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Toldos Verticales</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Toldos Proyectantes</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Toldos Punto Recto</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Motorización Somfy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8 opacity-40">Social</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Instagram</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">Pinterest</a></li>
              <li><a href="#" className="opacity-60 hover:opacity-100 transition-opacity">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-widest opacity-30">
            © 2026 Luxe Control Solar. Todos los derechos reservados.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest opacity-30">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacidad</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Términos</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Cookies</a>
          </div>
        </div>
      </div>

      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <a 
          href="https://wa.me/5491100000000"
          className="flex items-center justify-center gap-3 bg-brand-accent text-white py-5 rounded-2xl font-bold shadow-2xl shadow-brand-accent/40"
        >
          <MessageCircle size={20} />
          Cotización Inmediata
        </a>
      </div>
    </footer>
  );
}
