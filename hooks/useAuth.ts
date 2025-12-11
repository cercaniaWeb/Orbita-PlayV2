import { useState, useEffect } from 'react';
import { supabase } from '../supabase/client';
import { Session } from '@supabase/supabase-js';
import { Role } from '../types';

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<Role>('cliente'); // Default role
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchProfile(session.user.id);
      else setLoading(false);
    });

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
          fetchProfile(session.user.id);
      } else {
          setRole('cliente');
          setBalance(0);
          setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('role, balance')
        .eq('id', userId)
        .single();
      
      if (error && error.code !== 'PGRST116') { // Ignore "no rows" if profile just created
         console.warn("Error fetching profile:", error);
      }

      if (data) {
        setRole(data.role as Role);
        setBalance(data.balance || 0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { session, role, balance, loading };
}
