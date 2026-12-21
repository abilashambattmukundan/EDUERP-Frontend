import {useState} from "react";
import {Outlet,useLocation,useNavigate} from "react-router-dom";
import {Sidebar} from "./Sidebar";
import {Topbar} from "./Topbar";
import {CommandPalette} from "../overlays/CommandPalette";
import {NotificationDrawer} from "../overlays/NotificationDrawer";
import {roleHome,type Role} from "../../domain/access";
export type ShellContext={role:Role};
export function AppShell(){const[collapsed,setCollapsed]=useState(false);const[mobileOpen,setMobileOpen]=useState(false);const[searchOpen,setSearchOpen]=useState(false);const[notificationsOpen,setNotificationsOpen]=useState(false);const[role,setRole]=useState<Role>("institution-admin");const location=useLocation();const navigate=useNavigate();const changeRole=(next:Role)=>{setRole(next);navigate(roleHome[next]);};return <div className={`app-shell ${collapsed?"shell-collapsed":""}`}><Sidebar collapsed={collapsed} onToggle={()=>setCollapsed(value=>!value)} mobileOpen={mobileOpen} onNavigate={()=>setMobileOpen(false)} role={role}/><div className="main-column"><Topbar onMenu={()=>setMobileOpen(true)} onSearch={()=>setSearchOpen(true)} onNotifications={()=>setNotificationsOpen(true)} role={role} onRoleChange={changeRole}/><main className="page-content" key={location.pathname}><Outlet context={{role} satisfies ShellContext}/></main></div><CommandPalette open={searchOpen} onClose={()=>setSearchOpen(false)}/><NotificationDrawer open={notificationsOpen} onClose={()=>setNotificationsOpen(false)}/></div>}