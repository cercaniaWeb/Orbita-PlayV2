/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Users, 
  User, 
  FileText, 
  LifeBuoy, 
  CreditCard, 
  Bell, 
  LogOut, 
  Menu, 
  X, 
  ChevronRight, 
  Play, 
  Check, 
  ShieldCheck, 
  Zap, 
  Headset,
  Wallet,
  Search
} from 'lucide-react';
import { Product } from './types';

// --- Data ---
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Netflix Premium 4K",
    price: "15.99",
    color: "text-red-500",
    badge: "Más Popular",
    features: ["4 Pantallas Simultáneas", "Calidad Ultra HD (4K)", "Descargas Multi-dispositivo", "Sin anuncios"],
    iconLetter: "N"
  },
  {
    id: 2,
    name: "YouTube Premium",
    price: "11.99",
    color: "text-red-600",
    badge: null,
    features: ["Sin Publicidad", "YouTube Music Incluido", "Reproducción en 2do plano", "Contenido Original"],
    iconLetter: "Y"
  },
  {
    id: 3,
    name: "Disney+ Bundle",
    price: "13.99",
    color: "text-blue-500",
    badge: "Oferta",
    features: ["Disney, Pixar, Marvel", "Star+ Incluido", "IMAX Enhanced", "7 Perfiles creados"],
    iconLetter: "D"
  },
  {
    id: 4,
    name: "Spotify Duo",
    price: "9.99",
    color: "text-green-500",
    badge: null,
    features: ["2 Cuentas Premium", "Música sin conexión", "Sin anuncios", "Calidad de audio alta"],
    iconLetter: "S"
  },
  {
      id: 5,
      name: "Prime Video",
      price: "8.99",
      color: "text-blue-400",
      badge: null,
      features: ["Envíos Gratis Amazon", "Prime Video", "Prime Gaming", "Sin anuncios"],
      iconLetter: "P"
    },
    {
      id: 6,
      name: "Crunchyroll Mega",
      price: "7.99",
      color: "text-orange-500",
      badge: "Anime",
      features: ["Sin anuncios", "Simulcast con Japón", "4 Dispositivos", "Modo Offline"],
      iconLetter: "C"
    }
];

// --- Components ---

const Sidebar = ({ isOpen, onClose, activeView, setActiveView }: { isOpen: boolean, onClose: () => void, activeView: string, setActiveView: (v: string) => void }) => {
  const menuItems = [
    { id: 'store', label: 'Tienda', icon: <ShoppingBag size={20} /> },
    { id: 'clients', label: 'Clientes', icon: <Users size={20} /> },
    { id: 'users', label: 'Usuarios', icon: <User size={20} /> },
    { id: 'accounts', label: 'Mis Cuentas', icon: <FileText size={20} /> },
    { id: 'support', label: 'Soporte', icon: <LifeBuoy size={20} /> },
  ];

  const bottomItems = [
      { id: 'report', label: 'Reporta Fallo', icon: <Zap size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden" onClick={onClose} />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-64 glass-sidebar transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Logo Area */}
        <div className="h-20 flex items-center px-6 border-b border-white/5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#6C63FF] to-[#00C2FF] flex items-center justify-center font-bold text-xs mr-3 shadow-[0_0_15px_rgba(108,99,255,0.5)]">
            OP
          </div>
          <span className="font-heading font-bold text-lg tracking-wide text-white">Orbita<span className="text-[#6C63FF]">Play</span></span>
          <button onClick={onClose} className="md:hidden ml-auto text-zinc-400">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 py-6 px-4 overflow-y-auto space-y-1">
          <p className="px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Menu Principal</p>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveView(item.id); onClose(); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                ${activeView === item.id 
                  ? 'bg-[#6C63FF]/10 text-white border-l-2 border-[#6C63FF]' 
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <span className={activeView === item.id ? 'text-[#6C63FF]' : ''}>{item.icon}</span>
              {item.label}
            </button>
          ))}

          <div className="my-6 border-t border-white/5"></div>

          <p className="px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Ayuda</p>
          {bottomItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveView(item.id); onClose(); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                ${activeView === item.id 
                  ? 'bg-[#6C63FF]/10 text-white border-l-2 border-[#6C63FF]' 
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <span className={activeView === item.id ? 'text-[#6C63FF]' : ''}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* Footer / Buy Balance */}
        <div className="p-4 border-t border-white/5">
            <button className="w-full bg-gradient-to-r from-[#6C63FF] to-[#00C2FF] text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-[#6C63FF]/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                <Wallet size={18} />
                Comprar Saldo
            </button>
        </div>
      </aside>
    </>
  );
};

