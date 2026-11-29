import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function VisitorTracker() {
  useEffect(() => {
    try {
      let visitorId = localStorage.getItem('rth-visitor-id');
      if (!visitorId) {
        visitorId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : 'v-' + Math.random().toString(36).slice(2) + Date.now();
        localStorage.setItem('rth-visitor-id', visitorId);
      }
      const path = window.location.pathname.slice(0, 500);
      supabase.from('website_visits').insert({ visitor_id: visitorId, path }).then(() => {});
    } catch { /* tracking should never interrupt the site */ }
  }, []);
  return null;
}
