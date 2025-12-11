import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../supabase/client';
import { Ticket, TicketStatus } from '../types';
import { Loader2, Plus, AlertCircle, CheckCircle, Clock, FileText, Camera, X } from 'lucide-react';

export default function SupportView() {
  const { session } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    reason: '',
    credentials: '',
    profile_name: '',
    error_code: '',
    observations: '',
    image_url: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (session) fetchTickets();
  }, [session]);

  const fetchTickets = async () => {
    try {
      const { data, error } = await supabase
        .from('tickets')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setTickets(data || []);
    } catch (err) {
      console.error('Error fetching tickets:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (!session?.user.id) throw new Error('No usuario');

      const { error } = await supabase.from('tickets').insert({
        user_id: session.user.id,
        status: 'en_revision',
        ...formData
      });

      if (error) throw error;

      setSuccess(true);
      setFormData({
        reason: '',
        credentials: '',
        profile_name: '',
        error_code: '',
        observations: '',
        image_url: ''
      });
      fetchTickets();
      setTimeout(() => {
        setSuccess(false);
        setIsCreating(false);
      }, 2000);
      
    } catch (err: any) {
      setError(err.message || 'Error al crear ticket');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusColor = (status: TicketStatus) => {
    switch (status) {
      case 'en_revision': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/20';
      case 'en_proceso': return 'bg-blue-500/20 text-blue-500 border-blue-500/20';
      case 'atendido': return 'bg-green-500/20 text-green-500 border-green-500/20';
      default: return 'bg-zinc-500/20 text-zinc-500';
    }
  };

  const getStatusLabel = (status: TicketStatus) => {
    switch (status) {
      case 'en_revision': return 'En Revisión';
      case 'en_proceso': return 'En Proceso';
      case 'atendido': return 'Atendido';
      default: return status;
    }
  };

  return (
    <div className="animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
              <h1 className="text-2xl md:text-3xl font-heading font-bold">Soporte Técnico</h1>
              <p className="text-zinc-500 text-sm mt-1">
                  Gestiona y reporta incidencias con tus servicios.
              </p>
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#6C63FF] hover:bg-[#5851cf] rounded-lg text-white font-bold text-sm shadow-lg shadow-[#6C63FF]/20 transition-all hover:scale-105"
          >
              <Plus size={18} />
              Nuevo Ticket
          </button>
      </div>

      {/* Create Ticket Modal */}
      {isCreating && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="glass-modal w-full max-w-2xl rounded-2xl relative shadow-2xl border border-white/10 bg-[#141414] max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-white/10 flex justify-between items-center sticky top-0 bg-[#141414] z-10">
                 <h3 className="text-xl font-bold">Crear Nuevo Reporte</h3>
                 <button onClick={() => setIsCreating(false)} className="text-zinc-400 hover:text-white"><X size={20}/></button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                 {success ? (
                   <div className="flex flex-col items-center justify-center py-10 text-green-500">
                     <CheckCircle size={48} className="mb-4" />
                     <p className="font-bold text-lg">Ticket Creado Exitosamente</p>
                   </div>
                 ) : (
                   <>
                      {error && (
                        <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg text-red-500 text-sm flex gap-2">
                           <AlertCircle size={16} /> {error}
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Motivo del Reporte *</label>
                            <input 
                              type="text" 
                              required
                              placeholder="Ej: Fallo en login, canal caído..."
                              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-[#6C63FF]"
                              value={formData.reason}
                              onChange={e => setFormData({...formData, reason: e.target.value})}
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Perfil Afectado</label>
                            <input 
                              type="text" 
                              placeholder="Nombre del perfil"
                              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-[#6C63FF]"
                              value={formData.profile_name}
                              onChange={e => setFormData({...formData, profile_name: e.target.value})}
                            />
                         </div>
                      </div>

                      <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Credenciales (Usuario/Pass) *</label>
                          <textarea 
                            required
                            placeholder="Usuario y contraseña de la cuenta afectada..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-[#6C63FF] h-20"
                            value={formData.credentials}
                            onChange={e => setFormData({...formData, credentials: e.target.value})}
                          />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Código de Error (Opcional)</label>
                            <input 
                              type="text" 
                              placeholder="Ej: Error 505, NW-2-5..."
                              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-[#6C63FF]"
                              value={formData.error_code}
                              onChange={e => setFormData({...formData, error_code: e.target.value})}
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Evidencia (URL Imagen)</label>
                            <div className="relative">
                                <Camera className="absolute left-3 top-3 text-zinc-500" size={18} />
                                <input 
                                  type="url" 
                                  placeholder="https://..."
                                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 pl-10 text-white text-sm focus:border-[#6C63FF]"
                                  value={formData.image_url}
                                  onChange={e => setFormData({...formData, image_url: e.target.value})}
                                />
                            </div>
                         </div>
                      </div>

                      <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Observaciones Adicionales</label>
                          <textarea 
                            placeholder="Detalles extra..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-[#6C63FF] h-24"
                            value={formData.observations}
                            onChange={e => setFormData({...formData, observations: e.target.value})}
                          />
                      </div>

                      <div className="pt-4 flex justify-end gap-3">
                         <button 
                           type="button" 
                           onClick={() => setIsCreating(false)} 
                           className="px-6 py-3 rounded-xl hover:bg-white/10 text-zinc-400 transition-colors"
                         >
                           Cancelar
                         </button>
                         <button 
                           type="submit"
                           disabled={submitting} 
                           className="px-8 py-3 rounded-xl bg-[#6C63FF] hover:bg-[#5851cf] text-white font-bold transition-all shadow-lg shadow-[#6C63FF]/20 flex items-center gap-2"
                         >
                           {submitting ? <Loader2 className="animate-spin" /> : 'Enviar Reporte'}
                         </button>
                      </div>
                   </>
                 )}
              </form>
           </div>
        </div>
      )}

      {/* Tickets List */}
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="animate-spin text-[#6C63FF]" size={40} /></div>
      ) : tickets.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-2xl border border-dashed border-white/10">
           <FileText className="mx-auto text-zinc-600 mb-4" size={48} />
           <p className="text-zinc-500">No tienes tickets de soporte activos.</p>
        </div>
      ) : (
        <div className="grid gap-4">
           {tickets.map(ticket => (
             <div key={ticket.id} className="bg-white/5 border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all group">
                <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                      <div className={`px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getStatusColor(ticket.status)}`}>
                         {getStatusLabel(ticket.status)}
                      </div>
                      <span className="text-xs text-zinc-500 flex items-center gap-1">
                         <Clock size={12} /> {new Date(ticket.created_at).toLocaleDateString()}
                      </span>
                   </div>
                   {ticket.image_url && (
                     <a href={ticket.image_url} target="_blank" rel="noreferrer" className="text-xs text-[#6C63FF] hover:underline flex items-center gap-1">
                       <Camera size={12} /> Ver Evidencia
                     </a>
                   )}
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{ticket.reason}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-zinc-400 mb-4 bg-black/20 p-4 rounded-lg">
                   <div>
                      <span className="block text-xs font-bold text-zinc-500 uppercase">Perfil:</span>
                      {ticket.profile_name || 'N/A'}
                   </div>
                   <div>
                      <span className="block text-xs font-bold text-zinc-500 uppercase">Código:</span>
                      {ticket.error_code || 'N/A'}
                   </div>
                   <div className="col-span-1 md:col-span-2">
                       <span className="block text-xs font-bold text-zinc-500 uppercase">Observaciones:</span>
                       {ticket.observations || 'Sin observaciones'}
                   </div>
                </div>
             </div>
           ))}
        </div>
      )}
    </div>
  );
}

