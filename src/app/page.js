"use client";
import { db } from "../lib/supabase";
import {useEffect,useState} from "react";
import {useRouter} from "next/navigation";

const ORG="a26c933e-a26e-4df7-9acd-0317628c93cc";

export default function SignInPage(){
 const router=useRouter();
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [busy,setBusy]=useState(false);
 const [checking,setChecking]=useState(true);
 const [error,setError]=useState("");

 async function routeUser(user){
  if(!user?.id){setError("Your sign-in session is missing. Please sign in again.");return false;}
  const {data:rows,error:profileError}=await db.from("profiles").select("role,org_id").eq("id",user.id).limit(1);
  if(profileError){setError("We could not verify your portal access: "+profileError.message+". Please try again.");return false;}
  const profile=rows?.[0];
  if(!profile){setError("Your account is signed in, but its BKM profile is missing. Please ask the administrator to link your account.");return false;}
  if(profile.role==="super_admin"){router.replace("/super-admin");return true;}
  if(["admin","staff"].includes(profile.role)&&profile.org_id===ORG){router.replace("/admin");return true;}
  if(["customer","user"].includes(profile.role)){router.replace("/shop");return true;}
  setError("This account does not have access to a BKM Cosmetic portal. Please contact the administrator.");
  return false;
 }

 useEffect(()=>{
  let live=true;
  db.auth.getSession().then(async({data,error:sessionError})=>{
   if(!live)return;
   if(sessionError){setError("Could not restore your session: "+sessionError.message);}
   if(data.session?.user)await routeUser(data.session.user);
   if(live)setChecking(false);
  }).catch(err=>{if(live){setError(err?.message||"Could not check your sign-in session.");setChecking(false);}});
  return()=>{live=false;};
 },[]);

 async function login(e){
  e.preventDefault();
  if(busy)return;
  setBusy(true);setError("");
  try{
   const {data,error:loginError}=await db.auth.signInWithPassword({email:email.trim(),password});
   if(loginError)throw loginError;
   const {data:{user},error:userError}=await db.auth.getUser();
   if(userError)throw userError;
   if(!user)throw new Error("Sign-in completed, but no active user session was returned. Please try again.");
   await routeUser(user);
  }catch(err){setError(err?.message||"Unable to sign in. Please try again.");}
  finally{setBusy(false);}
 }

 return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"#fbf3f7",fontFamily:"Arial,sans-serif",color:"#392d36"}}>
  <form onSubmit={login} style={{width:"100%",maxWidth:440,padding:34,background:"#fff",borderRadius:20,boxShadow:"0 12px 36px rgba(120,70,95,.12)"}}>
   <div style={{fontSize:12,letterSpacing:2,color:"#b85d83",fontWeight:800}}>BKM COSMETIC</div>
   <h1 style={{margin:"12px 0 6px",fontSize:30}}>Welcome back</h1>
   <p style={{color:"#827582",lineHeight:1.5}}>Sign in with your account. We’ll open the correct portal based on your access.</p>
   <label htmlFor="bkm-email" style={{display:"block",marginTop:20,fontSize:13}}>Email address</label>
   <input id="bkm-email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} style={{boxSizing:"border-box",width:"100%",padding:13,border:"1px solid #e8dce5",borderRadius:10,marginTop:6}}/>
   <label htmlFor="bkm-password" style={{display:"block",marginTop:14,fontSize:13}}>Password</label>
   <input id="bkm-password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} style={{boxSizing:"border-box",width:"100%",padding:13,border:"1px solid #e8dce5",borderRadius:10,marginTop:6}}/>
   {error&&<p role="alert" style={{color:"#b23c58",fontSize:13,lineHeight:1.5}}>{error}</p>}
   <button type="submit" disabled={busy||checking} style={{width:"100%",marginTop:20,padding:14,border:0,borderRadius:10,background:busy||checking?"#cda9ba":"#b85d83",color:"#fff",fontWeight:700,cursor:busy||checking?"not-allowed":"pointer"}}>{checking?"Checking session…":busy?"Signing in…":"Sign in"}</button>
   <p style={{fontSize:12,color:"#827582",marginTop:18}}>Customers enter the Customer Portal. Authorized administrators and staff enter the Admin Portal.</p>
  </form>
 </main>;
}
