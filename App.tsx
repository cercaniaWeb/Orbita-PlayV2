/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useMemo } from 'react';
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
  Search,
  Plus,
  Tv,
  Smartphone,
  Music,
  LayoutGrid,
  Star,
  LayoutDashboard,
  Clock,
  HeartHandshake,
  Ticket
} from 'lucide-react';
import { Product, Role, ViewState } from './types';

import { supabase } from './supabase/client';
import { CartProvider, useCart } from './context/CartContext';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';

const NavbarCartInfo = () => {
    const { cart, setIsCartOpen } = useCart();
    return (
        <button 
           onClick={() => setIsCartOpen(true)}
           className="relative p-2 hover:bg-white/10 rounded-full transition-colors mr-2"
        >
            <ShoppingBag size={20} className="text-zinc-400 hover:text-white" />
            {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#00C2FF] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-lg">
                   {cart.length}
                </span>
            )}
        </button>
    );
};

// --- Full Data from PDF ---
// --- Full Data from PDF ---
const PRODUCTS_DATA: Product[] = [
  // Televisión en vivo
  { id: 101, name: "IPTV Mi Entretenimiento", category: "Televisión en vivo", priceClient: 67.20, priceWholesaler: 52.50, features: ["Canales en vivo", "HD/FHD"], iconLetter: "IP" },
  { id: 102, name: "StellaTV", category: "Televisión en vivo", priceClient: 72.48, priceWholesaler: 56.62, features: ["Estabilidad Alta"], iconLetter: "S" },
  { id: 103, name: "Activación App Duplex 1 año", category: "Televisión en vivo", priceClient: 76.80, priceWholesaler: 60.00, features: ["Licencia Anual"], iconLetter: "D" },
  { id: 104, name: "Telelatino Completo", category: "Televisión en vivo", priceClient: 72.00, priceWholesaler: 56.25, features: ["VOD incluido"], iconLetter: "T" },
  { id: 105, name: "Flujo Tv 1 mes", category: "Televisión en vivo", priceClient: 86.40, priceWholesaler: 67.50, features: ["1 Dispositivo"], iconLetter: "F" },
  { id: 106, name: "Flujo Tv 3 meses", category: "Televisión en vivo", priceClient: 254.40, priceWholesaler: 198.75, features: ["Ahorro trimestral"], iconLetter: "F" },
  { id: 107, name: "Flujo Tv 12 meses", category: "Televisión en vivo", priceClient: 998.40, priceWholesaler: 780.00, features: ["Plan Anual"], iconLetter: "F" },
  { id: 108, name: "Flujo Tv 6 mas 1", category: "Televisión en vivo", priceClient: 504.00, priceWholesaler: 393.75, features: ["Promo 6+1"], iconLetter: "F" },
  { id: 109, name: "IPTVP3 completo", category: "Televisión en vivo", priceClient: 61.92, priceWholesaler: 48.37, features: ["Económico"], iconLetter: "P3" },
  { id: 110, name: "IPTV3 completo 6 meses", category: "Televisión en vivo", priceClient: 326.40, priceWholesaler: 255.00, features: ["Semestral"], iconLetter: "P3" },
  { id: 111, name: "IPTV PREMIUM", category: "Televisión en vivo", priceClient: 86.40, priceWholesaler: 67.50, features: ["Alta Calidad"], iconLetter: "PR" },
    // Bulk Flujo TV
  { id: 115, name: "Flujo Tv 50 créditos", category: "Paneles", priceClient: 3120.00, priceWholesaler: 2437.50, features: ["Panel Reseller"], iconLetter: "F" },
  { id: 116, name: "Flujo Tv 100 créditos", category: "Paneles", priceClient: 6048.00, priceWholesaler: 4725.00, features: ["Panel Reseller"], iconLetter: "F" },
  { id: 117, name: "Flujo Tv 200 créditos", category: "Paneles", priceClient: 11520.00, priceWholesaler: 9000.00, features: ["Panel Reseller"], iconLetter: "F" },
  { id: 118, name: "Flujo Tv 300 créditos", category: "Paneles", priceClient: 17040.00, priceWholesaler: 13312.50, features: ["Panel Reseller"], iconLetter: "F" },
  { id: 119, name: "Flujo Tv 500 créditos", category: "Paneles", priceClient: 26880.00, priceWholesaler: 21000.00, features: ["Panel Mayorista"], iconLetter: "F" },
  { id: 120, name: "Flujo Tv 1000+100", category: "Paneles", priceClient: 51840.00, priceWholesaler: 40500.00, features: ["Panel Master"], iconLetter: "F" },

  // Cuentas Completas
  { id: 201, name: "Jellyfin adultos completo", category: "Cuentas completas", priceClient: 115.20, priceWholesaler: 90.00, iconLetter: "J" },
  { id: 202, name: "Plex 7 meses", category: "Cuentas completas", priceClient: 408.00, priceWholesaler: 318.75, iconLetter: "Px" },
  { id: 203, name: "Plex 3 meses", category: "Cuentas completas", priceClient: 199.20, priceWholesaler: 155.62, iconLetter: "Px" },
  { id: 204, name: "Amazon Prime Completa", category: "Cuentas completas", priceClient: 50.40, priceWholesaler: 39.37, iconLetter: "A" },
  { id: 205, name: "Disney+ Estándar Completa", category: "Cuentas completas", priceClient: 79.20, priceWholesaler: 61.87, iconLetter: "D" },
  { id: 206, name: "Max básico con anuncios", category: "Cuentas completas", priceClient: 41.28, priceWholesaler: 32.25, iconLetter: "M" },
  { id: 207, name: "Max Completa Estándar", category: "Cuentas completas", priceClient: 55.20, priceWholesaler: 43.12, iconLetter: "M" },
  { id: 208, name: "Universal +", category: "Cuentas completas", priceClient: 38.40, priceWholesaler: 30.00, iconLetter: "U" },
  { id: 209, name: "Paramount+ Estándar Completo", category: "Cuentas completas", priceClient: 40.80, priceWholesaler: 31.87, iconLetter: "P" },
  { id: 210, name: "Crunchyroll Mega Fan", category: "Cuentas completas", priceClient: 36.00, priceWholesaler: 28.12, iconLetter: "C" },
  { id: 211, name: "Apple TV", category: "Cuentas completas", priceClient: 76.80, priceWholesaler: 60.00, iconLetter: "Ap" },
  { id: 212, name: "Vix+ completo", category: "Cuentas completas", priceClient: 48.00, priceWholesaler: 37.50, iconLetter: "V" },
  { id: 213, name: "Viki Rakuten", category: "Cuentas completas", priceClient: 72.00, priceWholesaler: 56.25, iconLetter: "Vk" },

  // Cuentas Perfiladas
  { id: 301, name: "Jellyfin perfil", category: "Cuentas perfiladas", priceClient: 36.00, priceWholesaler: 28.12, iconLetter: "J" },
  { id: 302, name: "Plex 1 Pantalla", category: "Cuentas perfiladas", priceClient: 36.00, priceWholesaler: 28.12, iconLetter: "Px" },
  { id: 303, name: "Plex 4 pantallas", category: "Cuentas perfiladas", priceClient: 72.00, priceWholesaler: 56.25, iconLetter: "Px" },
  { id: 304, name: "Netflix 1 Perfil no renovable", category: "Cuentas perfiladas", priceClient: 55.68, priceWholesaler: 43.50, iconLetter: "N" },
  { id: 305, name: "Netflix 1 Perfil renovable", category: "Cuentas perfiladas", priceClient: 55.68, priceWholesaler: 43.50, iconLetter: "N" },
  { id: 306, name: "Amazon Prime 1 perfil", category: "Cuentas perfiladas", priceClient: 24.00, priceWholesaler: 18.75, iconLetter: "A" },
  { id: 307, name: "Disney 1 perfil estándar", category: "Cuentas perfiladas", priceClient: 33.60, priceWholesaler: 26.25, iconLetter: "D" },
  { id: 308, name: "Max 1 perfil", category: "Cuentas perfiladas", priceClient: 28.80, priceWholesaler: 22.50, iconLetter: "M" },
  { id: 309, name: "Universal + 1 perfil", category: "Cuentas perfiladas", priceClient: 16.80, priceWholesaler: 13.12, iconLetter: "U" },
  { id: 310, name: "Paramount+ Estándar 1 perfil", category: "Cuentas perfiladas", priceClient: 19.20, priceWholesaler: 15.00, iconLetter: "P" },
  { id: 311, name: "Crunchyroll Mega Fan 1 perfil", category: "Cuentas perfiladas", priceClient: 19.20, priceWholesaler: 15.00, iconLetter: "C" },
  { id: 312, name: "Vix perfilada", category: "Cuentas perfiladas", priceClient: 19.20, priceWholesaler: 15.00, iconLetter: "V" },
  { id: 313, name: "Viki Rakuten 1 perfil", category: "Cuentas perfiladas", priceClient: 28.80, priceWholesaler: 22.50, iconLetter: "Vk" },

  // Paneles
  { id: 450, name: "Panel StellaTV 30cd", category: "Paneles", priceClient: 1824.00, priceWholesaler: 1425.00, iconLetter: "S" },
  { id: 451, name: "Panel Telelatino 10 créditos", category: "Paneles", priceClient: 576.00, priceWholesaler: 450.00, iconLetter: "T" },
  { id: 452, name: "Panel Telelatino 30 créditos", category: "Paneles", priceClient: 1680.00, priceWholesaler: 1312.50, iconLetter: "T" },
  { id: 453, name: "Panel Telelatino 50 creditos", category: "Paneles", priceClient: 2616.00, priceWholesaler: 2043.75, iconLetter: "T" },
  { id: 454, name: "Panel Iptv", category: "Paneles", priceClient: 504.00, priceWholesaler: 393.75, iconLetter: "I" },

  // Música
  { id: 501, name: "YouTube 1 mes", category: "Música", priceClient: 38.40, priceWholesaler: 30.00, iconLetter: "Y" },
  { id: 502, name: "Deezer 1 mes", category: "Música", priceClient: 41.28, priceWholesaler: 32.25, iconLetter: "Dz" },

  // Otros
  { id: 601, name: "Platzi 1 mes", category: "Otros", priceClient: 504.00, priceWholesaler: 393.75, iconLetter: "Pl" },
  { id: 602, name: "Platzi 2 meses", category: "Otros", priceClient: 998.40, priceWholesaler: 780.00, iconLetter: "Pl" },
  { id: 603, name: "Platzi 3 meses", category: "Otros", priceClient: 1488.00, priceWholesaler: 1162.50, iconLetter: "Pl" },
  { id: 604, name: "Canva premium", category: "Otros", priceClient: 36.00, priceWholesaler: 28.12, iconLetter: "Ca" },
  { id: 605, name: "Office 365 x 1 año", category: "Otros", priceClient: 201.60, priceWholesaler: 157.50, iconLetter: "Of" },
  { id: 606, name: "Canva premium 12 meses", category: "Otros", priceClient: 172.80, priceWholesaler: 135.00, iconLetter: "Ca" },
  { id: 607, name: "Canva premium 3 meses", category: "Otros", priceClient: 81.60, priceWholesaler: 63.75, iconLetter: "Ca" },
  { id: 608, name: "Boleta procinal 2D", category: "Otros", priceClient: 69.60, priceWholesaler: 54.37, iconLetter: "B" },
  { id: 609, name: "Chat Gpt PLUS 5.1", category: "Otros", priceClient: 132.00, priceWholesaler: 103.12, iconLetter: "AI" },

  // Promociones
  { id: 701, name: "Combo Max + Disney", category: "Promociones", priceClient: 76.80, priceWholesaler: 60.00, badge: "Promo", iconLetter: "C" },
  { id: 702, name: "Combo Max + Disney + Prime", category: "Promociones", priceClient: 96.00, priceWholesaler: 75.00, badge: "Super", iconLetter: "C" },
  { id: 703, name: "Combo Netflix + Max + Disney", category: "Promociones", priceClient: 144.00, priceWholesaler: 112.50, badge: "Top", iconLetter: "C" },

  // Combos
  { id: 801, name: "Combo 1 perfil Netflix y Crunchyroll", category: "Combos", priceClient: 50.40, priceWholesaler: 39.37, iconLetter: "C" },
  { id: 802, name: "Combo Netflix y Prime", category: "Combos", priceClient: 69.60, priceWholesaler: 54.37, iconLetter: "C" },
  { id: 803, name: "Combo 1 perfil Netflix y Vix", category: "Combos", priceClient: 50.40, priceWholesaler: 39.37, iconLetter: "C" },
  { id: 804, name: "Combo Max y Paramount", category: "Combos", priceClient: 85.44, priceWholesaler: 66.75, iconLetter: "C" },
  { id: 805, name: "Combo Netflix y Max", category: "Combos", priceClient: 50.40, priceWholesaler: 39.37, iconLetter: "C" },
  { id: 806, name: "Combo Netflix + Paramount", category: "Combos", priceClient: 84.00, priceWholesaler: 65.62, iconLetter: "C" },
  { id: 807, name: "Combo Netflix Crunchy", category: "Combos", priceClient: 81.60, priceWholesaler: 63.75, iconLetter: "C" },
  { id: 808, name: "Combo Net, Max y Prime", category: "Combos", priceClient: 86.40, priceWholesaler: 67.50, iconLetter: "C" },
  { id: 809, name: "Combo Net, Vix, Pri, Paramount", category: "Combos", priceClient: 93.60, priceWholesaler: 73.12, iconLetter: "C" },

  // Destacados
  { id: 901, name: "Jelly1pXXX", category: "Destacados", priceClient: 55.20, priceWholesaler: 43.12, iconLetter: "X" },
  { id: 902, name: "Porn Hub", category: "Destacados", priceClient: 81.60, priceWholesaler: 63.75, iconLetter: "PH" }
];