const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  return (
    <header className="fixed top-0 left-0 md:left-64 right-0 h-20 glass-nav z-30 flex items-center justify-between px-6 md:px-8">
       {/* Left: Mobile Toggle & Search */}
       <div className="flex items-center gap-4">
          <button onClick={onMenuClick} className="md:hidden text-zinc-400 hover:text-white">
             <Menu size={24} />
          </button>
          <div className="hidden md:flex items-center gap-2 bg-white/5 px-3 py-2 rounded-full border border-white/10 w-64 focus-within:border-[#6C63FF]/50 transition-colors">
             <Search size={16} className="text-zinc-500" />
             <input type="text" placeholder="Buscar producto..." className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-500" />
          </div>
       </div>

       {/* Right: Actions */}
       <div className="flex items-center gap-6">
          {/* Balance */}
          <div className="hidden sm:flex flex-col items-end mr-2">
             <span className="text-[10px] text-zinc-400 uppercase tracking-wider">Tu Saldo</span>
             <span className="font-mono font-bold text-[#00C2FF]">$540.50 USD</span>
          </div>

          <div className="h-8 w-px bg-white/10 hidden sm:block"></div>

          {/* Icons */}
          <button className="relative text-zinc-400 hover:text-white transition-colors">
             <Bell size={20} />
             <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Profile */}
          <div className="flex items-center gap-3 pl-2 border-l border-white/0 sm:border-white/10">
              <div className="w-8 h-8 rounded-full bg-zinc-700 overflow-hidden border border-white/20">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
              </div>
              <div className="hidden md:block">
                  <p className="text-sm font-medium">Admin User</p>
                  <p className="text-xs text-zinc-500">Premium</p>
              </div>
          </div>

          <button className="text-zinc-500 hover:text-red-400 transition-colors ml-2" title="Cerrar Sesión">
             <LogOut size={18} />
          </button>
       </div>
    </header>
  );
};

