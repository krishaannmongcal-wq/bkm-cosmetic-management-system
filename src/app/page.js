"use client";
import {useEffect,useState} from "react";
import {createClient} from "@supabase/supabase-js";
import {useRouter} from "next/navigation";
import "../dashboard.css";
const db=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
const ORG="a26c933e-a26e-4df7-9acd-0317628c93cc";
export default function SignInPage(){
 const router=useRouter();
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[busy,setBusy]=useState(false),[checking,setChecking]=useState(true),[error,setError]=useState("");
 async function routeUser(user){
  const {data:profile,error:profileError}=await db.from("profiles").select("role,org_id").eq("id",user.id).maybeSingle();
  if(profileError||!profile){setError("Your account profile could not be found. Please contact the administrator.");return;}
  if(profile.role==="super_admin"){router.replace("/super-admin");return;}
  if(profile.role==="admin"&&profile.org_id===ORG){router.replace("/admin");return;}
  if(profile.role==="customer"||profile.role==="user"){router.replace("/shop");return;}
  setError("This account does not have access to a BKM Cosmetic portal.");
 }
 useEffect(()=>{let live=true;db.auth.getSession().then(async({data})=>{if(!live)return;if(data.session?.user)await routeUser(data.session.user);if(live)setChecking(false);}).catch(()=>{if(live)setChecking(false);});return()=>{live=false;};},[]);
 async function login(e){e.preventDefault();setBusy(true);setError("");const {data,error:loginError}=await db.auth.signInWithPassword({email:email.trim(),password});if(loginError){setError(loginError.message);setBusy(false);return;}if(data.user)await routeUser(data.user);setBusy(false);}
 return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"#fbf3f7",fontFamily:"Arial,sans-serif",color:"#392d36"}}>
  <form onSubmit={login} style={{width:"100%",maxWidth:440,padding:34,background:"#fff",borderRadius:20,boxShadow:"0 12px 36px rgba(120,70,95,.12)"}}>
   <div style={{fontSize:12,letterSpacing:2,color:"#b85d83",fontWeight:800}}>BKM COSMETIC</div><h1 style={{margin:"12px 0 6px",fontSize:30}}>Welcome back</h1><p style={{color:"#827582",lineHeight:1.5}}>Sign in once. We’ll open the correct portal based on your account access.</p>
   <label style={{display:"block",marginTop:20,fontSize:13}}>Email address</label><input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} style={{boxSizing:"border-box",width:"100%",padding:13,border:"1px solid #e8dce5",borderRadius:10,marginTop:6}}/>
   <label style={{display:"block",marginTop:14,fontSize:13}}>Password</label><input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} style={{boxSizing:"border-box",width:"100%",padding:13,border:"1px solid #e8dce5",borderRadius:10,marginTop:6}}/>
   {error&&<p role="alert" style={{color:"#b23c58",fontSize:13}}>{error}</p>}
   <button disabled={busy||checking} style={{width:"100%",marginTop:20,padding:14,border:0,borderRadius:10,background:"#b85d83",color:"#fff",fontWeight:700,cursor:"pointer"}}>{checking?"Checking session…":busy?"Signing in…":"Sign in"}</button>
   <p style={{fontSize:12,color:"#827582",marginTop:18}}>Customers will enter the Customer Portal. Authorized staff will enter the Admin Portal.</p>
  </form>
 </main>;
}