const CATEGORIES = [
  { id: 'all', label: 'Todo' },
  { id: 'Televisión en vivo', label: 'TV en Vivo', icon: Tv },
  { id: 'Cuentas completas', label: 'Cuentas Completas', icon: Users },
  { id: 'Cuentas perfiladas', label: 'Perfiles', icon: User },
  { id: 'Combos', label: 'Combos', icon: LayoutGrid },
  { id: 'Paneles', label: 'Paneles', icon: Smartphone },
  { id: 'Música', label: 'Música', icon: Music },
  { id: 'Promociones', label: 'Promociones', icon: Ticket },
  { id: 'Destacados', label: 'Destacados', icon: Star },
  { id: 'Otros', label: 'Otros', icon: Zap },
];

const FEATURED_IDS = [206, 402, 107, 202]; // Netflix, Combo, Flujo TV Anual, Plex

// --- Components ---

const Sidebar = ({ isOpen, onClose, activeView, setActiveView }: { isOpen: boolean, onClose: () => void, activeView: string, setActiveView: (v: string) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Inicio', icon: <LayoutDashboard size={20} /> },
    { id: 'store', label: 'Mi Tienda', icon: <ShoppingBag size={20} /> },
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

      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-64 glass-sidebar transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Logo Area */}
        <div className="h-24 flex items-center px-6 border-b border-white/5">
          <div className="relative w-14 h-14 mr-3 flex items-center justify-center">
             <img src="/logo.png" alt="Logo" className="w-full h-full object-contain relative z-10 filter drop-shadow-[0_0_10px_rgba(108,99,255,0.5)]" />
          </div>
          <span className="font-heading font-bold text-2xl tracking-wide text-white">Orbita<span className="text-[#6C63FF]">Play</span></span>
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
            <button className="w-full bg-gradient-to-r from-[#6C63FF] to-[#00C2FF] text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-[#6C63FF]/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 group">
                <Wallet size={18} className="group-hover:rotate-12 transition-transform" />
                Comprar Saldo
            </button>
        </div>
      </aside>
    </>
  );
};

