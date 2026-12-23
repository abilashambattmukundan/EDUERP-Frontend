import{useOnlineStatus}from"../../hooks/useOnlineStatus";
import type{ContrastPreference,ThemePreference}from"../../lib/theme";
import{Bell,Command,LogOut,Menu,Search,Wifi,WifiOff}from"lucide-react";
import{IconButton}from"../ui/IconButton";
import{Avatar}from"../ui/Avatar";
import{PortalSwitcher}from"../portals/PortalSwitcher";
import type{Role}from"../../domain/access";
type Props={onMenu:()=>void;onSearch:()=>void;onNotifications:()=>void;role:Role;onRoleChange:(role:Role)=>void;theme:ThemePreference;onThemeChange:(theme:ThemePreference)=>void;contrast:ContrastPreference;onContrastChange:(contrast:ContrastPreference)=>void;accountName:string;onSignOut:()=>void};
export function Topbar({onMenu,onSearch,onNotifications,role,onRoleChange,theme,onThemeChange,contrast,onContrastChange,accountName,onSignOut}:Props){
 const online=useOnlineStatus();
 return <header className="topbar">
  <div className="topbar-left"><IconButton label="Open navigation" className="mobile-menu" onClick={onMenu}><Menu size={19}/></IconButton><div className="breadcrumb"><span>Northstar Academy</span><i>/</i><strong>Workspace</strong></div></div>
  <div className="topbar-actions">
   <span className={"connectivity-indicator "+(online?"is-online":"is-offline")} aria-live="polite" aria-atomic="true" aria-label={online?"Connection state: online, demo data only":"Connection state: offline, demo only"}>{online?<Wifi size={14} aria-hidden="true"/>:<WifiOff size={14} aria-hidden="true"/>}<span>{online?"Online · demo data":"Offline · demo only"}</span></span>
   <label className="appearance-control"><span>Theme</span><select aria-label="Theme" value={theme} onChange={event=>onThemeChange(event.target.value as ThemePreference)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
   <label className="appearance-control contrast-control"><span>Contrast</span><select aria-label="Contrast" value={contrast} onChange={event=>onContrastChange(event.target.value as ContrastPreference)}><option value="standard">Standard</option><option value="high">High</option></select></label>
   <button type="button" className="search-trigger" onClick={onSearch}><Search size={17}/><span>Search anything...</span><kbd><Command size={12}/> K</kbd></button>
   <button className="topbar-branch" disabled title="Branch switching requires the institution API"><span className="branch-dot"/> North Campus</button>
   <PortalSwitcher role={role} onChange={onRoleChange}/>
   <IconButton label="Notifications" onClick={onNotifications} className="notification-button"><Bell size={19}/><i/></IconButton>
   <div className="topbar-user" aria-label={"Signed in demo account: "+accountName}><Avatar name={accountName} size="sm"/><span className="topbar-account-name">{accountName}</span></div>
   <IconButton label="Sign out of demo account" onClick={onSignOut} className="sign-out-button"><LogOut size={17}/></IconButton>
  </div>
 </header>;
}
