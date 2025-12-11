import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onCheckout }) => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, total } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      />
      
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-[#141414] border-l border-white/10 z-50 shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingCart className="text-[#6C63FF]" />
            Tu Carrito
            <span className="text-sm bg-white/10 px-2 py-1 rounded-full text-zinc-400">
              {cart.length}
            </span>
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500">
              <ShoppingCart size={48} className="mb-4 opacity-20" />
              <p>Tu carrito está vacío</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 text-[#6C63FF] hover:underline"
              >
                Explorar Productos
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-white/5 rounded-xl p-4 flex gap-4 border border-white/5">
                <div className={`w-16 h-16 rounded-lg ${item.image ? '' : 'bg-gradient-to-br from-[#6C63FF]/20 to-[#00C2FF]/20'} flex items-center justify-center text-xl font-bold shrink-0`}>
                  {item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" /> : item.iconLetter}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-[#00C2FF] font-medium mb-2">${item.finalPrice.toFixed(2)} / mes</p>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-black/20 rounded-lg p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-xs w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500/50 hover:text-red-500 transition-colors ml-auto"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#0A0A0A]">
            <div className="flex justify-between items-center mb-6">
              <span className="text-zinc-400">Total a pagar</span>
              <span className="text-2xl font-bold text-white">${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00C2FF] font-bold text-white hover:shadow-[0_0_25px_rgba(108,99,255,0.4)] transition-all transform hover:-translate-y-1"
            >
              Proceder al Pago
            </button>
          </div>
        )}
      </div>
    </>
  );
};
