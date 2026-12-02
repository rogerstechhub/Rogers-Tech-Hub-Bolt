import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

export type Profile = {
  id: string; full_name: string | null; email: string | null;
  role: 'member' | 'admin'; avatar_url: string | null; created_at?: string;
};
type Ctx = { session: Session | null; user: User | null; profile: Profile | null; loading: boolean;
  signIn: (email:string,password:string)=>Promise<{error:string|null}>;
  signUp:(email:string,password:string,fullName:string)=>Promise<{error:string|null}>;
  signOut:()=>Promise<void>; refreshProfile:()=>Promise<void>; };
const AuthContext = createContext<Ctx|null>(null);
export function AuthProvider({children}:{children:ReactNode}) {
  const [session,setSession]=useState<Session|null>(null);
  const [profile,setProfile]=useState<Profile|null>(null);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    let alive=true; let profileRequest=0;
    async function sync(s:Session|null){
      if(!alive)return;
      setSession(s);
      if(!s?.user){profileRequest++;setProfile(null);setLoading(false);return;}
      const request=++profileRequest;setLoading(true);
      const {data,error}=await supabase.from('profiles').select('*').eq('id',s.user.id).maybeSingle();
      if(!alive||request!==profileRequest)return;
      setProfile(!error&&data?(data as Profile):null);setLoading(false);
    }
    const {data:sub}=supabase.auth.onAuthStateChange((_event,s)=>{void sync(s)});
    supabase.auth.getSession().then(({data})=>{if(alive)void sync(data.session)}).catch(()=>{if(alive)setLoading(false)});
    return()=>{alive=false;profileRequest++;sub.subscription.unsubscribe()};
  },[]);
  const value:Ctx={session,user:session?.user??null,profile,loading,
    async signIn(email,password){const {error}=await supabase.auth.signInWithPassword({email,password});return{error:error?.message??null}},
    async signUp(email,password,fullName){const referralCode=new URLSearchParams(window.location.search).get('ref')?.trim().toUpperCase();const metadata={full_name:fullName,...(referralCode?{referral_code:referralCode}:{})};const {data,error}=await supabase.auth.signUp({email,password,options:{data:metadata}});if(error)return{error:error.message};// Database auth triggers create the member profile securely; no client-side role/profile upsert is needed.return{error:null}},
    async signOut(){await supabase.auth.signOut();setProfile(null)},
    async refreshProfile(){if(session?.user){setLoading(true);const{data,error}=await supabase.from('profiles').select('*').eq('id',session.user.id).maybeSingle();setProfile(!error&&data?(data as Profile):null);setLoading(false)}}};
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const ctx=useContext(AuthContext);if(!ctx)throw new Error('useAuth must be used within AuthProvider');return ctx;}
