import{useEffect,useState}from"react";
import{Outlet,useLocation,useNavigate}from"react-router-dom";
import{Sidebar}from"./Sidebar";
import{Topbar}from"./Topbar";
import{CommandPalette}from"../overlays/CommandPalette";
import{NotificationDrawer}from"../overlays/NotificationDrawer";
import{roleHome,type Role}from"../../domain/access";
import{applyAppearance,persistAppearance,readContrastPreference,readThemePreference,resolveTheme,type ContrastPreference,type ThemePreference}from"../../lib/theme";
export type AuditEntry={id:string;actor:string;action:string;module:string;reference:string;at:string};
export type ShellContext={role:Role;auditEvents:AuditEntry[];recordAudit:(entry:Omit<AuditEntry,"id"|"at">)=>void};
export function AppShell(){
 const[collapsed,setCollapsed]=useState(false),[mobileOpen,setMobileOpen]=useState(false),[searchOpen,setSearchOpen]=useState(false),[notificationsOpen,setNotificationsOpen]=useState(false);
 const[role,setRole]=useState<Role>("institution-admin"),[auditEvents,setAuditEvents]=useState<AuditEntry[]>([]);
 const[theme,setTheme]=useState<ThemePreference>(readThemePreference),[contrast,setContrast]=useState<ContrastPreference>(readContrastPreference);
 const location=useLocation(),navigate=useNavigate();
 const recordAudit=(entry:Omit<AuditEntry,"id"|"at">)=>setAuditEvents(current=>[{...entry,id:crypto.randomUUID(),at:new Date().toISOString()},...current]);
 const changeRole=(next:Role)=>{setRole(next);navigate(roleHome[next]);};
 useEffect(()=>{
  const media=window.matchMedia("(prefers-color-scheme: dark)");
  const apply=()=>{applyAppearance(document.documentElement,theme,contrast,media.matches);persistAppearance(theme,contrast);const meta=document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');if(meta)meta.content=resolveTheme(theme,media.matches)==="dark"?"#111827":"#27345f";};
  apply();media.addEventListener("change",apply);return()=>media.removeEventListener("change",apply);
 },[theme,contrast]);
 useEffect(()=>{
  const onKeyDown=(event:KeyboardEvent)=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();setSearchOpen(true);}if(event.key==="Escape"){setSearchOpen(false);setNotificationsOpen(false);setMobileOpen(false);}};
  window.addEventListener("keydown",onKeyDown);return()=>window.removeEventListener("keydown",onKeyDown);
 },[]);
 return <div className={`app-shell ${collapsed?"shell-collapsed":""}`}>
  <a className="skip-link" href="#main-content">Skip to main content</a>
  <Sidebar collapsed={collapsed} onToggle={()=>setCollapsed(value=>!value)} mobileOpen={mobileOpen} onNavigate={()=>setMobileOpen(false)} role={role}/>
  <div className="main-column">
   <Topbar onMenu={()=>setMobileOpen(true)} onSearch={()=>setSearchOpen(true)} onNotifications={()=>setNotificationsOpen(true)} role={role} onRoleChange={changeRole} theme={theme} onThemeChange={setTheme} contrast={contrast} onContrastChange={setContrast}/>
   <main id="main-content" className="page-content" tabIndex={-1} key={location.pathname}>
    <div className="environment-boundary" role="note"><strong>Demo environment</strong><span>Records, role selection and workflow actions are previews until authenticated backend services are connected.</span></div>
    <Outlet context={{role,auditEvents,recordAudit} satisfies ShellContext}/>
   </main>
  </div>
  <CommandPalette open={searchOpen} onClose={()=>setSearchOpen(false)} role={role}/>
  <NotificationDrawer open={notificationsOpen} onClose={()=>setNotificationsOpen(false)}/>
 </div>;
}
