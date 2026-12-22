import {useEffect,useState} from "react";
import {Outlet,useLocation,useNavigate} from "react-router-dom";
import {Sidebar} from "./Sidebar";
import {Topbar} from "./Topbar";
import {CommandPalette} from "../overlays/CommandPalette";
import {NotificationDrawer} from "../overlays/NotificationDrawer";
import {roleHome,type Role} from "../../domain/access";
export type AuditEntry={id:string;actor:string;action:string;module:string;reference:string;at:string};
export type ShellContext={role:Role;auditEvents:AuditEntry[];recordAudit:(entry:Omit<AuditEntry,"id"|"at">)=>void};
export function AppShell(){
 const[collapsed,setCollapsed]=useState(false);
 const[mobileOpen,setMobileOpen]=useState(false);
 const[searchOpen,setSearchOpen]=useState(false);
 const[notificationsOpen,setNotificationsOpen]=useState(false);
 const[role,setRole]=useState<Role>("institution-admin");
 const[auditEvents,setAuditEvents]=useState<AuditEntry[]>([]);
 const location=useLocation();
 const navigate=useNavigate();
 const recordAudit=(entry:Omit<AuditEntry,"id"|"at">)=>setAuditEvents(current=>[{...entry,id:crypto.randomUUID(),at:new Date().toISOString()},...current]);
 const changeRole=(next:Role)=>{setRole(next);navigate(roleHome[next]);};
 useEffect(()=>{
  const onKeyDown=(event:KeyboardEvent)=>{
   if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();setSearchOpen(true);}
   if(event.key==="Escape"){setSearchOpen(false);setNotificationsOpen(false);setMobileOpen(false);}
  };
  window.addEventListener("keydown",onKeyDown);
  return()=>window.removeEventListener("keydown",onKeyDown);
 },[]);
 return <div className={`app-shell ${collapsed?"shell-collapsed":""}`}><Sidebar collapsed={collapsed} onToggle={()=>setCollapsed(value=>!value)} mobileOpen={mobileOpen} onNavigate={()=>setMobileOpen(false)} role={role}/><div className="main-column"><Topbar onMenu={()=>setMobileOpen(true)} onSearch={()=>setSearchOpen(true)} onNotifications={()=>setNotificationsOpen(true)} role={role} onRoleChange={changeRole}/><a className="skip-link" href="#main-content">Skip to main content</a><main id="main-content" className="page-content" tabIndex={-1} key={location.pathname}><Outlet context={{role,auditEvents,recordAudit} satisfies ShellContext}/></main></div><CommandPalette open={searchOpen} onClose={()=>setSearchOpen(false)} role={role}/><NotificationDrawer open={notificationsOpen} onClose={()=>setNotificationsOpen(false)}/></div>;
}