const Header = ({ onMenuClick, role }: { onMenuClick: () => void, role: Role }) => {
  return (
    <header className="fixed top-0 left-0 md:left-64 right-0 h-20 glass-nav z-30 flex items-center justify-between px-6 md:px-8">
       {/* Left: Mobile Toggle & Search */}
       <div className="flex items-center gap-4 flex-1">
          <button onClick={onMenuClick} className="md:hidden text-zinc-400 hover:text-white">
             <Menu size={24} />
          </button>
          <div className="hidden md:flex items-center gap-2 bg-white/5 px-3 py-2 rounded-full border border-white/10 w-full max-w-md focus-within:border-[#6C63FF]/50 transition-colors">
             <Search size={16} className="text-zinc-500" />
             <input type="text" placeholder="Buscar..." className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-zinc-500" />
          </div>
       </div>

       {/* Right: Actions */}
       <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden lg:flex items-center gap-2 bg-zinc-900 rounded-lg p-1 border border-white/10">
              <span className="px-3 py-1 text-xs font-bold text-zinc-500 uppercase">
                  {role}
              </span>
          </div>

          <div className="hidden sm:flex flex-col items-end mr-2">
             <span className="text-[10px] text-zinc-400 uppercase tracking-wider">Tu Saldo</span>
             <span className="font-mono font-bold text-[#00C2FF]">$5,240.00 MXN</span>
          </div>

          <div className="h-8 w-px bg-white/10 hidden sm:block"></div>

          <button className="relative text-zinc-400 hover:text-white transition-colors">
             <Bell size={20} />
             <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>

          <div className="flex items-center gap-3 pl-2 border-l border-white/0 sm:border-white/10">
              <NavbarCartInfo />
              <div className="w-8 h-8 rounded-full bg-zinc-700 overflow-hidden border border-white/20">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
              </div>
              <div className="hidden md:block">
                  <p className="text-sm font-medium">Usuario</p>
                  <p className="text-xs text-zinc-500 capitalize">{role}</p>
              </div>
          </div>
          <button 
             onClick={() => supabase.auth.signOut()}
             className="text-zinc-500 hover:text-red-400 transition-colors ml-2"
          >
             <LogOut size={18} />
          </button>
       </div>
    </header>
  );
};

