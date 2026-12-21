import {useState} from "react";
import {ChevronDown,ShieldCheck} from "lucide-react";
import {roleLabels,roles,type Role} from "../../domain/access";
type Props={role:Role;onChange:(role:Role)=>void};
export function PortalSwitcher({role,onChange}:Props){const[open,setOpen]=useState(false);return <div className="portal-switcher"><button className="portal-switch-trigger" onClick={()=>setOpen(value=>!value)}><ShieldCheck size={15}/><span><small>DEMO PORTAL</small><strong>{roleLabels[role]}</strong></span><ChevronDown size={14}/></button>{open&&<div className="portal-menu">{roles.map(item=><button key={item} className={item===role?"selected":""} onClick={()=>{onChange(item);setOpen(false)}}>{roleLabels[item]}</button>)}</div>}</div>}