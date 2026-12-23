import {useMemo,useState,type FormEvent} from "react";
import {ArrowLeft,ArrowRight,Eye,EyeOff,GraduationCap,KeyRound,LockKeyhole,Mail,Search,ShieldCheck,Sparkles,Users} from "lucide-react";
import {Link,useLocation,useNavigate} from "react-router-dom";
import {demoAccounts,DEMO_PASSWORD,findDemoAccountByEmail,saveDemoSession,type DemoAccount} from "../domain/demoAccounts";
import {roleHome,roleLabels} from "../domain/access";

type ReturnState={from?:string};
export default function LoginPage(){
 const navigate=useNavigate(),location=useLocation();
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[showPassword,setShowPassword]=useState(false);
 const [search,setSearch]=useState(""),[notice,setNotice]=useState(""),[showDirectory,setShowDirectory]=useState(true),[recovery,setRecovery]=useState(false);
 const filtered=useMemo(()=>demoAccounts.filter(account=>(account.displayName+" "+roleLabels[account.role]+" "+account.email).toLowerCase().includes(search.toLowerCase())),[search]);
 const destination=(account:DemoAccount)=>{const from=(location.state as ReturnState|null)?.from;return from&&from!=="/"&&from!=="/login"?from:roleHome[account.role];};
 const enter=(account:DemoAccount)=>{saveDemoSession(account);navigate(destination(account),{replace:true});};
 const submit=(event:FormEvent<HTMLFormElement>)=>{
  event.preventDefault();setNotice("");
  if(recovery){if(!email.trim()){setNotice("Enter your demo account email address.");return;}setNotice("Password recovery is a preview only. No email has been sent.");return;}
  const account=findDemoAccountByEmail(email);
  if(!account||password!==DEMO_PASSWORD){setNotice("We couldn't match those demo credentials. Choose an account below or check the shared demo password.");return;}
  enter(account);
 };
 return <main className="login-page">
  <div className="login-backdrop login-backdrop-one"/><div className="login-backdrop login-backdrop-two"/>
  <header className="login-header"><Link to="/" className="public-brand"><span className="public-brand-mark"><GraduationCap size={22}/></span><span><strong>forma<span>.</span></strong><small>EDUCATION OS</small></span></Link><Link to="/" className="login-back-home"><ArrowLeft size={16}/> Back to home</Link></header>
  <div className="login-layout">
   <section className="login-intro"><span className="landing-eyebrow dark"><ShieldCheck size={15}/> YOUR INSTITUTION, CONNECTED</span><h1>Welcome to a more<br/><em>connected campus.</em></h1><p>Sign in with a demo identity to explore the right workspace for your role. Every persona opens a tailored experience.</p>
    <div className="login-intro-points"><span><ShieldCheck size={17}/> 17 role-specific demo accounts</span><span><Layers3Icon/> Access to all 44 module workspaces</span><span><Sparkles size={17}/> Local demo data—no real records</span></div>
    <div className="login-demo-note"><span className="login-note-icon"><KeyRound size={19}/></span><div><strong>Demo password</strong><code>{DEMO_PASSWORD}</code><small>Use this password with any account email below.</small></div></div>
   </section>
   <section className="login-card">
    <div className="login-card-heading"><span className="login-card-icon"><LockKeyhole size={18}/></span><div><span className="login-card-kicker">{recovery?"ACCOUNT SUPPORT":"SECURE WORKSPACE ACCESS"}</span><h2>{recovery?"Password recovery":"Sign in to Forma"}</h2><p>{recovery?"Preview a recovery request for a demo identity.":"Enter a demo account or select your role below."}</p></div></div>
    <form className="login-form" onSubmit={submit} noValidate>
     <label htmlFor="demo-email">Email address</label><div className="login-input"><Mail size={18}/><input id="demo-email" type="email" autoComplete="username" value={email} onChange={event=>setEmail(event.target.value)} placeholder="name@demo.forma.edu"/></div>
     {!recovery&&<><label htmlFor="demo-password">Password</label><div className="login-input"><LockKeyhole size={18}/><input id="demo-password" type={showPassword?"text":"password"} autoComplete="current-password" value={password} onChange={event=>setPassword(event.target.value)} placeholder="Enter the shared demo password"/><button type="button" aria-label={showPassword?"Hide password":"Show password"} onClick={()=>setShowPassword(value=>!value)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></>}
     {notice&&<div className="login-notice" role="status">{notice}</div>}
     <button type="submit" className="login-submit">{recovery?"Preview recovery request":"Continue to workspace"} <ArrowRight size={17}/></button>
    </form>
    <button type="button" className="login-recovery" onClick={()=>{setRecovery(value=>!value);setNotice("");}}>{recovery?"Return to sign in":"Forgot password?"}</button>
    <div className="login-divider"><span/> OR CHOOSE A DEMO IDENTITY <span/></div>
    <div className="demo-directory-heading"><div><strong><Users size={16}/> Demo accounts</strong><small>{demoAccounts.length} role-specific identities ready to explore</small></div><button type="button" onClick={()=>setShowDirectory(value=>!value)}>{showDirectory?"Hide":"Show"} list</button></div>
    {showDirectory&&<>
     <label className="demo-search" htmlFor="demo-account-search"><Search size={16}/><input id="demo-account-search" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Find a role or account"/></label>
     <div className="demo-account-grid">{filtered.map(account=><article className="demo-account" key={account.id}>
      <div className="demo-account-avatar">{account.initials}</div><div className="demo-account-copy"><strong>{account.displayName}</strong><span>{roleLabels[account.role]}</span><small>{account.email}</small></div><button type="button" onClick={()=>enter(account)} aria-label={"Enter demo as "+roleLabels[account.role]} title={"Enter demo as "+roleLabels[account.role]}><ArrowRight size={17}/></button>
     </article>)}</div>
     {filtered.length===0&&<p className="demo-empty">No demo identities match that search.</p>}
    </>}
    <p className="login-boundary"><ShieldCheck size={15}/> Demo accounts are local preview identities. They do not create a real authenticated session or enforce server-side permissions.</p>
   </section>
  </div>
  <footer className="login-footer"><span>© Forma Education OS</span><span>Demo environment · Sample data only</span></footer>
 </main>;
}
function Layers3Icon(){return <span className="inline-layer-icon" aria-hidden="true">▱</span>}
