import {useState} from "react";
import {Outlet,useLocation} from "react-router-dom";
import {Sidebar} from "./Sidebar";
import {Topbar} from "./Topbar";
import {CommandPalette} from "../overlays/CommandPalette";
import {NotificationDrawer} from "../overlays/NotificationDrawer";
export function AppShell(){const[collapsed,setCollapsed]=useState(false);const[mobileOpen,setMobileOpen]=useState(false);const[searchOpen,setSearchOpen]=useState(false);const[notificationsOpen,setNotificationsOpen]=useState(false);const location=useLocation();return <div className={`app-shell ${collapsed?"shell-collapsed":""}`}><Sidebar collapsed={collapsed} onToggle={()=>setCollapsed((value)=>!value)} mobileOpen={mobileOpen} onNavigate={()=>setMobileOpen(false)}/><div className="main-column"><Topbar onMenu={()=>setMobileOpen(true)} onSearch={()=>setSearchOpen(true)} onNotifications={()=>setNotificationsOpen(true)}/><main className="page-content" key={location.pathname}><Outlet/></main></div><CommandPalette open={searchOpen} onClose={()=>setSearchOpen(false)}/><NotificationDrawer open={notificationsOpen} onClose={()=>setNotificationsOpen(false)}/></div>}