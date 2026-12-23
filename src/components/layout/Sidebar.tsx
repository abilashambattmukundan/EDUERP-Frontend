import {useLayoutEffect,useRef} from "react";
import {NavLink,useNavigate} from "react-router-dom";
import {ChevronDown,Command,GraduationCap,LogOut,PanelLeftClose,Sparkles,Plus} from "lucide-react";
import {navigation} from "../../data/navigation";
import {modules} from "../../data/modules";
import {roleHome,roleLabels,type Role} from "../../domain/access";
import {Avatar} from "../ui/Avatar";
type Props={collapsed:boolean;onToggle:()=>void;mobileOpen:boolean;onNavigate:()=>void;role:Role};
export function Sidebar({collapsed,onToggle,mobileOpen,onNavigate,role}:Props){
 const groups=[...new Set(navigation.filter(item=>item.roles.includes(role)).map(item=>item.group))];
 const canViewInsights=modules.find(item=>item.code==="EDU-037")?.roles.includes(role)??false;
 const navigate=useNavigate();
 const sidebarRef=useRef<HTMLElement>(null);
 const closeNavigationRef=useRef<HTMLButtonElement>(null);
 const openerRef=useRef<HTMLElement|null>(null);
 useLayoutEffect(()=>{
  if(!mobileOpen)return;
  const sidebar=sidebarRef.current;
  const closeButton=closeNavigationRef.current;
  if(!sidebar||!closeButton)return;
  openerRef.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
  closeButton.focus({preventScroll:true});
  const containTabFocus=(event:KeyboardEvent)=>{
   if(event.key!=="Tab")return;
   const focusable=Array.from(sidebar.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(element=>
    element.getClientRects().length>0&&
    getComputedStyle(element).visibility!=="hidden"&&
    element.getAttribute("aria-hidden")!=="true"&&
    !element.closest('[aria-hidden="true"]')
   );
   const last=focusable.filter(element=>element!==closeButton).at(-1);
   const active=document.activeElement;
   if(!sidebar.contains(active)){
    event.preventDefault();
    event.stopImmediatePropagation();
    closeButton.focus({preventScroll:true});
   }else if(event.shiftKey&&active===closeButton&&last){
    event.preventDefault();
    event.stopImmediatePropagation();
    last.focus({preventScroll:true});
   }else if(!event.shiftKey&&active===last){
    event.preventDefault();
    event.stopImmediatePropagation();
    closeButton.focus({preventScroll:true});
   }
  };
  document.addEventListener("keydown",containTabFocus,true);
  return()=>{
   document.removeEventListener("keydown",containTabFocus,true);
   const opener=openerRef.current;
   openerRef.current=null;
   if(opener?.isConnected)opener.focus({preventScroll:true});
  };
 },[mobileOpen]);

 return <>
  <button type="button" className={"sidebar-backdrop "+(mobileOpen?"visible":"")} onClick={onNavigate} aria-label="Dismiss navigation backdrop" tabIndex={-1}/>
  <aside ref={sidebarRef} tabIndex={-1} role={mobileOpen?"dialog":undefined} aria-modal={mobileOpen?true:undefined} aria-label={mobileOpen?"Main navigation":undefined} onTransitionEnd={event=>{if(mobileOpen&&event.propertyName==="transform")closeNavigationRef.current?.focus({preventScroll:true});}} className={"sidebar "+(collapsed?"sidebar-collapsed ":"")+(mobileOpen?"sidebar-mobile-open":"")}>
   <div className="brand-row">
    <div className="brand-mark"><GraduationCap size={22}/></div>
    {!collapsed&&<div className="brand-copy"><strong>forma<span>.</span></strong><small>EDUCATION OS</small></div>}
    <button ref={closeNavigationRef} key={mobileOpen?"mobile-navigation-close":"sidebar-collapse-toggle"} autoFocus={mobileOpen} type="button" className="collapse-button" onClick={mobileOpen?onNavigate:onToggle} aria-label={mobileOpen?"Close navigation":collapsed?"Expand sidebar":"Collapse sidebar"} aria-expanded={mobileOpen||!collapsed}><PanelLeftClose size={17}/></button>
   </div>
   <button type="button" className="workspace-switcher" onClick={()=>{navigate(roleHome[role]);onNavigate();}} title="Go to your portal home">
    <span className="workspace-logo">N</span>
    {!collapsed&&<span className="workspace-text"><strong>Northstar Academy</strong><small>{roleLabels[role]}</small></span>}
    {!collapsed&&<ChevronDown size={15}/>}
   </button>
   <nav className="nav-scroll" aria-label="Main navigation">
    {groups.map(group=><div className="nav-group" key={group}>
     {!collapsed&&<p className="nav-label">{group}</p>}
     {navigation.filter(item=>item.group===group&&item.roles.includes(role)).map(item=>{
      const Icon=item.icon;
      return <NavLink key={item.path} to={item.path} end={item.path==="/"} title={collapsed?item.label:undefined} aria-label={collapsed?item.label:undefined} data-module-code={item.code} className={({isActive})=>["nav-link",isActive?"active":""].filter(Boolean).join(" ")} onClick={onNavigate}>
       <span className="nav-icon-shell" aria-hidden="true"><Icon size={18} strokeWidth={1.9}/></span>
       <span className="nav-link-label">{item.label}</span>
      </NavLink>;
     })}
    </div>)}
   </nav>
   <div className="sidebar-bottom">
    {!collapsed&&canViewInsights&&<div className="upgrade-card"><div className="upgrade-orb"><Sparkles size={16}/></div><strong>More room to grow</strong><p>Explore insights across every campus.</p><NavLink to="/edu-037" className="upgrade-link" onClick={onNavigate}>Explore insights <Plus size={13}/></NavLink></div>}
    <div className="profile-row"><Avatar name="Demo User" color="violet"/><div className="profile-copy"><strong>Demo User</strong><small>{roleLabels[role]}</small></div><button type="button" className="logout-button" aria-label="Sign out unavailable in demo" title="Authentication is not connected in this frontend preview" disabled><LogOut size={16}/></button></div>
    {!collapsed&&<div className="sidebar-shortcut"><Command size={12}/><span>Quick switch</span><kbd>Ctrl K</kbd></div>}
   </div>
  </aside>
 </>;
}