const ProductCard = ({ product }: { product: Product }) => (
  <div className="glass-panel rounded-2xl p-6 relative group hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full">
      {/* Inner Glow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10"></div>
      
      {product.badge && (
          <div className="absolute top-4 right-4 bg-[#6C63FF] text-[10px] font-bold px-2 py-1 rounded text-white uppercase tracking-wider shadow-lg">
              {product.badge}
          </div>
      )}

      <div className="flex items-center gap-4 mb-6">
          <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-3xl font-bold ${product.color} shadow-inner`}>
              {product.iconLetter}
          </div>
          <div>
              <h3 className="font-heading font-bold text-lg leading-tight">{product.name}</h3>
              <p className="text-xs text-[#A1A1A1]">Suscripción Mensual</p>
          </div>
      </div>

      <div className="mb-6">
          <span className="text-3xl font-extrabold text-white">${product.price}</span>
          <span className="text-[#A1A1A1] text-sm"> / mes</span>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
          {product.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                  <Check size={16} className="text-[#00C2FF] mt-0.5 shrink-0" />
                  {feature}
              </li>
          ))}
      </ul>

      <button className="w-full py-3 rounded-lg bg-[#6C63FF] hover:bg-[#5851cf] text-white font-bold text-sm transition-colors shadow-lg shadow-[#6C63FF]/20 mt-auto flex items-center justify-center gap-2 group-hover:gap-3">
          Adquirir
          <ChevronRight size={16} className="transition-all" />
      </button>
  </div>
);

const Hero = () => {
    return (
        <div className="relative rounded-3xl overflow-hidden glass-panel border-none mb-12">
            {/* Background Blob Animation inside Hero */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#6C63FF] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#00C2FF] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>

            <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 text-center md:text-left">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-[#00C2FF]/30 mb-6">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#00C2FF]">Promoción Semanal</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-heading font-extrabold leading-tight mb-4">
                        Pack Streaming <br/>
                        <span className="text-gradient">Ultimate 2024</span>
                    </h1>
                    <p className="text-zinc-400 text-lg mb-8 max-w-lg leading-relaxed">
                        Obtén Netflix, Disney+ y HBO Max en un solo paquete con un 30% de descuento adicional esta semana.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <button className="px-8 py-3.5 rounded-lg bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-colors">
                            Ver Oferta
                        </button>
                        <button className="px-8 py-3.5 rounded-lg border border-white/20 text-white font-semibold text-sm hover:bg-white/5 transition-colors">
                            Más Detalles
                        </button>
                    </div>
                </div>

                <div className="hidden md:flex relative w-80 h-64 items-center justify-center">
                    {/* Floating Cards Graphic */}
                    <div className="absolute w-48 h-32 bg-zinc-800 rounded-lg border border-white/10 shadow-2xl transform -rotate-12 -translate-x-12 translate-y-4 flex items-center justify-center z-10">
                        <span className="font-bold text-2xl text-red-500">N</span>
                    </div>
                    <div className="absolute w-48 h-32 bg-zinc-800 rounded-lg border border-white/10 shadow-2xl transform rotate-12 translate-x-12 translate-y-4 flex items-center justify-center z-10">
                        <span className="font-bold text-2xl text-blue-500">D+</span>
                    </div>
                    <div className="absolute w-52 h-36 bg-zinc-900 rounded-xl border border-white/20 shadow-2xl shadow-[#6C63FF]/20 flex flex-col items-center justify-center z-20">
                        <div className="w-12 h-12 rounded-full bg-[#6C63FF] flex items-center justify-center mb-2">
                             <Play size={20} fill="white" className="ml-1" />
                        </div>
                        <span className="font-bold text-sm">Todo en Uno</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- Main App Component ---

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('store');

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="blob blob-purple top-0 left-0 -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
          <div className="blob blob-cyan bottom-0 right-0 translate-x-1/4 translate-y-1/4 animation-delay-2000 opacity-20"></div>
      </div>

      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        activeView={activeView}
        setActiveView={setActiveView}
      />

      <Header onMenuClick={() => setSidebarOpen(true)} />

      {/* Main Layout Content */}
      <main className="pt-20 md:ml-64 min-h-screen relative z-0">
        <div className="max-w-7xl mx-auto p-6 md:p-8">
            
            {activeView === 'store' && (
                <div className="animate-fade-in">
                    <Hero />
                    
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold font-heading">Catálogo de Servicios</h2>
                            <p className="text-zinc-500 text-sm">Explora nuestras membresías premium</p>
                        </div>
                        <div className="hidden md:flex gap-2">
                            {['Todos', 'Video', 'Música', 'Gaming'].map(cat => (
                                <button key={cat} className="px-4 py-1.5 rounded-full border border-white/10 text-xs font-medium hover:bg-white/10 transition-colors first:bg-[#6C63FF] first:border-[#6C63FF]">
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                        {PRODUCTS.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/5 pt-12">
                        {[
                            { icon: ShieldCheck, title: "Garantía Total", desc: "Soporte activo durante toda la duración de tu plan." },
                            { icon: Zap, title: "Entrega Inmediata", desc: "Recibe tus credenciales al instante tras el pago." },
                            { icon: Headset, title: "Soporte 24/7", desc: "Resolvemos tus dudas en cualquier momento." }
                        ].map((feature, i) => (
                            <div key={i} className="flex gap-4 items-start p-4 rounded-xl hover:bg-white/5 transition-colors">
                                <div className="p-3 bg-white/5 rounded-lg text-[#00C2FF]">
                                    <feature.icon size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm mb-1">{feature.title}</h3>
                                    <p className="text-xs text-zinc-400 leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeView !== 'store' && (
                <div className="h-[60vh] flex flex-col items-center justify-center text-center animate-fade-in glass-panel rounded-3xl">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                        <LifeBuoy className="text-zinc-600" size={32} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Sección en Construcción</h2>
                    <p className="text-zinc-500 max-w-md">
                        Estamos trabajando en el módulo de <span className="text-[#6C63FF] font-bold capitalize">{activeView}</span>. <br/>
                        Pronto estará disponible.
                    </p>
                    <button 
                        onClick={() => setActiveView('store')}
                        className="mt-6 px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors"
                    >
                        Volver a la Tienda
                    </button>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
