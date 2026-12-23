import {useEffect,useState} from "react";
import {ArrowRight,Command,Search,X} from "lucide-react";
import {useNavigate} from "react-router-dom";
import {navigation} from "../../data/navigation";
import {roleLabels,type Role} from "../../domain/access";
import {useDialogFocus} from "../../lib/useDialogFocus";
type Props={open:boolean;onClose:()=>void;role:Role};
export function CommandPalette({open,onClose,role}:Props){
 const[query,setQuery]=useState("");
 const dialogRef=useDialogFocus<HTMLElement>(open);
 const navigate=useNavigate();
 const results=navigation.filter(item=>item.roles.includes(role)&&item.label.toLowerCase().includes(query.toLowerCase())).slice(0,8);
 useEffect(()=>{if(open)setQuery("")},[open]);
 if(!open)return null;
 return <div className="overlay-backdrop" onMouseDown={onClose}><section ref={dialogRef} tabIndex={-1} className="command-dialog" role="dialog" aria-modal="true" aria-labelledby="command-title" onMouseDown={event=>event.stopPropagation()}><div className="command-search"><Search size={19}/><label id="command-title" className="sr-only">Search workspaces</label><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Where would you like to go?" aria-label="Search available workspaces"/><kbd>ESC</kbd><button onClick={onClose} aria-label="Close search"><X size={17}/></button></div><div className="command-results"><p className="command-label">AVAILABLE TO {roleLabels[role].toUpperCase()}</p>{results.map(item=>{const Icon=item.icon;return <button key={item.path} onClick={()=>{navigate(item.path);onClose()}}><Icon size={17}/><span>{item.label}</span><ArrowRight size={15}/></button>})}{results.length===0&&<p className="empty-state">No matching workspaces. Try another search.</p>}</div><div className="command-hint"><span><Command size={12}/> Ctrl / ⌘ K to open</span><span>Search only includes workspaces available to this demo role</span></div></section></div>;
}