// ... imports


// --- Product Components with Cart Logic ---

const FeaturedProductCard: React.FC<{ product: Product, role: Role }> = ({ product, role }) => {
  const { addToCart } = useCart();
  // ... existing price logic
  const price = role === 'mayorista' ? product.priceWholesaler : product.priceClient;
  const displayPrice = price.toFixed(2);

  return (
    <div className="glass-panel rounded-2xl p-6 relative group hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10"></div>
        
        {product.badge && (
            <div className="absolute top-4 right-4 bg-[#6C63FF] text-[10px] font-bold px-2 py-1 rounded text-white uppercase tracking-wider">
                {product.badge}
            </div>
        )}

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
            <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-2xl font-bold shadow-inner border border-white/5`}>
                {product.iconLetter}
            </div>
            <div>
                <h3 className="font-bold text-lg leading-tight line-clamp-1">{product.name}</h3>
                <p className="text-xs text-[#A1A1A1]">Suscripción Mensual</p>
            </div>
        </div>

        {/* Price */}
        <div className="mb-6">
            <span className="text-3xl font-extrabold text-white">${displayPrice}</span>
            <span className="text-[#A1A1A1] text-sm"> / mes</span>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8 flex-1">
             {product.features && product.features.slice(0, 3).map((f, i) => (
               <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <Check size={16} className="text-[#00C2FF] mt-0.5 shrink-0" />
                  <span className="line-clamp-2">{f}</span>
               </li>
             ))}
             {!product.features && <div className="h-12"></div>}
        </ul>

        {/* Button */}
        <button 
            onClick={() => addToCart(product, role)}
            className="w-full py-3 rounded-lg bg-[#6C63FF] hover:bg-[#5851cf] text-white font-bold text-sm transition-colors shadow-lg shadow-[#6C63FF]/20 mt-auto flex items-center justify-center gap-2"
        >
            Adquirir Ahora
        </button>
    </div>
  );
}

// 1. Store Grid Style (Compact, Efficient) - Redesigned to match ver1
const ProductCard: React.FC<{ product: Product, role: Role }> = ({ product, role }) => {
    const { addToCart } = useCart();
    const price = role === 'mayorista' ? product.priceWholesaler : product.priceClient;
    const isWholesale = role === 'mayorista';

    return (
        <div className="glass-panel rounded-2xl p-6 relative group hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full">
            {/* Inner Glow on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10"></div>
            
            {product.badge && (
                <div className="absolute top-4 right-4 bg-[#6C63FF] text-[10px] font-bold px-2 py-1 rounded text-white uppercase tracking-wider shadow-lg z-10">
                    {product.badge}
                </div>
            )}

            {/* Header: Icon + Name */}
            <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-2xl font-bold text-white shadow-inner border border-white/5`}>
                    {product.iconLetter}
                </div>
                <div>
                    <h3 className="font-heading font-bold text-lg leading-tight group-hover:text-[#6C63FF] transition-colors line-clamp-2">{product.name}</h3>
                    <div className="flex items-center gap-2">
                        <p className="text-xs text-[#A1A1A1]">{product.category}</p>
                        {isWholesale && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#00C2FF]/10 text-[#00C2FF] border border-[#00C2FF]/20">Mayorista</span>}
                    </div>
                </div>
            </div>

            {/* Price */}
            <div className="mb-6">
                <span className="text-3xl font-extrabold text-white">${price.toFixed(2)}</span>
                <span className="text-[#A1A1A1] text-sm"> / mes</span>
            </div>

            {/* Features (if any) or Spacer */}
            {product.features && product.features.length > 0 ? (
                <ul className="space-y-3 mb-8 flex-1">
                    {product.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                            <Check size={16} className="text-[#00C2FF] mt-0.5 shrink-0" />
                            <span className="line-clamp-2">{feature}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="flex-1 mb-8 min-h-[50px]"></div>
            )}

            {/* Button */}
            <button 
                onClick={() => addToCart(product, role)}
                className="w-full py-3 rounded-lg bg-[#6C63FF] hover:bg-[#5851cf] text-white font-bold text-sm transition-colors shadow-lg shadow-[#6C63FF]/20 mt-auto flex items-center justify-center gap-2 group-hover:gap-3"
            >
                Adquirir
                <ChevronRight size={16} className="transition-all" />
            </button>
        </div>
    );
}



const StoreHero = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Main Hero: Series Premieres */}
            <div className="lg:col-span-2 relative rounded-3xl overflow-hidden glass-panel border-none h-64 md:h-80 group">
                 <div className="absolute inset-0 bg-gradient-to-r from-black/99 via-black/50 to-transparent z-10"></div>
                 <img src="https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=2669&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="Series" />
                 <div className="absolute top-0 right-0 w-96 h-96 bg-[#6C63FF] rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-float"></div>

                 <div className="relative z-20 p-8 h-full flex flex-col justify-center items-start">
                     <span className="inline-block px-3 py-1 rounded-full bg-[#E50914] text-white text-[10px] font-bold uppercase tracking-wider mb-4">Estreno Global</span>
                     <h2 className="text-4xl md:text-5xl font-heading font-extrabold leading-tight mb-4">
                         La Casa del <br/>
                         <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E50914] to-orange-500">Streaming</span>
                     </h2>
                     <p className="text-zinc-300 text-sm md:text-base max-w-md mb-6">
                         Disfruta de las series más aclamadas de la temporada. Disponibles ahora en cuentas completas y perfiles.
                     </p>
                     <button className="px-6 py-2.5 rounded-lg bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-colors flex items-center gap-2">
                         <Play size={16} fill="black" /> Ver Catálogo
                     </button>
                 </div>
            </div>

            {/* Side Promos (Right Column) */}
            <div className="hidden lg:flex flex-col gap-6 h-80">
                {/* Promo 1 */}
                <div className="flex-1 rounded-2xl glass-panel p-5 relative overflow-hidden group hover:border-[#00C2FF]/50 transition-colors">
                     <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#00C2FF] rounded-full blur-2xl opacity-20"></div>
                     <div className="relative z-10">
                         <div className="flex justify-between items-start mb-2">
                             <div className="bg-[#00C2FF]/20 text-[#00C2FF] p-2 rounded-lg"><Zap size={20}/></div>
                             <span className="text-xs font-bold text-green-400">-30% OFF</span>
                         </div>
                         <h3 className="font-bold text-lg mb-1">Combos Plus</h3>
                         <p className="text-xs text-zinc-400 mb-3">Disney+ y Star+ al mejor precio mayorista.</p>
                         <button className="text-xs font-bold text-[#00C2FF] hover:text-white transition-colors flex items-center gap-1">
                             Ver Oferta <ChevronRight size={12}/>
                         </button>
                     </div>
                </div>

                {/* Promo 2 */}
                <div className="flex-1 rounded-2xl glass-panel p-5 relative overflow-hidden group hover:border-[#6C63FF]/50 transition-colors">
                     <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-[#6C63FF] rounded-full blur-2xl opacity-20"></div>
                     <div className="relative z-10">
                         <div className="flex justify-between items-start mb-2">
                             <div className="bg-[#6C63FF]/20 text-[#6C63FF] p-2 rounded-lg"><Star size={20}/></div>
                             <span className="text-xs font-bold text-[#6C63FF]">NUEVO</span>
                         </div>
                         <h3 className="font-bold text-lg mb-1">Paneles IPTV</h3>
                         <p className="text-xs text-zinc-400 mb-3">Gestiona tus propios clientes con Flujo TV.</p>
                         <button className="text-xs font-bold text-[#6C63FF] hover:text-white transition-colors flex items-center gap-1">
                             Explorar <ChevronRight size={12}/>
                         </button>
                     </div>
                </div>
            </div>
        </div>
    );
}

