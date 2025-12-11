import React, { useState } from 'react';
import { X, Calendar, User, CreditCard, Landmark, Store, Wallet, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { Role, PaymentMethod } from '../types';
import { useCart } from '../context/CartContext';
import { supabase } from '../supabase/client';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: Role;
  userBalance?: number; // Only for mayorista
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, role, userBalance = 0 }) => {
  const { cart, total, clearCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePayment = async () => {
    if (!selectedMethod) {
      setError('Por favor selecciona un método de pago');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (selectedMethod === 'balance') {
        if (userBalance < total) {
          throw new Error('Saldo insuficiente. Por favor recarga tu cuenta.');
        }
        
        // --- REAL TRANSACTION LOGIC WOULD GO HERE ---
        // 1. Deduct from profile balance
        // 2. Insert into orders table
        // 3. Insert order_items
        
        // For demo purposes, we simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Simulating DB Update (Client side for demo only - dangerous in prod)
        // const { error: profileError } = await supabase.from('profiles').update({ balance: userBalance - total }).eq('id', userId);
        
      } else {
        // Handle Gateway payments (Stripe/OXXO)
        await new Promise(resolve => setTimeout(resolve, 2000));
      }

      setSuccess(true);
      clearCart();
    } catch (err: any) {
      setError(err.message || 'Error al procesar el pago');
    } finally {
      setLoading(false);
    }
  };

  const renderSuccess = () => (
    <div className="text-center py-12">
      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
        <CheckCircle size={40} />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">¡Pago Exitoso!</h3>
      <p className="text-zinc-400 mb-8">Tu orden ha sido procesada correctamente.</p>
      <button 
        onClick={onClose}
        className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium transition-colors"
      >
        Cerrar
      </button>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="glass-modal w-full max-w-lg rounded-2xl relative shadow-2xl border border-white/10 bg-[#141414] overflow-hidden">
        
        {!success && (
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
             <h3 className="text-xl font-bold">Checkout</h3>
             <button onClick={onClose} className="text-zinc-400 hover:text-white"><X size={20} /></button>
          </div>
        )}

        <div className="p-8">
          {success ? renderSuccess() : (
            <div className="space-y-6">
               
               {/* Order Summary */}
               <div className="bg-white/5 rounded-xl p-4 flex justify-between items-center">
                  <span className="text-zinc-400">Total a Pagar</span>
                  <span className="text-3xl font-extrabold text-white">${total.toFixed(2)}</span>
               </div>

               {error && (
                 <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-500 text-sm flex items-center gap-2">
                   <AlertCircle size={16} /> {error}
                 </div>
               )}

               {/* Payment Methods */}
               <div>
                 <label className="block text-xs font-semibold uppercase text-zinc-500 mb-3 tracking-wider">Método de Pago</label>
                 <div className="grid gap-3">
                   
                   {/* Option: Balance (Only for Mayorista/Admin) */}
                   {(role === 'mayorista' || role === 'admin') && (
                     <label 
                        className={`relative flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                          selectedMethod === 'balance' 
                            ? 'bg-[#6C63FF]/10 border-[#6C63FF]' 
                            : 'bg-white/5 border-white/5 hover:bg-white/10'
                        }`}
                     >
                       <input 
                         type="radio" 
                         name="payment" 
                         className="hidden" 
                         checked={selectedMethod === 'balance'}
                         onChange={() => setSelectedMethod('balance')} 
                       />
                       <div className={`p-2 rounded-lg ${selectedMethod === 'balance' ? 'bg-[#6C63FF]' : 'bg-gray-700'} transition-colors`}>
                         <Wallet className="text-white" size={20} />
                       </div>
                       <div className="flex-1">
                         <p className="font-bold text-sm">Saldo Orbital</p>
                         <p className="text-xs text-zinc-400">Disponible: ${userBalance.toFixed(2)}</p>
                       </div>
                       {selectedMethod === 'balance' && <CheckCircle className="text-[#6C63FF]" size={20} />}
                     </label>
                   )}

                   {/* Options: Client Methods */}
                   {role === 'cliente' && (
                      <>
                        <label 
                           className={`relative flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                             selectedMethod === 'card' ? 'bg-[#6C63FF]/10 border-[#6C63FF]' : 'bg-white/5 border-white/5 hover:bg-white/10'
                           }`}
                        >
                          <input 
                            type="radio" 
                            name="payment" 
                            className="hidden"
                            checked={selectedMethod === 'card'}
                            onChange={() => setSelectedMethod('card')}
                          />
                          <div className="p-2 rounded-lg bg-indigo-600">
                            <CreditCard className="text-white" size={20} />
                          </div>
                          <div>
                            <p className="font-bold text-sm">Tarjeta Crédito/Débito</p>
                            <p className="text-xs text-zinc-400">Procesado seguro por Stripe</p>
                          </div>
                        </label>

                        <label 
                           className={`relative flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                             selectedMethod === 'transfer' ? 'bg-[#6C63FF]/10 border-[#6C63FF]' : 'bg-white/5 border-white/5 hover:bg-white/10'
                           }`}
                        >
                           <input 
                            type="radio" 
                            name="payment" 
                            className="hidden"
                            checked={selectedMethod === 'transfer'}
                            onChange={() => setSelectedMethod('transfer')}
                           />
                           <div className="p-2 rounded-lg bg-emerald-600">
                             <Landmark className="text-white" size={20} />
                           </div>
                           <div>
                             <p className="font-bold text-sm">Transferencia SPEI</p>
                             <p className="text-xs text-zinc-400">Validación manual (1-2 hrs)</p>
                           </div>
                        </label>

                        <label 
                           className={`relative flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                             selectedMethod === 'oxxo' ? 'bg-[#6C63FF]/10 border-[#6C63FF]' : 'bg-white/5 border-white/5 hover:bg-white/10'
                           }`}
                        >
                           <input 
                            type="radio" 
                            name="payment" 
                            className="hidden"
                            checked={selectedMethod === 'oxxo'}
                            onChange={() => setSelectedMethod('oxxo')}
                           />
                           <div className="p-2 rounded-lg bg-orange-500">
                             <Store className="text-white" size={20} />
                           </div>
                           <div>
                             <p className="font-bold text-sm">Pago en OXXO</p>
                             <p className="text-xs text-zinc-400">Genera tu referencia de pago</p>
                           </div>
                        </label>
                      </>
                   )}
                 </div>
               </div>

               <button 
                 onClick={handlePayment}
                 disabled={loading || !selectedMethod}
                 className="w-full py-4 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00C2FF] font-bold text-white hover:shadow-[0_0_25px_rgba(108,99,255,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
               >
                 {loading ? <Loader2 className="animate-spin" /> : 'Confirmar Pago'}
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
