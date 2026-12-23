import {useEffect,useRef,useState} from "react";
import {Clock3,FileText,History,ShieldCheck,X} from "lucide-react";
import type {EducationModule} from "../../data/modules";
type Props={module:EducationModule;record:{id:string;values:Record<string,string>};onClose:()=>void;onEdit:()=>void};
export function RecordDetailPanel({module,record,onClose,onEdit}:Props){
 const[tab,setTab]=useState<"details"|"activity"|"evidence">("details");
 const panelRef=useRef<HTMLElement>(null);
 const closeButtonRef=useRef<HTMLButtonElement>(null);
 const onCloseRef=useRef(onClose);
 onCloseRef.current=onClose;
 useEffect(()=>{
  const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const panel=panelRef.current;
  closeButtonRef.current?.focus({preventScroll:true});
  const onKeyDown=(event:KeyboardEvent)=>{
   if(event.key==="Escape"){
    event.preventDefault();
    onCloseRef.current();
    return;
   }
   if(event.key!=="Tab"||!panel)return;
   const focusable=Array.from(panel.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(element=>
    element.getClientRects().length>0&&getComputedStyle(element).visibility!=="hidden"&&!element.closest('[aria-hidden="true"]')
   );
   const first=focusable[0],last=focusable[focusable.length-1];
   if(!first||!last)return;
   if(!panel.contains(document.activeElement)){
    event.preventDefault();
    first.focus({preventScroll:true});
   }else if(event.shiftKey&&document.activeElement===first){
    event.preventDefault();
    last.focus({preventScroll:true});
   }else if(!event.shiftKey&&document.activeElement===last){
    event.preventDefault();
    first.focus({preventScroll:true});
   }
  };
  document.addEventListener("keydown",onKeyDown);
  return()=>{
   document.removeEventListener("keydown",onKeyDown);
   if(previous?.isConnected)previous.focus({preventScroll:true});
  };
 },[]);
 const statusField=module.fields.find(field=>/status|state|stage/i.test(field.name));
 const status=statusField?record.values[statusField.name]||"Draft":"Draft";
 return <div className="record-detail-overlay" onMouseDown={onClose}><aside ref={panelRef} tabIndex={-1} className="record-detail-panel" role="dialog" aria-modal="true" aria-labelledby="record-detail-title" onMouseDown={event=>event.stopPropagation()}>
  <header><div><span className="eyebrow">{module.code} · RECORD DETAIL</span><h2 id="record-detail-title">{module.name}</h2><p>{record.id}</p></div><button ref={closeButtonRef} type="button" className="icon-button" aria-label="Close record details" onClick={onClose}><X size={18}/></button></header>
  <div className="record-detail-status"><span>Current local status</span><strong>{status}</strong></div>
  <nav className="record-detail-tabs" aria-label="Record detail sections"><button type="button" aria-pressed={tab==="details"} onClick={()=>setTab("details")}>Details</button><button type="button" aria-pressed={tab==="activity"} onClick={()=>setTab("activity")}>Activity</button><button type="button" aria-pressed={tab==="evidence"} onClick={()=>setTab("evidence")}>Evidence & controls</button></nav>
  {tab==="details"&&<div className="record-detail-fields">{module.fields.map(field=><div key={field.name}><span>{field.label}</span><strong>{record.values[field.name]||"Not provided"}</strong></div>)}</div>}
  {tab==="activity"&&<div className="record-detail-empty"><History size={22}/><strong>Local session activity</strong><p>This record was created or edited in the current page session. A durable audit timeline will be supplied by the backend later.</p></div>}
  {tab==="evidence"&&<div className="record-detail-empty"><ShieldCheck size={22}/><strong>Evidence and validation</strong><p>Required fields and client-side validation are defined for this module. Server-side evidence, authorization and retention checks are not connected.</p><div><FileText size={15}/> {module.fields.length} configured data fields</div></div>}
  <footer><span><Clock3 size={14}/> Browser-session preview only</span><button type="button" className="button button-primary" onClick={onEdit}>Edit record</button></footer>
 </aside></div>;
}