const InfoSection = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 border-t border-white/5 pt-12">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-[#6C63FF]/30 transition-colors">
            <div className="w-12 h-12 rounded-full bg-[#6C63FF]/20 flex items-center justify-center text-[#6C63FF] mb-4">
                <ShieldCheck size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Garantía Asegurada</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
                Todas nuestras cuentas cuentan con garantía de reemplazo durante el periodo contratado. Compra con total confianza.
            </p>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-[#00C2FF]/30 transition-colors">
            <div className="w-12 h-12 rounded-full bg-[#00C2FF]/20 flex items-center justify-center text-[#00C2FF] mb-4">
                <Clock size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Entrega Automática</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
                Nuestro sistema procesa tu pedido al instante. Recibe tus credenciales en tu panel y correo electrónico en segundos.
            </p>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-green-500/30 transition-colors">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-4">
                <HeartHandshake size={24} />
            </div>
            <h3 className="font-bold text-lg mb-2">Soporte Dedicado</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
                ¿Tienes problemas? Nuestro equipo de soporte está disponible 24/7 para resolver cualquier inconveniente técnico.
            </p>
        </div>
    </div>
);

// --- Main App Component ---

import { useAuth } from './hooks/useAuth';
import Login from './components/Login';
import SupportView from './components/SupportView';
import { Loader2 } from 'lucide-react';

// ... (keep exports and local consts if needed, or just insert imports at top)

function AppContent() {
  const { session, role, balance, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState<ViewState>('dashboard');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false); // Checkout switch

  // Filter products based on selected category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS_DATA;
    return PRODUCTS_DATA.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  // Featured products for Home
  const featuredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter(p => FEATURED_IDS.includes(p.id));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <Loader2 className="animate-spin text-[#6C63FF]" size={40} />
      </div>
    );
  }

  if (!session) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="blob blob-purple top-0 left-0 -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
          <div className="blob blob-cyan bottom-0 right-0 translate-x-1/4 translate-y-1/4 animation-delay-2000 opacity-20"></div>
      </div>

      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        activeView={activeView}
        setActiveView={(v) => setActiveView(v as ViewState)}
      />

      <Header 
        onMenuClick={() => setSidebarOpen(true)} 
        role={role}
      />

      {/* Main Layout Content */}
      <main className="pt-20 md:ml-64 min-h-screen relative z-10">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
            
            {/* --- DASHBOARD / INICIO VIEW --- */}
            {activeView === 'dashboard' && (
                <div className="animate-fade-in pb-12">
                     <h1 className="text-2xl md:text-3xl font-heading font-bold mb-8">Inicio</h1>
                     
                     <StoreHero />

                     <div className="mb-8">
                        <div className="flex items-center gap-2 mb-6">
                            <Star className="text-[#E50914]" fill="#E50914" size={24} />
                            <h2 className="text-2xl font-bold font-heading">Productos Estelares</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featuredProducts.map(product => (
                                <FeaturedProductCard key={product.id} product={product} role={role} />
                            ))}
                        </div>
                     </div>

                     <InfoSection />
                </div>
            )}

            {/* --- STORE / TIENDA VIEW --- */}
            {activeView === 'store' && (
                <div className="animate-fade-in pb-12">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-heading font-bold">Mi Tienda</h1>
                            <p className="text-zinc-500 text-sm mt-1">
                                {role === 'mayorista' ? 'Precios Mayoristas Activos' : 'Catálogo General de Productos'}
                            </p>
                        </div>
                        {role === 'admin' && (
                            <button className="flex items-center gap-2 px-4 py-2 bg-[#6C63FF] hover:bg-[#5851cf] rounded-lg text-white font-bold text-sm shadow-lg shadow-[#6C63FF]/20 transition-all hover:scale-105">
                                <Plus size={18} />
                                Nuevo Producto
                            </button>
                        )}
                    </div>
                    
                    {/* Category Filter Tabs */}
                    <div className="mb-8 overflow-x-auto pb-2 scrollbar-hide">
                        <div className="flex gap-2 min-w-max">
                            {CATEGORIES.map(cat => {
                                const Icon = cat.icon;
                                const isActive = selectedCategory === cat.id;
                                return (
                                    <button 
                                        key={cat.id} 
                                        onClick={() => setSelectedCategory(cat.id)}
                                        className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-semibold transition-all duration-200
                                            ${isActive 
                                                ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]' 
                                                : 'bg-white/5 text-zinc-400 border-white/5 hover:bg-white/10 hover:border-white/20 hover:text-white'
                                            }`}
                                    >
                                        {cat.id !== 'all' && <Icon size={14} />}
                                        {cat.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Product Grid */}
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} role={role} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 text-zinc-500 bg-white/5 rounded-2xl border border-dashed border-white/10">
                            <p>No se encontraron productos en esta categoría.</p>
                        </div>
                    )}
                </div>
            )}

            {/* --- SUPPORT VIEW --- */}
            {activeView === 'support' && <SupportView />}

            {/* Placeholder for other views */}
            {activeView !== 'store' && activeView !== 'dashboard' && activeView !== 'support' && (
                <div className="h-[60vh] flex flex-col items-center justify-center text-center animate-fade-in glass-panel rounded-3xl border border-white/5">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-900 border border-white/10 flex items-center justify-center mb-6 shadow-xl">
                        {activeView === 'clients' && <Users className="text-[#6C63FF]" size={32} />}
                        {activeView === 'users' && <User className="text-[#00C2FF]" size={32} />}
                        {activeView === 'accounts' && <FileText className="text-green-500" size={32} />}
                        {activeView === 'support' && <LifeBuoy className="text-orange-500" size={32} />}
                        {activeView === 'report' && <Zap className="text-yellow-500" size={32} />}
                    </div>
                    <h2 className="text-2xl font-bold mb-2 font-heading capitalize">{activeView}</h2>
                    <p className="text-zinc-500 max-w-md">
                        Módulo en desarrollo. Próximamente podrás gestionar toda la información de <span className="text-white font-medium">{activeView}</span> aquí.
                    </p>
                    <button 
                        onClick={() => setActiveView('store')}
                        className="mt-8 px-6 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors"
                    >
                        Volver a la Tienda
                    </button>
                </div>
            )}
        </div>
      </main>
      
      {/* Cart Drawer & Checkout Modal */}
      <CartDrawer onCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal 
         isOpen={isCheckoutOpen} 
         onClose={() => setIsCheckoutOpen(false)} 
         role={role}
         userBalance={balance}
      />
    </div>
  );
}

export default function App() {
    return (
        <CartProvider>
            <AppContent />
        </CartProvider>
    );
}
